import Link from "next/link";
import { modelHardwareStandardDeepDive } from "@/lib/model-hardware-standard";

export default function ModelHardwareStandardRelatedLink() {
  return (
    <aside className="mt-10 rounded-[18px] border border-[#dce3d7] bg-[#f3f5ef] px-5 py-4">
      <Link href={"/insights/" + modelHardwareStandardDeepDive.slug} className="font-semibold text-[#3f5137] underline decoration-[#a2af9b] underline-offset-4 hover:text-[#192d1e]">
        Model Hardware Standard deep dive
      </Link>
    </aside>
  );
}
