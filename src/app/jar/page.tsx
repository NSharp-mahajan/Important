import type { Metadata } from "next";
import { MuseumShell } from "@/components/MuseumShell";
import { NotesJar } from "@/components/NotesJar";

export const metadata: Metadata = {
  title: "Reminder Jar — The Unofficial Museum of Our Friendship",
};

export default function JarPage() {
  return (
    <MuseumShell currentHref="/jar">
      <NotesJar />
    </MuseumShell>
  );
}
