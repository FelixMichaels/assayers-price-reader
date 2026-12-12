import { SiteHeader } from "@/components/site-header";
import { requireReader } from "@/lib/guard";

export const dynamic = "force-dynamic";

export default async function ReaderLayout({ children }: { children: React.ReactNode }) {
  await requireReader();
  return (
    <>
      <SiteHeader />
      <main id="main">{children}</main>
    </>
  );
}
