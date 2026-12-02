export interface FriendshipChapter {
  id: string;
  chapterNumber: string;
  department: string;
  line: string;
  detail: string;
  stamp: string;
  accent: "yellow" | "peach" | "lavender" | "sage" | "ivory" | "blush";
  /**
   * Optional associated media path (relative to `public/`), e.g. `/media/images/memory-01.jpg`
   * Leave undefined if you don't want a media thumbnail on this chapter card.
   */
  mediaSrc?: string;
  mediaType?: "image" | "video";
  mediaCaption?: string;
}

/**
 * EDITABLE SIX CHAPTERS (Section 3: Our Friendship in Six Chapters)
 */
export const FRIENDSHIP_CHAPTERS: FriendshipChapter[] = [
  {
    id: "laughter",
    chapterNumber: "CHAPTER 01",
    department: "LAUGHTER DEPARTMENT",
    line: "Humari hasi ka reason kabhi kabhi humein bhi nahi pata hota.",
    detail:
      "Zero logic, maximum volume. Ek random look kaafi hota hai poori seriousness kharab karne ke liye.",
    stamp: "UNCONTROLLED",
    accent: "yellow",
  },
  {
    id: "study",
    chapterNumber: "CHAPTER 02",
    department: "STUDY PARTNERS",
    line: "Study karne baithte hain, phir 20 minute mein discussion kisi aur hi topic pe pahunch jaata hai.",
    detail:
      "Notes khule rehte hain, syllabus wahin rehta hai, aur hum duniya bhar ki random baatein solve kar rahe hote hain.",
    stamp: "ZERO FOCUS",
    accent: "lavender",
  },
  {
    id: "food",
    chapterNumber: "CHAPTER 03",
    department: "FOOD COMMITTEE",
    line: "Important decisions? Pehle khaana. Baaki baad mein.",
    detail:
      "Mood kharab ho ya celebration ho, har emergency meeting ka pehla agenda hamesha khane se shuru hota hai.",
    stamp: "PRIORITY #1",
    accent: "peach",
  },
  {
    id: "tension",
    chapterNumber: "CHAPTER 04",
    department: "TENSION MANAGEMENT",
    line: "Problems aati hain, dono overthink karte hain, phir solution bhi nikaal lete hain.",
    detail:
      "Chahe chhoti si baat ho ya genuine stress, humara panic-then-fix-it system hamesha kaam kar hi jaata hai.",
    stamp: "SOLVED-ISH",
    accent: "sage",
  },
  {
    id: "support",
    chapterNumber: "CHAPTER 05",
    department: "EMOTIONAL SUPPORT DEPARTMENT",
    line: "Happy days ho ya difficult ones, we've been there for each other.",
    detail:
      "Rona ho, rant karna ho, ya bas chup-chaap sunna ho — bina judge kiye ek dusre ke saath khade rehna.",
    stamp: "ALWAYS ON",
    accent: "ivory",
  },
  {
    id: "drama",
    chapterNumber: "CHAPTER 06",
    department: "UNLIMITED DRAMA",
    line: "Small issue ko full-length movie banana is our speciality.",
    detail:
      "Stupid arguments, dramatic pauses, aur phir wahi purani bakchodi — humari dosti ka permanent feature.",
    stamp: "3-HR RUNTIME",
    accent: "blush",
  },
];
