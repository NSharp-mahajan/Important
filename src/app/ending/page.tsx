import type { Metadata } from "next";
import { FinalPage } from "@/components/FinalPage";
import { MuseumShell } from "@/components/MuseumShell";

export const metadata: Metadata = {
  title: "Ending — The Unofficial Museum of Our Friendship",
};

export default function EndingPage() {
  return (
    <MuseumShell currentHref="/ending">
      <FinalPage />
    </MuseumShell>
  );
}
