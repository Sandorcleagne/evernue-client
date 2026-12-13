import { SITE } from "@/lib/site";
import { formatINR } from "@/lib/format";

export function AnnouncementBar() {
  return (
    <div className="border-b-[3px] border-gold bg-night px-4 py-2.5 text-center text-[13px] text-sand">
      Free shipping on physical orders above {formatINR(SITE.freeShippingMin)}. E-books are delivered instantly.
    </div>
  );
}
