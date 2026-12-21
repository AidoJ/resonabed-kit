ALTER TABLE public.demo_enquiry_events ADD COLUMN external_ref text;

CREATE UNIQUE INDEX demo_enquiry_events_external_ref_key
  ON public.demo_enquiry_events (external_ref)
  WHERE external_ref IS NOT NULL;

CREATE OR REPLACE FUNCTION public.record_calendly_booking(
  p_invitee_uri text,
  p_name text,
  p_email text,
  p_phone text,
  p_practice text,
  p_suburb text,
  p_utm_source text,
  p_utm_medium text,
  p_utm_campaign text,
  p_utm_content text,
  p_note text
) RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_email text := lower(btrim(p_email));
  v_id uuid;
  v_stage text;
  v_has_source boolean;
BEGIN
  IF p_invitee_uri IS NULL OR btrim(p_invitee_uri) = '' OR v_email = '' THEN
    RAISE EXCEPTION 'invitee uri and email are required';
  END IF;

  PERFORM pg_advisory_xact_lock(hashtext('calendly-booking:' || v_email));

  IF EXISTS (SELECT 1 FROM public.demo_enquiry_events WHERE external_ref = p_invitee_uri) THEN
    RETURN jsonb_build_object('result', 'duplicate');
  END IF;

  SELECT id, stage, (utm_source <> '' OR utm_medium <> '' OR utm_campaign <> '' OR utm_content <> '')
    INTO v_id, v_stage, v_has_source
    FROM public.demo_enquiries
   WHERE lower(email) = v_email AND stage NOT IN ('won', 'lost')
   ORDER BY created_at DESC
   LIMIT 1;

  IF v_id IS NOT NULL THEN
    IF NOT v_has_source THEN
      UPDATE public.demo_enquiries
         SET utm_source = coalesce(p_utm_source, ''),
             utm_medium = coalesce(p_utm_medium, ''),
             utm_campaign = coalesce(p_utm_campaign, ''),
             utm_content = coalesce(p_utm_content, '')
       WHERE id = v_id;
    END IF;

    IF v_stage = 'demo_booked' THEN
      INSERT INTO public.demo_enquiry_events (enquiry_id, type, body, actor_name, external_ref)
      VALUES (v_id, 'note', p_note, 'Calendly', p_invitee_uri);
      RETURN jsonb_build_object('result', 'noted', 'id', v_id);
    END IF;

    UPDATE public.demo_enquiries SET stage = 'demo_booked' WHERE id = v_id;
    INSERT INTO public.demo_enquiry_events
      (enquiry_id, type, from_stage, to_stage, body, actor_name, external_ref)
    VALUES (v_id, 'stage_change', v_stage, 'demo_booked', p_note, 'Calendly', p_invitee_uri);
    RETURN jsonb_build_object('result', 'updated', 'id', v_id);
  END IF;

  v_id := gen_random_uuid();
  INSERT INTO public.demo_enquiries
    (id, reference, name, email, practice, suburb, phone, stage, notification_status,
     utm_source, utm_medium, utm_campaign, utm_content)
  VALUES
    (v_id,
     'RB-' || upper(substr(replace(v_id::text, '-', ''), 1, 8)),
     p_name, v_email, p_practice, p_suburb, p_phone, 'demo_booked', 'suppressed',
     coalesce(p_utm_source, ''), coalesce(p_utm_medium, ''),
     coalesce(p_utm_campaign, ''), coalesce(p_utm_content, ''));
  INSERT INTO public.demo_enquiry_events
    (enquiry_id, type, from_stage, to_stage, body, actor_name, external_ref)
  VALUES (v_id, 'stage_change', NULL, 'demo_booked', p_note, 'Calendly', p_invitee_uri);
  RETURN jsonb_build_object('result', 'created', 'id', v_id);
EXCEPTION
  WHEN unique_violation THEN
    RETURN jsonb_build_object('result', 'duplicate');
END;
$$;

REVOKE ALL ON FUNCTION public.record_calendly_booking(text, text, text, text, text, text, text, text, text, text, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.record_calendly_booking(text, text, text, text, text, text, text, text, text, text, text) TO service_role;