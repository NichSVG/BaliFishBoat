import Link from "next/link";
import { Fish } from "lucide-react";

export default function TripCta({
  title = "Fish these waters yourself",
  subtitle = "We run private charters out of Serangan every day — all-inclusive, hotel pickup, you keep the catch.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <div className="mt-12 rounded-2xl bg-primary-950 text-white p-8 text-center">
      <Fish className="h-8 w-8 text-gold-400 mx-auto mb-3" />
      <h2 className="font-display text-2xl mb-2">{title}</h2>
      <p className="text-slate-300 mb-6 max-w-md mx-auto">{subtitle}</p>
      <div className="flex flex-col sm:flex-row justify-center gap-3">
        <Link
          href="/trips"
          className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3 text-sm font-semibold text-primary-950 hover:bg-sand-100 transition-colors"
        >
          View Trip Packages
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center rounded-full border-2 border-white/30 px-7 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
        >
          Make an Inquiry
        </Link>
      </div>
    </div>
  );
}
