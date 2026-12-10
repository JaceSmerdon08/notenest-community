import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, MoreHorizontal, Trash2 } from "lucide-react";
import { Phone } from "@/components/Phone";
import { fonts, update, useStore } from "@/lib/store";

export const Route = createFileRoute("/notes/$id")({
  head: () => ({
    meta: [
      { title: "Note — Notes Simple" },
      { name: "description", content: "Write and style your note." },
      { property: "og:title", content: "Note — Notes Simple" },
      { property: "og:description", content: "Write and style your note." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Editor,
});

const themes = ["paper", "mint", "sun", "dusk"];

function Editor() {
  const { id } = Route.useParams();
  const [s, ready] = useStore();
  const [open, setOpen] = useState(false);
  const note = s.notes.find((n) => n.id === id);
  const set = (patch: { title?: string; body?: string }) =>
    update((st) => ({ ...st, notes: st.notes.map((n) => (n.id === id ? { ...n, ...patch } : n)) }));
  if (!ready) return <Phone><div /></Phone>;
  if (!note) return <Phone><div className="p-8 text-center">Note not found. <Link to="/notes" className="underline">Back</Link></div></Phone>;
  return (
    <Phone>
      <div className={`theme-${s.theme} note-surface flex flex-1 flex-col p-6 sm:rounded-3xl`} style={{ fontFamily: fonts[s.font], fontSize: s.fontSize }}>
        <div className="flex items-center justify-between">
          <Link to="/notes" aria-label="Back to notes" className="rounded-full p-2 hover:opacity-70"><ArrowLeft className="size-5" /></Link>
          <h1 className="font-serif text-xl font-bold">Add Task</h1>
          <button aria-label="Settings" onClick={() => setOpen(!open)} className="rounded-full p-2 hover:opacity-70"><MoreHorizontal className="size-5" /></button>
        </div>
        <input aria-label="Title" value={note.title} onChange={(e) => set({ title: e.target.value })} placeholder="Title" className="mt-6 bg-transparent text-[1.6em] font-bold underline underline-offset-4 outline-hidden placeholder:opacity-50" />
        <textarea aria-label="Note" value={note.body} onChange={(e) => set({ body: e.target.value })} placeholder="Start writing…" className="mt-4 flex-1 resize-none bg-transparent outline-hidden placeholder:opacity-50" />
        <button onClick={() => { update((st) => ({ ...st, notes: st.notes.filter((n) => n.id !== id) })); history.back(); }} className="flex w-fit items-center gap-2 text-sm opacity-70 hover:opacity-100"><Trash2 className="size-4" /> Delete note</button>
      </div>
      {open && (
        <div role="dialog" aria-label="Settings" className="absolute right-4 top-16 z-10 w-56 rounded-xl border bg-popover p-4 text-sm text-popover-foreground shadow-lg" style={{ fontFamily: "var(--font-sans)", fontSize: 14 }}>
          <p className="mb-2 font-semibold">Font</p>
          <div className="mb-3 flex gap-1">
            {Object.keys(fonts).map((f) => (
              <button key={f} onClick={() => update((st) => ({ ...st, font: f }))} style={{ fontFamily: fonts[f] }} className={`flex-1 rounded-md border py-1 ${s.font === f ? "bg-primary text-primary-foreground" : ""}`}>Aa</button>
            ))}
          </div>
          <p className="mb-2 font-semibold">Font size: {s.fontSize}px</p>
          <input aria-label="Font size" type="range" min={12} max={26} value={s.fontSize} onChange={(e) => update((st) => ({ ...st, fontSize: Number(e.target.value) }))} className="mb-3 w-full" />
          <p className="mb-2 font-semibold">Themes</p>
          <div className="flex gap-2">
            {themes.map((t) => (
              <button key={t} aria-label={`${t} theme`} onClick={() => update((st) => ({ ...st, theme: t }))} className={`theme-${t} note-surface size-9 rounded-full border-2 ${s.theme === t ? "border-primary" : "border-transparent"}`} />
            ))}
          </div>
        </div>
      )}
    </Phone>
  );
}
