import type { Metadata } from "next";
import { FriendshipQuiz } from "@/components/FriendshipQuiz";
import { MuseumShell } from "@/components/MuseumShell";

export const metadata: Metadata = {
  title: "Bestie Certification — The Unofficial Museum of Our Friendship",
};

export default function QuizPage() {
  return (
    <MuseumShell currentHref="/quiz">
      <FriendshipQuiz />
    </MuseumShell>
  );
}
