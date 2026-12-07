import { INSTALL_FAQ_ANSWER } from "@/lib/kit-contents";

/** Homepage FAQ, also used (in part) by the ad landing pages. Wording changes here change both. */
export const FAQ_ITEMS: { q: string; a: string }[] = [
  {
    q: "What is the difference between Basic, Pro and Platinum?",
    a: "Basic fits your compatible timber-base table and runs on the phone, tablet or laptop you already use. Tablet not included. Pro adds a dedicated 10 inch tablet. Platinum adds a new therapy table with the system already fitted. Headphones, 100 disposable headphone covers, the business app, clinic webpage and marketing material are included with all three.",
  },
  {
    q: "Can I run a clinic on the Home package?",
    a: "No. Home includes the personal app only. It has no bookings, no client records and no clinic webpage, and it does not include the consumables or flyers a practice needs.",
  },
  {
    q: "Is shipping included?",
    a: "No. Shipping is quoted when you reserve your package, then charged with the balance rather than with the initial deposit.",
  },
  {
    q: "Do I need my own device or table?",
    a: "It depends on the package. Basic runs on the phone, tablet or laptop you already use. Tablet not included. It fits to the treatment table you already use. Pro includes a dedicated 10 inch tablet, pre-configured to run sessions and nothing else, and also fits your existing table. Platinum and Home include both the tablet and a fully fitted out table, so nothing else is needed.",
  },
  {
    q: "Which tables are compatible?",
    a: "Any sturdy timber-base treatment table. The transducers mount to the underside of the tabletop so the vibration travels through the timber. Tables with a metal or heavily padded structural base do not transmit the vibration well. If you are unsure, send us a photo of your table before you order, or choose Platinum and start with a fully fitted table.",
  },
  {
    q: "How long does setup take?",
    a: INSTALL_FAQ_ANSWER,
  },
  {
    q: "How do payments and dispatch work?",
    a: "You reserve your package with a $100 refundable deposit. Shipping is quoted at that point and charged with the balance. You can then pay the balance in full, or choose the payment plan, which has a deposit balance followed by 10 monthly payments and costs $100 more overall. Your system is dispatched once your payment for that step has cleared.",
  },
  {
    q: "What warranty and support are included?",
    a: "Every system carries a 12 month warranty. We help you set up, and support questions about the equipment and the app are answered by us directly.",
  },
  {
    q: "What about the app and music licence?",
    a: "Business packages include the Resonabed business app and a 12 month music licence for the 9 sound engineer designed tracks: Solfeggio tones over a 25 to 120 Hz vibroacoustic base, renewable after that. The Home package includes the personal app and its music licence at no ongoing cost. There are no per-session fees.",
  },
  {
    q: "Are Solfeggio frequencies the same as vibroacoustic therapy?",
    a: "No. Vibroacoustic therapy uses low-frequency sound, usually between about 20 and 120 Hz, that you feel through the body. Solfeggio tones are higher and mostly heard. Resonabed tracks combine both: each Solfeggio tone sits on a vibroacoustic layer between 25 and 120 Hz, centred around 40 Hz, so the session is something you hear and feel.",
  },
  {
    q: "Who should not use a session?",
    a: "The app includes a screening step and safe-use guidance that you complete with each client before their first session. Sessions are not unattended treatment and do not replace your professional judgement. Resonabed is a wellbeing product, not a medical device.",
  },
  {
    q: "Will the tablet go to sleep mid-session?",
    a: "No. The app keeps your session playing uninterrupted while the screen is in use, so a session will not stop part way through.",
  },
];

export function faqByQuestion(questions: string[]) {
  return questions.map((q) => {
    const item = FAQ_ITEMS.find((f) => f.q === q);
    if (!item) throw new Error(`Unknown FAQ question: ${q}`);
    return item;
  });
}

export const WELLBEING_DISCLAIMER =
  "Resonabed is a wellbeing product. It is not a medical device and it is not intended to diagnose, treat, cure or prevent any disease. If you have a health condition, speak with a qualified health professional before use.";
