import type { Metadata } from "next";
import { FriendshipChapters } from "@/components/FriendshipChapters";
import { MuseumShell } from "@/components/MuseumShell";

export const metadata: Metadata = {
  title: "Complete Syllabus — The Unofficial Museum of Our Friendship",
};

export default function ChaptersPage() {
  return (
    <MuseumShell currentHref="/chapters">
      <FriendshipChapters />
    </MuseumShell>
  );
}
