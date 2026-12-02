export type MemoryType = "image" | "video";

export type MemoryCategory =
  | "study"
  | "food"
  | "nonsense";

export interface MemoryItem {
  id: string;
  type: MemoryType;
  /** Path relative to the `public/` folder, e.g. `/media/images/memory-01.jpg` */
  src: string;
  /** Optional thumbnail image for video cards (relative to `public/`) */
  poster?: string;
  /** Optional video duration label, e.g. "0:24" */
  duration?: string;
  /** Short Polaroid / film card caption */
  caption: string;
  /** Optional date or timeline tag (keep blank or replace with real date) */
  date?: string;
  /** Optional short story or context shown in the museum / lightbox */
  description?: string;
  /** Category used for filtering in the Friendship Museum */
  category?: MemoryCategory;
  /** Optional slight tilt angle in degrees for Polaroid cards (e.g. -2.5, 2) */
  tilt?: number;
}

/**
 * EDITABLE MEMORIES LIST
 * ----------------------
 * How to add your real photos & videos:
 * 1. Copy your photos into `public/media/images/` (e.g. `memory-01.jpg`).
 * 2. Copy your videos into `public/media/videos/` (e.g. `memory-video-01.mp4`).
 * 3. Update the `src`, `caption`, `date`, `description`, and `category` fields below.
 * 4. Add more objects to this array anytime — the gallery & filters update automatically!
 */
export const MEMORIES: MemoryItem[] = [
  {
    id: "mem-photo-01",
    type: "image",
    src: "/media/images/memory-01.jpg",
    caption: "First night walk — jab boht zyada maar khaai maine",
    description:
      "The day when Tripti was alone and our first night walk — jab boht zyada maar khaai maine.",
    category: "nonsense",
    tilt: -2.4,
  },
  {
    id: "mem-video-01",
    type: "video",
    src: "/media/videos/memory-video-01.mp4",
    caption: "Tripti's vlog day — study, fight & nonstop laughter",
    description:
      "The day when Tripti made a vlog and we studied, fought, and laughed together.",
    category: "study",
  },
  {
    id: "mem-photo-02",
    type: "image",
    src: "/media/images/memory-02.jpg",
    caption: "Library study partners — 20% padhai, 80% random bakwaas",
    description:
      "Sitting together pretending to study seriously, phir wahi best-friend nonsense shuru.",
    category: "study",
    tilt: 2.1,
  },
  {
    id: "mem-video-02",
    type: "video",
    src: "/media/videos/memory-video-02.mp4",
    caption: "Chef Natansh's special Maggi — Food Committee approved",
    description:
      "Maggi made by Natansh — kyunki important dosti meetings bina khaane ke adhoori hoti hain.",
    category: "food",
  },
  {
    id: "mem-video-03",
    type: "video",
    src: "/media/videos/memory-video-03.mp4",
    caption: "Mela Day — full squad reunion (ex + current members)",
    description:
      "Mela Day with the full group — ex members + already members, pure chaos and nonstop masti.",
    category: "nonsense",
  },
  {
    id: "mem-video-04",
    type: "video",
    src: "/media/videos/memory-video-04.mp4",
    caption: "Pickleball — jdo mnu jor jor c racket maare gye",
    description:
      "Pickleball match turned into full comedy — jdo mnu jor jor c racket maare gye.",
    category: "nonsense",
  },
];

export const MEMORY_FILTERS = [
  { id: "all", label: "All memories" },
  { id: "image", label: "Photos" },
  { id: "video", label: "Videos" },
  { id: "study", label: "Study moments" },
  { id: "food", label: "Food moments" },
  { id: "nonsense", label: "Random nonsense" },
] as const;

export type MemoryFilterId = (typeof MEMORY_FILTERS)[number]["id"];
