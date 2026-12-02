import type { Metadata } from "next";
import { ApologyNote } from "@/components/ApologyNote";
import { MuseumShell } from "@/components/MuseumShell";

export const metadata: Metadata = {
  title: "Serious Baat — The Unofficial Museum of Our Friendship",
};

export default function SorryPage() {
  return (
    <MuseumShell currentHref="/sorry">
      <ApologyNote />
    </MuseumShell>
  );
}
