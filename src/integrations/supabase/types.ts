export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      app_settings: {
        Row: {
          key: string
          updated_at: string
          updated_by: string | null
          value: string | null
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          updated_by?: string | null
          value?: string | null
        }
        Update: {
          key?: string
          updated_at?: string
          updated_by?: string | null
          value?: string | null
        }
        Relationships: []
      }
      audio_files: {
        Row: {
          ambience_kind: string | null
          created_at: string
          duration_seconds: number | null
          file_url: string | null
          frequency_id: string | null
          id: string
          is_active: boolean
          org_id: string | null
          title: string
          updated_at: string
          variant: string
        }
        ComputedFields: never
        Insert: {
          ambience_kind?: string | null
          created_at?: string
          duration_seconds?: number | null
          file_url?: string | null
          frequency_id?: string | null
          id?: string
          is_active?: boolean
          org_id?: string | null
          title: string
          updated_at?: string
          variant?: string
        }
        Update: {
          ambience_kind?: string | null
          created_at?: string
          duration_seconds?: number | null
          file_url?: string | null
          frequency_id?: string | null
          id?: string
          is_active?: boolean
          org_id?: string | null
          title?: string
          updated_at?: string
          variant?: string
        }
        Relationships: [
          {
            foreignKeyName: "audio_files_frequency_id_fkey"
            columns: ["frequency_id"]
            isOneToOne: false
            referencedRelation: "frequencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "audio_files_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organisations"
            referencedColumns: ["id"]
          },
        ]
      }
      blocked_contacts: {
        Row: {
          created_at: string
          created_by: string | null
          display_name: string | null
          email: string | null
          id: string
          org_id: string
          phone: string | null
          phone_normalised: string | null
          reason: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          display_name?: string | null
          email?: string | null
          id?: string
          org_id: string
          phone?: string | null
          phone_normalised?: never
          reason?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          display_name?: string | null
          email?: string | null
          id?: string
          org_id?: string
          phone?: string | null
          phone_normalised?: never
          reason?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "blocked_contacts_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organisations"
            referencedColumns: ["id"]
          },
        ]
      }
      booking_events: {
        Row: {
          actor_name: string | null
          actor_user_id: string | null
          booking_id: string | null
          client_id: string | null
          created_at: string
          detail: NonNullable<Json>
          event_type: string
          id: string
          org_id: string
          reason_code: string | null
          requester_email: string | null
          requester_name: string | null
          requester_phone: string | null
        }
        ComputedFields: never
        Insert: {
          actor_name?: string | null
          actor_user_id?: string | null
          booking_id?: string | null
          client_id?: string | null
          created_at?: string
          detail?: NonNullable<Json>
          event_type: string
          id?: string
          org_id: string
          reason_code?: string | null
          requester_email?: string | null
          requester_name?: string | null
          requester_phone?: string | null
        }
        Update: {
          actor_name?: string | null
          actor_user_id?: string | null
          booking_id?: string | null
          client_id?: string | null
          created_at?: string
          detail?: NonNullable<Json>
          event_type?: string
          id?: string
          org_id?: string
          reason_code?: string | null
          requester_email?: string | null
          requester_name?: string | null
          requester_phone?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "booking_events_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organisations"
            referencedColumns: ["id"]
          },
        ]
      }
      booking_offer_slots: {
        Row: {
          created_at: string
          ends_at: string
          id: string
          offer_id: string
          org_id: string
          starts_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          ends_at: string
          id?: string
          offer_id: string
          org_id: string
          starts_at: string
        }
        Update: {
          created_at?: string
          ends_at?: string
          id?: string
          offer_id?: string
          org_id?: string
          starts_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "booking_offer_slots_offer_id_fkey"
            columns: ["offer_id"]
            isOneToOne: false
            referencedRelation: "booking_offers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "booking_offer_slots_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organisations"
            referencedColumns: ["id"]
          },
        ]
      }
      booking_offers: {
        Row: {
          accepted_at: string | null
          accepted_slot_id: string | null
          booking_id: string
          client_id: string
          created_at: string
          created_by: string | null
          expires_at: string
          id: string
          org_id: string
          practitioner_id: string
          reminded_at: string | null
          sent_at: string
          service_id: string | null
          status: string
          token_hash: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          accepted_slot_id?: string | null
          booking_id: string
          client_id: string
          created_at?: string
          created_by?: string | null
          expires_at: string
          id?: string
          org_id: string
          practitioner_id: string
          reminded_at?: string | null
          sent_at?: string
          service_id?: string | null
          status?: string
          token_hash: string
          updated_at?: string
        }
        Update: {
          accepted_at?: string | null
          accepted_slot_id?: string | null
          booking_id?: string
          client_id?: string
          created_at?: string
          created_by?: string | null
          expires_at?: string
          id?: string
          org_id?: string
          practitioner_id?: string
          reminded_at?: string | null
          sent_at?: string
          service_id?: string | null
          status?: string
          token_hash?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "booking_offers_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "booking_offers_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "booking_offers_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organisations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "booking_offers_practitioner_id_fkey"
            columns: ["practitioner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "booking_offers_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "services"
            referencedColumns: ["id"]
          },
        ]
      }
      bookings: {
        Row: {
          client_id: string
          created_at: string
          ends_at: string
          id: string
          notes: string | null
          org_id: string
          practitioner_id: string | null
          public_note: string | null
          service_id: string
          session_id: string | null
          source: string
          starts_at: string
          status: Database["public"]["Enums"]["booking_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          ends_at: string
          id?: string
          notes?: string | null
          org_id: string
          practitioner_id?: string | null
          public_note?: string | null
          service_id: string
          session_id?: string | null
          source?: string
          starts_at: string
          status?: Database["public"]["Enums"]["booking_status"]
          updated_at?: string
        }
        Update: {
          client_id?: string
          created_at?: string
          ends_at?: string
          id?: string
          notes?: string | null
          org_id?: string
          practitioner_id?: string | null
          public_note?: string | null
          service_id?: string
          session_id?: string | null
          source?: string
          starts_at?: string
          status?: Database["public"]["Enums"]["booking_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "bookings_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organisations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "services"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      client_clearance_letter_revocations: {
        Row: {
          created_at: string
          id: string
          letter_id: string
          org_id: string
          pseudonym_id: string
          reason: string
          revoked_by: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          letter_id: string
          org_id: string
          pseudonym_id: string
          reason: string
          revoked_by: string
        }
        Update: {
          created_at?: string
          id?: string
          letter_id?: string
          org_id?: string
          pseudonym_id?: string
          reason?: string
          revoked_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_clearance_letter_revocations_letter_id_fkey"
            columns: ["letter_id"]
            isOneToOne: true
            referencedRelation: "client_clearance_letters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_clearance_letter_revocations_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organisations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_clearance_letter_revocations_pseudonym_id_fkey"
            columns: ["pseudonym_id"]
            isOneToOne: false
            referencedRelation: "client_pseudonyms"
            referencedColumns: ["id"]
          },
        ]
      }
      client_clearance_letters: {
        Row: {
          client_id: string
          created_at: string
          file_path: string | null
          id: string
          issued_on: string | null
          issuer_name: string
          item_key: string
          notes: string | null
          org_id: string
          pseudonym_id: string
          recorded_by: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          file_path?: string | null
          id?: string
          issued_on?: string | null
          issuer_name: string
          item_key: string
          notes?: string | null
          org_id: string
          pseudonym_id: string
          recorded_by: string
        }
        Update: {
          client_id?: string
          created_at?: string
          file_path?: string | null
          id?: string
          issued_on?: string | null
          issuer_name?: string
          item_key?: string
          notes?: string | null
          org_id?: string
          pseudonym_id?: string
          recorded_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_clearance_letters_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_clearance_letters_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organisations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_clearance_letters_pseudonym_id_fkey"
            columns: ["pseudonym_id"]
            isOneToOne: false
            referencedRelation: "client_pseudonyms"
            referencedColumns: ["id"]
          },
        ]
      }
      client_notes: {
        Row: {
          author_id: string | null
          author_name: string | null
          body: string
          client_id: string
          created_at: string
          id: string
          kind: string
          org_id: string
          pseudonym_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          author_name?: string | null
          body: string
          client_id: string
          created_at?: string
          id?: string
          kind?: string
          org_id: string
          pseudonym_id: string
          updated_at?: string
        }
        Update: {
          author_id?: string | null
          author_name?: string | null
          body?: string
          client_id?: string
          created_at?: string
          id?: string
          kind?: string
          org_id?: string
          pseudonym_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_notes_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_notes_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organisations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_notes_pseudonym_id_fkey"
            columns: ["pseudonym_id"]
            isOneToOne: false
            referencedRelation: "client_pseudonyms"
            referencedColumns: ["id"]
          },
        ]
      }
      client_pseudonyms: {
        Row: {
          created_at: string
          id: string
          label: string
          org_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          label?: string
          org_id: string
        }
        Update: {
          created_at?: string
          id?: string
          label?: string
          org_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_pseudonyms_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organisations"
            referencedColumns: ["id"]
          },
        ]
      }
      client_screenings: {
        Row: {
          blocking_items: string[]
          booking_id: string | null
          checklist_snapshot: NonNullable<Json>
          checklist_version: string
          cleared_items: NonNullable<Json>
          client_id: string
          client_signature: string
          client_signed_at: string
          consent_text_snapshot: string
          consent_version: number | null
          created_at: string
          decline_reason: string | null
          flagged_items: string[]
          health_text_snapshot: string | null
          id: string
          is_reattestation: boolean
          none_apply: boolean
          org_id: string
          org_name_snapshot: string | null
          outcome: string
          practitioner_id: string
          practitioner_notes: string | null
          practitioner_signature: string
          practitioner_signed_at: string
          prior_screening_id: string | null
          privacy_text_snapshot: string | null
          pseudonym_id: string
          response: string
        }
        ComputedFields: never
        Insert: {
          blocking_items?: string[]
          booking_id?: string | null
          checklist_snapshot: NonNullable<Json>
          checklist_version: string
          cleared_items?: NonNullable<Json>
          client_id: string
          client_signature: string
          client_signed_at?: string
          consent_text_snapshot: string
          consent_version?: number | null
          created_at?: string
          decline_reason?: string | null
          flagged_items?: string[]
          health_text_snapshot?: string | null
          id?: string
          is_reattestation?: boolean
          none_apply: boolean
          org_id: string
          org_name_snapshot?: string | null
          outcome: string
          practitioner_id: string
          practitioner_notes?: string | null
          practitioner_signature: string
          practitioner_signed_at?: string
          prior_screening_id?: string | null
          privacy_text_snapshot?: string | null
          pseudonym_id: string
          response: string
        }
        Update: {
          blocking_items?: string[]
          booking_id?: string | null
          checklist_snapshot?: NonNullable<Json>
          checklist_version?: string
          cleared_items?: NonNullable<Json>
          client_id?: string
          client_signature?: string
          client_signed_at?: string
          consent_text_snapshot?: string
          consent_version?: number | null
          created_at?: string
          decline_reason?: string | null
          flagged_items?: string[]
          health_text_snapshot?: string | null
          id?: string
          is_reattestation?: boolean
          none_apply?: boolean
          org_id?: string
          org_name_snapshot?: string | null
          outcome?: string
          practitioner_id?: string
          practitioner_notes?: string | null
          practitioner_signature?: string
          practitioner_signed_at?: string
          prior_screening_id?: string | null
          privacy_text_snapshot?: string | null
          pseudonym_id?: string
          response?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_screenings_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organisations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_screenings_prior_screening_id_fkey"
            columns: ["prior_screening_id"]
            isOneToOne: false
            referencedRelation: "client_screenings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_screenings_pseudonym_id_fkey"
            columns: ["pseudonym_id"]
            isOneToOne: false
            referencedRelation: "client_pseudonyms"
            referencedColumns: ["id"]
          },
        ]
      }
      clients: {
        Row: {
          created_at: string
          date_of_birth: string | null
          email: string | null
          email_status: Database["public"]["Enums"]["email_status"]
          email_status_updated_at: string | null
          first_name: string
          id: string
          last_name: string
          org_id: string
          phone: string | null
          phone_normalised: string | null
          pseudonym_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date_of_birth?: string | null
          email?: string | null
          email_status?: Database["public"]["Enums"]["email_status"]
          email_status_updated_at?: string | null
          first_name: string
          id?: string
          last_name: string
          org_id: string
          phone?: string | null
          phone_normalised?: never
          pseudonym_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          date_of_birth?: string | null
          email?: string | null
          email_status?: Database["public"]["Enums"]["email_status"]
          email_status_updated_at?: string | null
          first_name?: string
          id?: string
          last_name?: string
          org_id?: string
          phone?: string | null
          phone_normalised?: never
          pseudonym_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "clients_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organisations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "clients_pseudonym_id_fkey"
            columns: ["pseudonym_id"]
            isOneToOne: false
            referencedRelation: "client_pseudonyms"
            referencedColumns: ["id"]
          },
        ]
      }
      crawler_visits: {
        Row: {
          bot_name: string
          id: number
          path: string
          status_code: number
          visited_at: string
        }
        ComputedFields: never
        Insert: {
          bot_name: string
          id?: never
          path: string
          status_code: number
          visited_at?: string
        }
        Update: {
          bot_name?: string
          id?: never
          path?: string
          status_code?: number
          visited_at?: string
        }
        Relationships: []
      }
      demo_enquiries: {
        Row: {
          created_at: string
          email: string
          id: string
          lost_reason: string | null
          name: string
          next_follow_up_on: string | null
          notification_error: string | null
          notification_status: string
          owner_id: string | null
          phone: string | null
          practice: string
          reference: string
          stage: string
          suburb: string
          updated_at: string
          utm_campaign: string
          utm_content: string
          utm_medium: string
          utm_source: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id: string
          lost_reason?: string | null
          name: string
          next_follow_up_on?: string | null
          notification_error?: string | null
          notification_status?: string
          owner_id?: string | null
          phone?: string | null
          practice: string
          reference: string
          stage?: string
          suburb: string
          updated_at?: string
          utm_campaign?: string
          utm_content?: string
          utm_medium?: string
          utm_source?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          lost_reason?: string | null
          name?: string
          next_follow_up_on?: string | null
          notification_error?: string | null
          notification_status?: string
          owner_id?: string | null
          phone?: string | null
          practice?: string
          reference?: string
          stage?: string
          suburb?: string
          updated_at?: string
          utm_campaign?: string
          utm_content?: string
          utm_medium?: string
          utm_source?: string
        }
        Relationships: []
      }
      demo_enquiry_events: {
        Row: {
          actor_id: string | null
          actor_name: string | null
          body: string | null
          created_at: string
          enquiry_id: string
          external_ref: string | null
          from_stage: string | null
          id: string
          to_stage: string | null
          type: string
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          actor_name?: string | null
          body?: string | null
          created_at?: string
          enquiry_id: string
          external_ref?: string | null
          from_stage?: string | null
          id?: string
          to_stage?: string | null
          type: string
        }
        Update: {
          actor_id?: string | null
          actor_name?: string | null
          body?: string | null
          created_at?: string
          enquiry_id?: string
          external_ref?: string | null
          from_stage?: string | null
          id?: string
          to_stage?: string | null
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "demo_enquiry_events_enquiry_id_fkey"
            columns: ["enquiry_id"]
            isOneToOne: false
            referencedRelation: "demo_enquiries"
            referencedColumns: ["id"]
          },
        ]
      }
      frequencies: {
        Row: {
          benefits: string | null
          body_area_tags: string[]
          color: string | null
          created_at: string
          description: string | null
          goal_tags: string[]
          hz: number
          id: string
          name: string
          pain_affinity: number
          sleep_affinity: number
          stress_affinity: number
          traditional_associations: string | null
        }
        ComputedFields: never
        Insert: {
          benefits?: string | null
          body_area_tags?: string[]
          color?: string | null
          created_at?: string
          description?: string | null
          goal_tags?: string[]
          hz: number
          id?: string
          name: string
          pain_affinity?: number
          sleep_affinity?: number
          stress_affinity?: number
          traditional_associations?: string | null
        }
        Update: {
          benefits?: string | null
          body_area_tags?: string[]
          color?: string | null
          created_at?: string
          description?: string | null
          goal_tags?: string[]
          hz?: number
          id?: string
          name?: string
          pain_affinity?: number
          sleep_affinity?: number
          stress_affinity?: number
          traditional_associations?: string | null
        }
        Relationships: []
      }
      home_accounts: {
        Row: {
          access_code_id: string
          created_at: string
          display_name: string | null
          email: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          access_code_id: string
          created_at?: string
          display_name?: string | null
          email: string
          updated_at?: string
          user_id: string
        }
        Update: {
          access_code_id?: string
          created_at?: string
          display_name?: string | null
          email?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "home_accounts_access_code_id_fkey"
            columns: ["access_code_id"]
            isOneToOne: true
            referencedRelation: "kit_access_codes"
            referencedColumns: ["id"]
          },
        ]
      }
      home_safety_acknowledgements: {
        Row: {
          acknowledged_at: string
          created_at: string
          id: string
          signature: string
          user_id: string
          version: string
        }
        ComputedFields: never
        Insert: {
          acknowledged_at?: string
          created_at?: string
          id?: string
          signature: string
          user_id: string
          version: string
        }
        Update: {
          acknowledged_at?: string
          created_at?: string
          id?: string
          signature?: string
          user_id?: string
          version?: string
        }
        Relationships: []
      }
      kit_access_codes: {
        Row: {
          access_level: string
          buyer_email: string
          buyer_name: string | null
          buyer_phone: string | null
          buyer_type: string
          code: string
          created_at: string
          id: string
          issued_at: string
          package_key: string | null
          redeemed_at: string | null
          redeemed_by: string | null
          replaced_by_id: string | null
          revoked_at: string | null
          revoked_reason: string | null
          source: string
          source_ref: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          access_level?: string
          buyer_email: string
          buyer_name?: string | null
          buyer_phone?: string | null
          buyer_type?: string
          code: string
          created_at?: string
          id?: string
          issued_at?: string
          package_key?: string | null
          redeemed_at?: string | null
          redeemed_by?: string | null
          replaced_by_id?: string | null
          revoked_at?: string | null
          revoked_reason?: string | null
          source?: string
          source_ref?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          access_level?: string
          buyer_email?: string
          buyer_name?: string | null
          buyer_phone?: string | null
          buyer_type?: string
          code?: string
          created_at?: string
          id?: string
          issued_at?: string
          package_key?: string | null
          redeemed_at?: string | null
          redeemed_by?: string | null
          replaced_by_id?: string | null
          revoked_at?: string | null
          revoked_reason?: string | null
          source?: string
          source_ref?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "kit_access_codes_replaced_by_id_fkey"
            columns: ["replaced_by_id"]
            isOneToOne: false
            referencedRelation: "kit_access_codes"
            referencedColumns: ["id"]
          },
        ]
      }
      kit_invoices: {
        Row: {
          abn: string | null
          billing_address: string | null
          business_name: string | null
          buyer_type: string
          created_at: string
          created_by: string | null
          currency: string
          customer_email: string | null
          customer_name: string
          customer_phone: string | null
          discount_cents: number
          due_date: string | null
          gst_cents: number
          id: string
          invoice_number: string
          list_cents: number
          notes: string | null
          order_id: string | null
          package_key: string
          package_label: string
          payment_terms: string
          plan: string
          shipping_address: string | null
          shipping_cents: number
          shipping_gst_inclusive: boolean
          shipping_region: string | null
          stage: string
          status: string
          stripe_session_id: string | null
          total_cents: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          abn?: string | null
          billing_address?: string | null
          business_name?: string | null
          buyer_type?: string
          created_at?: string
          created_by?: string | null
          currency?: string
          customer_email?: string | null
          customer_name: string
          customer_phone?: string | null
          discount_cents?: number
          due_date?: string | null
          gst_cents?: number
          id?: string
          invoice_number: string
          list_cents?: number
          notes?: string | null
          order_id?: string | null
          package_key: string
          package_label: string
          payment_terms?: string
          plan?: string
          shipping_address?: string | null
          shipping_cents?: number
          shipping_gst_inclusive?: boolean
          shipping_region?: string | null
          stage?: string
          status?: string
          stripe_session_id?: string | null
          total_cents?: number
          updated_at?: string
        }
        Update: {
          abn?: string | null
          billing_address?: string | null
          business_name?: string | null
          buyer_type?: string
          created_at?: string
          created_by?: string | null
          currency?: string
          customer_email?: string | null
          customer_name?: string
          customer_phone?: string | null
          discount_cents?: number
          due_date?: string | null
          gst_cents?: number
          id?: string
          invoice_number?: string
          list_cents?: number
          notes?: string | null
          order_id?: string | null
          package_key?: string
          package_label?: string
          payment_terms?: string
          plan?: string
          shipping_address?: string | null
          shipping_cents?: number
          shipping_gst_inclusive?: boolean
          shipping_region?: string | null
          stage?: string
          status?: string
          stripe_session_id?: string | null
          total_cents?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "kit_invoices_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "kit_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      kit_onboarding_orders: {
        Row: {
          abn: string | null
          amount_cents: number | null
          business_name: string | null
          contact_email: string
          contact_name: string | null
          contact_phone: string | null
          created_at: string
          id: string
          notes: string | null
          org_id: string | null
          package_key: string | null
          plan: string | null
          provisioned_at: string | null
          provisioned_by: string | null
          shipping_address: string | null
          source: string
          source_ref: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          abn?: string | null
          amount_cents?: number | null
          business_name?: string | null
          contact_email: string
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          org_id?: string | null
          package_key?: string | null
          plan?: string | null
          provisioned_at?: string | null
          provisioned_by?: string | null
          shipping_address?: string | null
          source?: string
          source_ref?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          abn?: string | null
          amount_cents?: number | null
          business_name?: string | null
          contact_email?: string
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          org_id?: string | null
          package_key?: string | null
          plan?: string | null
          provisioned_at?: string | null
          provisioned_by?: string | null
          shipping_address?: string | null
          source?: string
          source_ref?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "kit_onboarding_orders_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organisations"
            referencedColumns: ["id"]
          },
        ]
      }
      kit_order_events: {
        Row: {
          created_at: string
          detail: NonNullable<Json>
          event_type: string
          from_state: string | null
          id: string
          order_id: string
          stripe_ref: string | null
          to_state: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detail?: NonNullable<Json>
          event_type: string
          from_state?: string | null
          id?: string
          order_id: string
          stripe_ref?: string | null
          to_state?: string | null
        }
        Update: {
          created_at?: string
          detail?: NonNullable<Json>
          event_type?: string
          from_state?: string | null
          id?: string
          order_id?: string
          stripe_ref?: string | null
          to_state?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "kit_order_events_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "kit_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      kit_orders: {
        Row: {
          abn: string | null
          access_applied_at: string | null
          access_level: string
          arrears_entered_at: string | null
          arrears_since: string | null
          balance_cents: number
          balance_paid_at: string | null
          business_name: string | null
          buyer_type: string
          cancelled_at: string | null
          card_expiry_warned_at: string | null
          collected_cents: number
          contact_email: string | null
          contact_name: string | null
          contact_phone: string | null
          contract_cents: number
          created_at: string
          defaulted_at: string | null
          deposit_cents: number
          deposit_paid_at: string | null
          discount_cents: number
          dunning_paused_until: string | null
          dunning_stage: number
          expired_at: string | null
          expires_at: string | null
          failure_count: number
          first_failure_at: string | null
          fulfilled_at: string | null
          gst_cents: number
          id: string
          last_dunning_at: string | null
          list_cents: number
          notes: string | null
          order_number: string
          owed_cents: number
          package_key: string
          package_label: string
          path: string | null
          payment_channel: string
          payments_due: number
          payments_made: number
          pickup: boolean
          plan_completed_at: string | null
          plan_deposit_balance_cents: number | null
          plan_monthly_cents: number | null
          plan_months: number | null
          plan_started_at: string | null
          prior_failure_count: number
          promo_code: string | null
          promo_code_id: string | null
          promo_percent: number | null
          refund_cents: number | null
          refunded_at: string | null
          reminder_25_sent_at: string | null
          reminder_7_sent_at: string | null
          shipping_address: string | null
          shipping_cents: number
          shipping_charged_at: string | null
          shipping_gst_inclusive: boolean
          shipping_label: string | null
          shipping_region: string | null
          ships_kit: boolean
          ships_table: boolean
          state: string
          stripe_balance_payment_intent: string | null
          stripe_balance_session_id: string | null
          stripe_customer_id: string | null
          stripe_deposit_payment_intent: string | null
          stripe_deposit_session_id: string | null
          stripe_subscription_id: string | null
          token_hash: string
          updated_at: string
          wind_down_at: string | null
          write_off_cents: number | null
          written_off_at: string | null
        }
        ComputedFields: never
        Insert: {
          abn?: string | null
          access_applied_at?: string | null
          access_level?: string
          arrears_entered_at?: string | null
          arrears_since?: string | null
          balance_cents?: number
          balance_paid_at?: string | null
          business_name?: string | null
          buyer_type?: string
          cancelled_at?: string | null
          card_expiry_warned_at?: string | null
          collected_cents?: number
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          contract_cents?: number
          created_at?: string
          defaulted_at?: string | null
          deposit_cents?: number
          deposit_paid_at?: string | null
          discount_cents?: number
          dunning_paused_until?: string | null
          dunning_stage?: number
          expired_at?: string | null
          expires_at?: string | null
          failure_count?: number
          first_failure_at?: string | null
          fulfilled_at?: string | null
          gst_cents?: number
          id?: string
          last_dunning_at?: string | null
          list_cents: number
          notes?: string | null
          order_number: string
          owed_cents?: number
          package_key: string
          package_label: string
          path?: string | null
          payment_channel?: string
          payments_due?: number
          payments_made?: number
          pickup?: boolean
          plan_completed_at?: string | null
          plan_deposit_balance_cents?: number | null
          plan_monthly_cents?: number | null
          plan_months?: number | null
          plan_started_at?: string | null
          prior_failure_count?: number
          promo_code?: string | null
          promo_code_id?: string | null
          promo_percent?: number | null
          refund_cents?: number | null
          refunded_at?: string | null
          reminder_25_sent_at?: string | null
          reminder_7_sent_at?: string | null
          shipping_address?: string | null
          shipping_cents?: number
          shipping_charged_at?: string | null
          shipping_gst_inclusive?: boolean
          shipping_label?: string | null
          shipping_region?: string | null
          ships_kit?: boolean
          ships_table?: boolean
          state?: string
          stripe_balance_payment_intent?: string | null
          stripe_balance_session_id?: string | null
          stripe_customer_id?: string | null
          stripe_deposit_payment_intent?: string | null
          stripe_deposit_session_id?: string | null
          stripe_subscription_id?: string | null
          token_hash: string
          updated_at?: string
          wind_down_at?: string | null
          write_off_cents?: number | null
          written_off_at?: string | null
        }
        Update: {
          abn?: string | null
          access_applied_at?: string | null
          access_level?: string
          arrears_entered_at?: string | null
          arrears_since?: string | null
          balance_cents?: number
          balance_paid_at?: string | null
          business_name?: string | null
          buyer_type?: string
          cancelled_at?: string | null
          card_expiry_warned_at?: string | null
          collected_cents?: number
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          contract_cents?: number
          created_at?: string
          defaulted_at?: string | null
          deposit_cents?: number
          deposit_paid_at?: string | null
          discount_cents?: number
          dunning_paused_until?: string | null
          dunning_stage?: number
          expired_at?: string | null
          expires_at?: string | null
          failure_count?: number
          first_failure_at?: string | null
          fulfilled_at?: string | null
          gst_cents?: number
          id?: string
          last_dunning_at?: string | null
          list_cents?: number
          notes?: string | null
          order_number?: string
          owed_cents?: number
          package_key?: string
          package_label?: string
          path?: string | null
          payment_channel?: string
          payments_due?: number
          payments_made?: number
          pickup?: boolean
          plan_completed_at?: string | null
          plan_deposit_balance_cents?: number | null
          plan_monthly_cents?: number | null
          plan_months?: number | null
          plan_started_at?: string | null
          prior_failure_count?: number
          promo_code?: string | null
          promo_code_id?: string | null
          promo_percent?: number | null
          refund_cents?: number | null
          refunded_at?: string | null
          reminder_25_sent_at?: string | null
          reminder_7_sent_at?: string | null
          shipping_address?: string | null
          shipping_cents?: number
          shipping_charged_at?: string | null
          shipping_gst_inclusive?: boolean
          shipping_label?: string | null
          shipping_region?: string | null
          ships_kit?: boolean
          ships_table?: boolean
          state?: string
          stripe_balance_payment_intent?: string | null
          stripe_balance_session_id?: string | null
          stripe_customer_id?: string | null
          stripe_deposit_payment_intent?: string | null
          stripe_deposit_session_id?: string | null
          stripe_subscription_id?: string | null
          token_hash?: string
          updated_at?: string
          wind_down_at?: string | null
          write_off_cents?: number | null
          written_off_at?: string | null
        }
        Relationships: []
      }
      kit_package_prices: {
        Row: {
          list_cents: number
          package_key: string
          plan_deposit_balance_cents: number
          plan_list_cents: number
          plan_monthly_cents: number
          plan_months: number
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          list_cents: number
          package_key: string
          plan_deposit_balance_cents: number
          plan_list_cents: number
          plan_monthly_cents: number
          plan_months: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          list_cents?: number
          package_key?: string
          plan_deposit_balance_cents?: number
          plan_list_cents?: number
          plan_monthly_cents?: number
          plan_months?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      kit_payments: {
        Row: {
          amount_cents: number
          created_at: string
          created_by: string | null
          gst_cents: number
          id: string
          invoice_id: string
          method: string
          notes: string | null
          paid_at: string
          receipt_number: string
          reference: string | null
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          created_at?: string
          created_by?: string | null
          gst_cents?: number
          id?: string
          invoice_id: string
          method?: string
          notes?: string | null
          paid_at?: string
          receipt_number: string
          reference?: string | null
        }
        Update: {
          amount_cents?: number
          created_at?: string
          created_by?: string | null
          gst_cents?: number
          id?: string
          invoice_id?: string
          method?: string
          notes?: string | null
          paid_at?: string
          receipt_number?: string
          reference?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "kit_payments_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "kit_invoices"
            referencedColumns: ["id"]
          },
        ]
      }
      org_policy_audit: {
        Row: {
          created_at: string
          edited_by: string
          edited_by_name: string | null
          field: string
          id: string
          new_value: string | null
          old_value: string | null
          org_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          edited_by: string
          edited_by_name?: string | null
          field: string
          id?: string
          new_value?: string | null
          old_value?: string | null
          org_id: string
        }
        Update: {
          created_at?: string
          edited_by?: string
          edited_by_name?: string | null
          field?: string
          id?: string
          new_value?: string | null
          old_value?: string | null
          org_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "org_policy_audit_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organisations"
            referencedColumns: ["id"]
          },
        ]
      }
      organisations: {
        Row: {
          abn: string | null
          address_city: string | null
          address_country: string | null
          address_line1: string | null
          address_line2: string | null
          address_postcode: string | null
          address_state: string | null
          brand_color: string | null
          business_name: string | null
          checkin_items: string[]
          clinic_type: string
          clinic_type_confirmed: boolean
          configured_acknowledgement_at: string | null
          configured_acknowledgement_by: string | null
          configured_acknowledgement_signature: string | null
          configured_at: string | null
          consent_text: string | null
          consent_version: number
          contact_email: string | null
          created_at: string
          directory_listed: boolean
          flyer_design: Json | null
          health_policy_text: string | null
          id: string
          is_configured: boolean
          logo_path: string | null
          logo_url: string | null
          music_licence_expires_at: string | null
          music_licence_note: string | null
          music_licence_plan: Database["public"]["Enums"]["music_licence_plan"]
          music_licence_status: Database["public"]["Enums"]["music_licence_status"]
          name: string
          plan_access_level: string
          practitioners_can_complete_unpaid: boolean
          practitioners_can_manage_bookings: boolean
          practitioners_can_manage_clients: boolean
          practitioners_can_view_all_clients: boolean
          privacy_policy_text: string | null
          public_allow_practitioner_choice: boolean
          public_blurb: string | null
          public_booking_enabled: boolean
          public_contact_email: string | null
          public_contact_phone: string | null
          public_show_email: boolean
          public_show_phone: boolean
          public_show_practitioners: boolean
          public_strapline: string | null
          public_suburb: string | null
          published: boolean
          retail_show_address: boolean
          slug: string | null
          status: Database["public"]["Enums"]["org_status"]
          suspended_by_order_id: string | null
          theme_accent: string | null
          theme_primary: string | null
          theme_sidebar: string | null
          timezone: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          abn?: string | null
          address_city?: string | null
          address_country?: string | null
          address_line1?: string | null
          address_line2?: string | null
          address_postcode?: string | null
          address_state?: string | null
          brand_color?: string | null
          business_name?: string | null
          checkin_items?: string[]
          clinic_type?: string
          clinic_type_confirmed?: boolean
          configured_acknowledgement_at?: string | null
          configured_acknowledgement_by?: string | null
          configured_acknowledgement_signature?: string | null
          configured_at?: string | null
          consent_text?: string | null
          consent_version?: number
          contact_email?: string | null
          created_at?: string
          directory_listed?: boolean
          flyer_design?: Json | null
          health_policy_text?: string | null
          id?: string
          is_configured?: boolean
          logo_path?: string | null
          logo_url?: string | null
          music_licence_expires_at?: string | null
          music_licence_note?: string | null
          music_licence_plan?: Database["public"]["Enums"]["music_licence_plan"]
          music_licence_status?: Database["public"]["Enums"]["music_licence_status"]
          name: string
          plan_access_level?: string
          practitioners_can_complete_unpaid?: boolean
          practitioners_can_manage_bookings?: boolean
          practitioners_can_manage_clients?: boolean
          practitioners_can_view_all_clients?: boolean
          privacy_policy_text?: string | null
          public_allow_practitioner_choice?: boolean
          public_blurb?: string | null
          public_booking_enabled?: boolean
          public_contact_email?: string | null
          public_contact_phone?: string | null
          public_show_email?: boolean
          public_show_phone?: boolean
          public_show_practitioners?: boolean
          public_strapline?: string | null
          public_suburb?: string | null
          published?: boolean
          retail_show_address?: boolean
          slug?: string | null
          status?: Database["public"]["Enums"]["org_status"]
          suspended_by_order_id?: string | null
          theme_accent?: string | null
          theme_primary?: string | null
          theme_sidebar?: string | null
          timezone?: string
          updated_at?: string
        }
        Update: {
          abn?: string | null
          address_city?: string | null
          address_country?: string | null
          address_line1?: string | null
          address_line2?: string | null
          address_postcode?: string | null
          address_state?: string | null
          brand_color?: string | null
          business_name?: string | null
          checkin_items?: string[]
          clinic_type?: string
          clinic_type_confirmed?: boolean
          configured_acknowledgement_at?: string | null
          configured_acknowledgement_by?: string | null
          configured_acknowledgement_signature?: string | null
          configured_at?: string | null
          consent_text?: string | null
          consent_version?: number
          contact_email?: string | null
          created_at?: string
          directory_listed?: boolean
          flyer_design?: Json | null
          health_policy_text?: string | null
          id?: string
          is_configured?: boolean
          logo_path?: string | null
          logo_url?: string | null
          music_licence_expires_at?: string | null
          music_licence_note?: string | null
          music_licence_plan?: Database["public"]["Enums"]["music_licence_plan"]
          music_licence_status?: Database["public"]["Enums"]["music_licence_status"]
          name?: string
          plan_access_level?: string
          practitioners_can_complete_unpaid?: boolean
          practitioners_can_manage_bookings?: boolean
          practitioners_can_manage_clients?: boolean
          practitioners_can_view_all_clients?: boolean
          privacy_policy_text?: string | null
          public_allow_practitioner_choice?: boolean
          public_blurb?: string | null
          public_booking_enabled?: boolean
          public_contact_email?: string | null
          public_contact_phone?: string | null
          public_show_email?: boolean
          public_show_phone?: boolean
          public_show_practitioners?: boolean
          public_strapline?: string | null
          public_suburb?: string | null
          published?: boolean
          retail_show_address?: boolean
          slug?: string | null
          status?: Database["public"]["Enums"]["org_status"]
          suspended_by_order_id?: string | null
          theme_accent?: string | null
          theme_primary?: string | null
          theme_sidebar?: string | null
          timezone?: string
          updated_at?: string
        }
        Relationships: []
      }
      policy_templates: {
        Row: {
          body: string
          kind: string
          title: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          body: string
          kind: string
          title: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          body?: string
          kind?: string
          title?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      practitioner_availability: {
        Row: {
          created_at: string
          day_of_week: number
          end_time: string
          id: string
          is_active: boolean
          org_id: string
          practitioner_id: string
          start_time: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          day_of_week: number
          end_time: string
          id?: string
          is_active?: boolean
          org_id: string
          practitioner_id: string
          start_time: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          day_of_week?: number
          end_time?: string
          id?: string
          is_active?: boolean
          org_id?: string
          practitioner_id?: string
          start_time?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "practitioner_availability_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organisations"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_path: string | null
          bio: string | null
          created_at: string
          display_name: string | null
          email_status: Database["public"]["Enums"]["email_status"]
          email_status_updated_at: string | null
          id: string
          is_active: boolean
          org_id: string | null
          phone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_path?: string | null
          bio?: string | null
          created_at?: string
          display_name?: string | null
          email_status?: Database["public"]["Enums"]["email_status"]
          email_status_updated_at?: string | null
          id: string
          is_active?: boolean
          org_id?: string | null
          phone?: string | null
          updated_at?: string
        }
        Update: {
          avatar_path?: string | null
          bio?: string | null
          created_at?: string
          display_name?: string | null
          email_status?: Database["public"]["Enums"]["email_status"]
          email_status_updated_at?: string | null
          id?: string
          is_active?: boolean
          org_id?: string | null
          phone?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organisations"
            referencedColumns: ["id"]
          },
        ]
      }
      promo_code_redemptions: {
        Row: {
          amount_discounted_cents: number
          created_at: string
          id: string
          promo_code_id: string
          stripe_session_id: string
        }
        ComputedFields: never
        Insert: {
          amount_discounted_cents?: number
          created_at?: string
          id?: string
          promo_code_id: string
          stripe_session_id: string
        }
        Update: {
          amount_discounted_cents?: number
          created_at?: string
          id?: string
          promo_code_id?: string
          stripe_session_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "promo_code_redemptions_promo_code_id_fkey"
            columns: ["promo_code_id"]
            isOneToOne: false
            referencedRelation: "promo_codes"
            referencedColumns: ["id"]
          },
        ]
      }
      promo_codes: {
        Row: {
          active: boolean
          code: string
          created_at: string
          created_by: string | null
          discount_percent: number
          fixed_amount_cents: number | null
          id: string
          max_redemptions: number | null
          times_redeemed: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          code: string
          created_at?: string
          created_by?: string | null
          discount_percent: number
          fixed_amount_cents?: number | null
          id?: string
          max_redemptions?: number | null
          times_redeemed?: number
          updated_at?: string
        }
        Update: {
          active?: boolean
          code?: string
          created_at?: string
          created_by?: string | null
          discount_percent?: number
          fixed_amount_cents?: number | null
          id?: string
          max_redemptions?: number | null
          times_redeemed?: number
          updated_at?: string
        }
        Relationships: []
      }
      public_booking_attempts: {
        Row: {
          accepted: boolean
          created_at: string
          email_hash: string
          id: string
          ip_hash: string
          org_id: string
        }
        ComputedFields: never
        Insert: {
          accepted?: boolean
          created_at?: string
          email_hash: string
          id?: string
          ip_hash: string
          org_id: string
        }
        Update: {
          accepted?: boolean
          created_at?: string
          email_hash?: string
          id?: string
          ip_hash?: string
          org_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "public_booking_attempts_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organisations"
            referencedColumns: ["id"]
          },
        ]
      }
      services: {
        Row: {
          buffer_minutes: number
          created_at: string
          description: string | null
          duration_minutes: number
          id: string
          image_path: string | null
          is_active: boolean
          name: string
          org_id: string | null
          price: number
          rrp: number | null
          show_price: boolean
          sort_order: number
          source_global_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          buffer_minutes?: number
          created_at?: string
          description?: string | null
          duration_minutes: number
          id?: string
          image_path?: string | null
          is_active?: boolean
          name: string
          org_id?: string | null
          price?: number
          rrp?: number | null
          show_price?: boolean
          sort_order?: number
          source_global_id?: string | null
          updated_at?: string
        }
        Update: {
          buffer_minutes?: number
          created_at?: string
          description?: string | null
          duration_minutes?: number
          id?: string
          image_path?: string | null
          is_active?: boolean
          name?: string
          org_id?: string | null
          price?: number
          rrp?: number | null
          show_price?: boolean
          sort_order?: number
          source_global_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "services_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organisations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "services_source_global_id_fkey"
            columns: ["source_global_id"]
            isOneToOne: false
            referencedRelation: "services"
            referencedColumns: ["id"]
          },
        ]
      }
      session_checkins: {
        Row: {
          arousal: number | null
          client_id: string
          created_at: string
          id: string
          mood: number | null
          org_id: string
          pain: number | null
          phase: string
          physical_ease: number | null
          pseudonym_id: string
          recorded_by: string | null
          relaxation: number | null
          session_id: string
          sleep_quality: number | null
        }
        ComputedFields: never
        Insert: {
          arousal?: number | null
          client_id: string
          created_at?: string
          id?: string
          mood?: number | null
          org_id: string
          pain?: number | null
          phase: string
          physical_ease?: number | null
          pseudonym_id: string
          recorded_by?: string | null
          relaxation?: number | null
          session_id: string
          sleep_quality?: number | null
        }
        Update: {
          arousal?: number | null
          client_id?: string
          created_at?: string
          id?: string
          mood?: number | null
          org_id?: string
          pain?: number | null
          phase?: string
          physical_ease?: number | null
          pseudonym_id?: string
          recorded_by?: string | null
          relaxation?: number | null
          session_id?: string
          sleep_quality?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "session_checkins_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "session_checkins_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organisations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "session_checkins_pseudonym_id_fkey"
            columns: ["pseudonym_id"]
            isOneToOne: false
            referencedRelation: "client_pseudonyms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "session_checkins_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      sessions: {
        Row: {
          audio_ambience: boolean
          audio_resonance: string
          body_areas: string[]
          client_id: string
          client_signature: string | null
          consent_given: boolean
          contraindications: string[]
          created_at: string
          decline_reason: string | null
          health_concerns: string[]
          id: string
          org_id: string
          pain_level: number | null
          payment_amount: number | null
          payment_method: Database["public"]["Enums"]["payment_method"]
          practitioner_id: string
          practitioner_notes: string | null
          primary_goals: string[]
          pseudonym_id: string
          recommended_frequency_id: string | null
          screening_id: string | null
          service_id: string | null
          signed_at: string | null
          sleep_quality: number | null
          status: Database["public"]["Enums"]["session_status"]
          stress_level: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          audio_ambience?: boolean
          audio_resonance?: string
          body_areas?: string[]
          client_id: string
          client_signature?: string | null
          consent_given?: boolean
          contraindications?: string[]
          created_at?: string
          decline_reason?: string | null
          health_concerns?: string[]
          id?: string
          org_id: string
          pain_level?: number | null
          payment_amount?: number | null
          payment_method?: Database["public"]["Enums"]["payment_method"]
          practitioner_id: string
          practitioner_notes?: string | null
          primary_goals?: string[]
          pseudonym_id: string
          recommended_frequency_id?: string | null
          screening_id?: string | null
          service_id?: string | null
          signed_at?: string | null
          sleep_quality?: number | null
          status?: Database["public"]["Enums"]["session_status"]
          stress_level?: number | null
          updated_at?: string
        }
        Update: {
          audio_ambience?: boolean
          audio_resonance?: string
          body_areas?: string[]
          client_id?: string
          client_signature?: string | null
          consent_given?: boolean
          contraindications?: string[]
          created_at?: string
          decline_reason?: string | null
          health_concerns?: string[]
          id?: string
          org_id?: string
          pain_level?: number | null
          payment_amount?: number | null
          payment_method?: Database["public"]["Enums"]["payment_method"]
          practitioner_id?: string
          practitioner_notes?: string | null
          primary_goals?: string[]
          pseudonym_id?: string
          recommended_frequency_id?: string | null
          screening_id?: string | null
          service_id?: string | null
          signed_at?: string | null
          sleep_quality?: number | null
          status?: Database["public"]["Enums"]["session_status"]
          stress_level?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "sessions_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sessions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organisations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sessions_pseudonym_id_fkey"
            columns: ["pseudonym_id"]
            isOneToOne: false
            referencedRelation: "client_pseudonyms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sessions_recommended_frequency_id_fkey"
            columns: ["recommended_frequency_id"]
            isOneToOne: false
            referencedRelation: "frequencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sessions_screening_id_fkey"
            columns: ["screening_id"]
            isOneToOne: false
            referencedRelation: "client_screenings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sessions_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "services"
            referencedColumns: ["id"]
          },
        ]
      }
      shipping_rates: {
        Row: {
          active: boolean
          allowed_countries: string[]
          allowed_states: string[]
          amount_cents: number
          applies_to: string
          created_at: string
          gst_inclusive: boolean
          id: string
          label: string
          region: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          allowed_countries?: string[]
          allowed_states?: string[]
          amount_cents: number
          applies_to?: string
          created_at?: string
          gst_inclusive?: boolean
          id?: string
          label: string
          region: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          active?: boolean
          allowed_countries?: string[]
          allowed_states?: string[]
          amount_cents?: number
          applies_to?: string
          created_at?: string
          gst_inclusive?: boolean
          id?: string
          label?: string
          region?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      support_access_grants: {
        Row: {
          created_at: string
          expires_at: string
          granted_at: string
          granted_by: string
          id: string
          org_id: string
          revoked_at: string | null
          revoked_by: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at: string
          granted_at?: string
          granted_by: string
          id?: string
          org_id: string
          revoked_at?: string | null
          revoked_by?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          expires_at?: string
          granted_at?: string
          granted_by?: string
          id?: string
          org_id?: string
          revoked_at?: string | null
          revoked_by?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_access_grants_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organisations"
            referencedColumns: ["id"]
          },
        ]
      }
      support_sessions: {
        Row: {
          created_at: string
          emergency: boolean
          entered_at: string
          exited_at: string | null
          grant_id: string | null
          id: string
          org_id: string
          reason: string | null
          super_admin_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          emergency?: boolean
          entered_at?: string
          exited_at?: string | null
          grant_id?: string | null
          id?: string
          org_id: string
          reason?: string | null
          super_admin_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          emergency?: boolean
          entered_at?: string
          exited_at?: string | null
          grant_id?: string | null
          id?: string
          org_id?: string
          reason?: string | null
          super_admin_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_sessions_grant_id_fkey"
            columns: ["grant_id"]
            isOneToOne: false
            referencedRelation: "support_access_grants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_sessions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organisations"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          org_id: string | null
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          org_id?: string | null
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          org_id?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_roles_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organisations"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      client_item_cleared: {
        Args: { _client_id: string; _item: string }
        Returns: boolean
      }
      crawler_top_paths: {
        Args: Record<PropertyKey, never>
        Returns: {
          bot_name: string
          last_status: number
          path: string
          rank: number
          visits: number
        }[]
      }
      crawler_visits_weekly: {
        Args: Record<PropertyKey, never>
        Returns: {
          bot_name: string
          visits: number
          week_start: string
        }[]
      }
      current_org_id: { Args: Record<PropertyKey, never>; Returns: string }
      get_public_availability: {
        Args: { p_slug: string }
        Returns: {
          day_of_week: number
          end_time: string
          start_time: string
        }[]
      }
      get_public_directory: {
        Args: { p_slug?: string }
        Returns: {
          name: string
          postcode: string
          slug: string
          state: string
          suburb: string
          telephone: string
          updated_at: string
        }[]
      }
      get_public_org: {
        Args: { p_slug: string }
        Returns: {
          brand_color: string
          clinic_type: string
          logo_url: string
          name: string
          public_address: string
          public_allow_practitioner_choice: boolean
          public_blurb: string
          public_booking_enabled: boolean
          public_contact_email: string
          public_contact_phone: string
          public_show_practitioners: boolean
          public_strapline: string
          public_suburb: string
          slug: string
          theme_primary: string
          theme_sidebar: string
          timezone: string
        }[]
      }
      get_public_practitioner_availability: {
        Args: { p_slug: string }
        Returns: {
          day_of_week: number
          end_time: string
          practitioner_id: string
          start_time: string
        }[]
      }
      get_public_services: {
        Args: { p_slug: string }
        Returns: {
          description: string
          duration_minutes: number
          id: string
          image_path: string
          name: string
          price: number
          show_price: boolean
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      home_plan_access_level: { Args: { _user_id: string }; Returns: string }
      is_home_user: { Args: { _user_id: string }; Returns: boolean }
      is_org_admin: {
        Args: { _org_id: string; _user_id: string }
        Returns: boolean
      }
      is_super_admin: { Args: { _user_id: string }; Returns: boolean }
      next_kit_invoice_number: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      next_kit_order_number: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      next_kit_receipt_number: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      normalise_phone: { Args: { _phone: string }; Returns: string }
      org_has_active_support_grant: {
        Args: { _org_id: string }
        Returns: boolean
      }
      org_music_licence_ok: { Args: { _org_id: string }; Returns: boolean }
      org_plan_access_ok: { Args: { _org_id: string }; Returns: boolean }
      org_practitioner_permission: {
        Args: { _flag: string; _org_id: string }
        Returns: boolean
      }
      platform_org_session_metrics: {
        Args: { _since: string }
        Returns: {
          org_id: string
          revenue_total: number
          sessions_30d: number
          sessions_total: number
        }[]
      }
      record_calendly_booking: {
        Args: {
          p_email: string
          p_invitee_uri: string
          p_name: string
          p_note: string
          p_phone: string
          p_practice: string
          p_suburb: string
          p_utm_campaign: string
          p_utm_content: string
          p_utm_medium: string
          p_utm_source: string
        }
        Returns: Json
      }
      super_admin_supporting_org: {
        Args: { _org_id: string; _user_id: string }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "super_admin" | "org_admin" | "practitioner"
      booking_status:
        | "pending"
        | "confirmed"
        | "in_progress"
        | "completed"
        | "cancelled"
        | "no_show"
      email_status: "valid" | "bounced" | "complained" | "unsubscribed"
      music_licence_plan: "none" | "basic" | "pro"
      music_licence_status: "trial" | "active" | "expired"
      org_status: "active" | "suspended"
      payment_method:
        | "cash"
        | "eftpos"
        | "payid"
        | "other"
        | "none"
        | "unpaid"
        | "comp"
      session_status: "draft" | "completed" | "cancelled"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["super_admin", "org_admin", "practitioner"],
      booking_status: [
        "pending",
        "confirmed",
        "in_progress",
        "completed",
        "cancelled",
        "no_show",
      ],
      email_status: ["valid", "bounced", "complained", "unsubscribed"],
      music_licence_plan: ["none", "basic", "pro"],
      music_licence_status: ["trial", "active", "expired"],
      org_status: ["active", "suspended"],
      payment_method: [
        "cash",
        "eftpos",
        "payid",
        "other",
        "none",
        "unpaid",
        "comp",
      ],
      session_status: ["draft", "completed", "cancelled"],
    },
  },
} as const
