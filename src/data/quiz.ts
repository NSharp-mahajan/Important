export interface QuizOption {
  id: string;
  label: string;
  reaction: string;
  points: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  subtitle: string;
  options: QuizOption[];
}

export interface QuizResultTier {
  minScore: number;
  badge: string;
  title: string;
  subtitle: string;
  verdict: string;
}

/**
 * EDITABLE QUIZ DATA (Section 5: The Best Friend Certification Test)
 * Edit questions, options, reactions, and results freely.
 */
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    question: "Who is more dramatic?",
    subtitle: "Be honest, museum CCTV is watching.",
    options: [
      {
        id: "q1-a",
        label: "Definitely Triptuuuu (Oscar-level)",
        reaction: "Self-awareness unlocked. Respect.",
        points: 2,
      },
      {
        id: "q1-b",
        label: "Tu khud (don't even try to deny)",
        reaction: "Oye, jhooth bolna paap hai, par fair enough.",
        points: 2,
      },
      {
        id: "q1-c",
        label: "50-50, dono ek hi thaali ke chatte-batte hain",
        reaction: "100% accurate. Full marks for honesty.",
        points: 3,
      },
    ],
  },
  {
    id: "q2",
    question: "Who is more likely to disturb the other during studying?",
    subtitle: "Think about every 'sirf 5 minute break' ever.",
    options: [
      {
        id: "q2-a",
        label: "Tu — random reels & bakwaas bhej ke",
        reaction: "Okay guilty, par tu bhi toh reply karti hai!",
        points: 2,
      },
      {
        id: "q2-b",
        label: "Triptuuuu — 'sun na ek baat bataani hai'",
        reaction: "Aur woh ek baat 45 minute ki hoti hai.",
        points: 2,
      },
      {
        id: "q2-c",
        label: "Dono milke padhai ko side quest bana dete hain",
        reaction: "Study Partners Dept. officially approves this answer.",
        points: 3,
      },
    ],
  },
  {
    id: "q3",
    question: "Who overthinks more?",
    subtitle: "Turning a 2-word text into a 12-episode thriller.",
    options: [
      {
        id: "q3-a",
        label: "Triptuuuu (CEO of Overthinking Pvt. Ltd.)",
        reaction: "Deep breaths madam, sab itna complicated nahi hota.",
        points: 2,
      },
      {
        id: "q3-b",
        label: "Tera best friend (silent overthinker)",
        reaction: "Haan haan, main bhi kam nahi hoon.",
        points: 2,
      },
      {
        id: "q3-c",
        label: "Dono, phir ek dusre ko lecture dete hain",
        reaction: "Classic Tension Management Dept. behaviour.",
        points: 3,
      },
    ],
  },
  {
    id: "q4",
    question: "Who is more likely to forget something important?",
    subtitle: "Deadlines, plans, ya apna hi point argument ke beech mein.",
    options: [
      {
        id: "q4-a",
        label: "Triptuuuu (memory like a goldfish sometimes)",
        reaction: "Isiliye toh reminder jar banaya hai tere liye.",
        points: 2,
      },
      {
        id: "q4-b",
        label: "Tu — literally har doosre din",
        reaction: "Wait... kya bol rahi thi tu? Bhool gaya.",
        points: 2,
      },
      {
        id: "q4-c",
        label: "Khaana nahi bhoolte, baaki sab optional hai",
        reaction: "Priorities bilkul crystal clear hain.",
        points: 3,
      },
    ],
  },
  {
    id: "q5",
    question: "Who is the bigger idiot?",
    subtitle: "Final boss question. Choose wisely.",
    options: [
      {
        id: "q5-a",
        label: "Tera best friend, bina kisi doubt ke",
        reaction: "Accepted without appeal. Bestie privilege.",
        points: 2,
      },
      {
        id: "q5-b",
        label: "Triptuuuu (occasionally, mostly)",
        reaction: "Bold confession! Screenshot le raha hoon.",
        points: 2,
      },
      {
        id: "q5-c",
        label: "Equally pagal — tabhi toh dosti tiki hui hai",
        reaction: "Sahi pakde hain! Certified fact.",
        points: 3,
      },
    ],
  },
];

export const QUIZ_RESULT_HEADLINE =
  "Congratulations! You have officially passed the examination of being an equally pagal best friend.";

export const QUIZ_RESULTS: QuizResultTier[] = [
  {
    minScore: 13,
    badge: "GOLD-PLATED BAKWAAS LICENSE",
    title: "Grade A+ Certified Partner-in-Crime",
    subtitle: QUIZ_RESULT_HEADLINE,
    verdict:
      "You know our dynamic way too well. No refunds, no returns — stuck with this friendship permanently.",
  },
  {
    minScore: 0,
    badge: "OFFICIAL BESTIE CLEARANCE",
    title: "Honours Degree in Unnecessary Drama",
    subtitle: QUIZ_RESULT_HEADLINE,
    verdict:
      "Thoda bias dikhaya answers mein, par chalega. Final result: 100% genuine dosti, 0% common sense.",
  },
];
