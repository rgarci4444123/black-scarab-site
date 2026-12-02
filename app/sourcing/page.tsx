import type { Metadata } from "next";
import DirectoryPage, { directoryDescription } from "../precision-manufacturing/directory-page";

export const metadata: Metadata = {
  title: "Sourcing",
  description: directoryDescription,
  alternates: { canonical: "/precision-manufacturing" },
};

export default function SourcingPage() {
  return <DirectoryPage sectionLabel="Sourcing" />;
}
