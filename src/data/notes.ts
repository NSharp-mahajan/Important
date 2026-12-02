export interface ReminderNote {
  id: number;
  text: string;
  tag: string;
  tint: "yellow" | "peach" | "lavender" | "sage" | "ivory";
}

/**
 * EDITABLE REMINDER NOTES (15 notes for Section 4: The Jar)
 */
export const REMINDER_NOTES: ReminderNote[] = [
  {
    id: 1,
    text: "Oye, smile kar. Itna serious rehna allowed nahi hai.",
    tag: "Smile Rule #1",
    tint: "yellow",
  },
  {
    id: 2,
    text: "Reminder: Tu ek kaafi achhi dost hai.",
    tag: "Fact Check",
    tint: "sage",
  },
  {
    id: 3,
    text: "Humari bakwaas ka level genuinely unmatched hai.",
    tag: "Official Record",
    tint: "peach",
  },
  {
    id: 4,
    text: "Padhai bhi karni hai madam, sirf drama nahi.",
    tag: "Study Dept.",
    tint: "lavender",
  },
  {
    id: 5,
    text: "Some of our funniest memories were completely unplanned.",
    tag: "Plot Twist",
    tint: "ivory",
  },
  {
    id: 6,
    text: "Tu tension mat le, one thing at a time.",
    tag: "Calm Down Yaar",
    tint: "sage",
  },
  {
    id: 7,
    text: "Officially certified overthinker.",
    tag: "Certificate",
    tint: "yellow",
  },
  {
    id: 8,
    text: "Thanks for being my unofficial problem-solving department.",
    tag: "Appreciation",
    tint: "peach",
  },
  {
    id: 9,
    text: "Aaj ka reminder: take care of yourself.",
    tag: "Daily Check-in",
    tint: "ivory",
  },
  {
    id: 10,
    text: "Hum dono ki stupidity deserves a separate award.",
    tag: "Trophy Pending",
    tint: "lavender",
  },
  {
    id: 11,
    text: "One bad day doesn't erase so many good memories.",
    tag: "Important Note",
    tint: "sage",
  },
  {
    id: 12,
    text: "Bestie duties include tolerating my nonsense.",
    tag: "Terms & Conditions",
    tint: "yellow",
  },
  {
    id: 13,
    text: "Keep smiling, pagal.",
    tag: "Zero Excuses",
    tint: "peach",
  },
  {
    id: 14,
    text: "You deserve good days too.",
    tag: "Always",
    tint: "ivory",
  },
  {
    id: 15,
    text: "Our friendship has survived some genuinely ridiculous situations.",
    tag: "Museum Archive",
    tint: "lavender",
  },
];
