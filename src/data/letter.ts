export interface ApologyLetterConfig {
  heading: string;
  subheading: string;
  dateLabel: string;
  paragraphs: string[];
  signOff: string;
  psNote: string;
  highlightedLines: string[];
}

/**
 * EDITABLE APOLOGY LETTER (Section 6: A Small Sorry, From Your Best Friend)
 * Edit any paragraph, sign-off, or highlighted note here.
 */
export const APOLOGY_LETTER: ApologyLetterConfig = {
  heading: "Okay, ab thodi serious baat.",
  subheading: "No drama, no pressure — just an honest note from your best friend.",
  dateLabel: "From: Natansh Mahajan",
  paragraphs: [
    "Oye Triptuuuu,",
    "I know things have been a little weird lately.",
    "Kal jo bhi hua, I know it wasn't the nicest moment for either of us.",
    "I just wanted to say sorry for my part in it.",
    "Kabhi kabhi hum dono apni baat samjhane mein itne busy ho jaate hain ki saamne wale ki feelings samajhna bhool jaate hain.",
    "I don't want our unnecessary arguments or misunderstandings to overshadow all the good things we've shared.",
    "We've laughed together, cried together, studied together, eaten together, shared tensions and somehow solved each other's problems too.",
    "And honestly, that's what makes this friendship important to me.",
    "I'm not expecting everything to become normal just because I made a website.",
    "Take your time. I just wanted to make something that reminds you that your best friend genuinely values this dosti.",
    "Aur haan, zyada attitude mat dikhana. Tolerate karna abhi bhi padega mujhe.",
  ],
  signOff: "Natansh Mahajan",
  psNote:
    "P.S. Zero pressure to reply right now or act normal immediately. Just take care of yourself, pagal.",
  highlightedLines: [
    "Ek hor gal - Eh sab mai likhya not AI",
    "And aj dilshan dsda pya hi subah ki Mai nind vich bolda pya hi ki koi na tension na le sab sahi hojega oda da oda hi sab same",
    "Na soch",
  ],
};
