import type { Metadata } from "next";
import { FriendshipMuseum } from "@/components/FriendshipMuseum";
import { MuseumShell } from "@/components/MuseumShell";

export const metadata: Metadata = {
  title: "Memory Wing — The Unofficial Museum of Our Friendship",
};

export default function MuseumPage() {
  return (
    <MuseumShell currentHref="/museum">
      <FriendshipMuseum />
    </MuseumShell>
  );
}
