import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, CircleUser } from "lucide-react";
import { Phone } from "@/components/Phone";
import { fonts, update, useStore } from "@/lib/store";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Community Shop — Notes Simple" },
      { name: "description", content: "Fonts, themes and avatars made by the community." },
      { property: "og:title", content: "Community Shop — Notes Simple" },
      { property: "og:description", content: "Fonts, themes and avatars made by the community." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Shop,
});

function Shop() {
  const [s] = useStore();
  return (
    <Phone>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2 border-b pb-4">
          <Link to="/hub" aria-label="Back to hub" className="rounded-full p-2 hover:bg-secondary"><ArrowLeft className="size-5" /></Link>
          <h1 className="font-serif text-2xl font-bold">Community Shop</h1>
        </div>
        <h2 className="mt-5 font-semibold">Font Styles</h2>
        <div className="mt-2 grid grid-cols-3 gap-3">
          {Object.keys(fonts).map((f) => (
            <button key={f} onClick={() => update((st) => ({ ...st, font: f }))} style={{ fontFamily: fonts[f] }} className={`rounded-xl border py-4 text-3xl ${s.font === f ? "border-primary bg-accent" : ""}`}>Aa</button>
          ))}
        </div>
        <h2 className="mt-5 font-semibold">Themes</h2>
        <div className="mt-2 grid grid-cols-4 gap-3">
          {["paper", "mint", "sun", "dusk"].map((t) => (
            <button key={t} onClick={() => update((st) => ({ ...st, theme: t }))} className={`theme-${t} note-surface h-20 rounded-xl border-2 text-xs capitalize ${s.theme === t ? "border-primary" : "border-transparent"}`}>{t}</button>
          ))}
        </div>
        <h2 className="mt-5 font-semibold">Avatars</h2>
        <div className="mt-2 grid grid-cols-3 gap-4 justify-items-center">
          {Array.from({ length: 6 }, (_, i) => <CircleUser key={i} className="size-14" strokeWidth={1.5} />)}
        </div>
      </div>
    </Phone>
  );
}
