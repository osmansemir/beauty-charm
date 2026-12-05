export type Faq = { question: string; answer: string };

export const bookingSteps = [
  { title: "Message on WhatsApp", text: "Tell me the date, the occasion and where you'll be getting ready." },
  { title: "Confirm date & deposit", text: "I'll confirm availability and the details, and your date is secured with a deposit." },
  { title: "Glow on the day", text: "Relax while I create your look, with time for photos before you leave." },
];

// TODO(Meryem): answers marked TODO need your confirmation.
export const faqs: Faq[] = [
  {
    question: "Do you travel to my home, hotel or venue?",
    // TODO(Meryem): confirm travel fee and areas.
    answer:
      "Yes. I work across Dubai and the rest of the UAE. A travel fee may apply outside Dubai; I'll confirm it when you book.",
  },
  {
    question: "Do I need a trial before my wedding?",
    answer:
      "A trial is strongly recommended for brides. It lets us try the look, adjust it to your dress and hair, and makes the wedding morning calm and quick.",
  },
  {
    question: "How should I prepare my skin?",
    answer:
      "Arrive with clean, moisturised skin and no makeup. Avoid new facials, peels or waxing in the few days before your appointment.",
  },
  {
    question: "What should I bring?",
    answer:
      "Inspiration photos if you have them, and your lipstick if you'd like to touch up later. For events, a photo of your outfit helps me plan the look.",
  },
  {
    question: "What is your deposit and cancellation policy?",
    // TODO(Meryem): confirm deposit amount and cancellation terms.
    answer:
      "A deposit secures your date. Please message me as early as possible if your plans change, so we can find a new date together.",
  },
];
