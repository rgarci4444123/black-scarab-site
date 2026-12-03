import type { Metadata } from "next";
import DirectoryPage, { directoryDescription, directoryTitle } from "./directory-page";

export const metadata: Metadata = {
  title: directoryTitle,
  description: directoryDescription,
  alternates: { canonical: "/precision-manufacturing" },
};

export default function PrecisionManufacturingPage() {
  return <DirectoryPage />;
}
