import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, MoreHorizontal, Trash2 } from "lucide-react";
import { Phone } from "@/components/Phone";
import { fonts, update, useStore, type Note, type Priority } from "@/lib/store";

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
const sizes = [12, 14, 16, 20, 24, 32];
const priorities: Priority[] = ["none", "low", "medium", "high"];

function Editor() {
  const { id } = Route.useParams();
  const [s, ready] = useStore();
  const [open, setOpen] = useState(false);
  const [hint, setHint] = useState("");
  const bodyRef = useRef<HTMLDivElement>(null);
  const note = s.notes.find((n) => n.id === id);
  const set = (patch: Partial<Note>) =>
    update((st) => ({ ...st, notes: st.notes.map((n) => (n.id === id ? { ...n, ...patch } : n)) }));

  const hasNote = !!note;
  useEffect(() => {
    if (hasNote && bodyRef.current && note) bodyRef.current.innerHTML = note.body;
    // load body once when the note appears
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasNote, id]);

  const styleSelection = (css: { fontFamily?: string; fontSize?: string }) => {
    const sel = window.getSelection();
    const el = bodyRef.current;
    if (!sel || sel.rangeCount === 0 || sel.isCollapsed || !el) return setHint("Highlight some text first.");
    const range = sel.getRangeAt(0);
    if (!el.contains(range.commonAncestorContainer)) return setHint("Highlight text in the note first.");
    const span = document.createElement("span");
    Object.assign(span.style, css);
    const frag = range.extractContents();
    // clear the same property on nested spans so the new style wins
    frag.querySelectorAll?.("span").forEach((n) => {
      if (css.fontFamily) n.style.fontFamily = "";
      if (css.fontSize) n.style.fontSize = "";
    });
    span.appendChild(frag);
    range.insertNode(span);
    sel.removeAllRanges();
    const r = document.createRange();
    r.selectNodeContents(span);
    sel.addRange(r);
    setHint("");
    set({ body: el.innerHTML });
  };

  if (!ready) return <Phone><div /></Phone>;
  if (!note) return <Phone><div className="p-8 text-center">Note not found. <Link to="/notes" className="underline">Back</Link></div></Phone>;
  const keep = (e: React.MouseEvent) => e.preventDefault();
  return (
    <Phone>
      <div className={`theme-${s.theme} note-surface flex flex-1 flex-col p-6 sm:rounded-3xl`}>
        <div className="flex items-center justify-between">
          <Link to="/notes" aria-label="Back to notes" className="rounded-full p-2 hover:opacity-70"><ArrowLeft className="size-5" /></Link>
          <h1 className="font-serif text-xl font-bold">Add Task</h1>
          <button aria-label="Settings" onMouseDown={keep} onClick={() => setOpen(!open)} className="rounded-full p-2 hover:opacity-70"><MoreHorizontal className="size-5" /></button>
        </div>
        <input aria-label="Title" value={note.title} onChange={(e) => set({ title: e.target.value })} placeholder="Title" className="mt-6 bg-transparent text-2xl font-bold underline underline-offset-4 outline-hidden placeholder:opacity-50" />
        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
          <label className="flex items-center gap-2">
            <span className="opacity-70">Due</span>
            <input aria-label="Due date" type="date" value={note.due ?? ""} onChange={(e) => set({ due: e.target.value })} className="rounded-md border border-current/20 bg-transparent px-2 py-1" />
          </label>
          {note.due && <button onClick={() => set({ due: "" })} className="text-xs underline opacity-70">Clear</button>}
          <label className="flex items-center gap-2">
            <span className="opacity-70">Importance</span>
            <select aria-label="Importance" value={note.priority ?? "none"} onChange={(e) => set({ priority: e.target.value as Priority })} className="rounded-md border border-current/20 bg-transparent px-2 py-1 capitalize">
              {priorities.map((p) => <option key={p} value={p} className="text-foreground">{p}</option>)}
            </select>
          </label>
        </div>
        <div
          ref={bodyRef}
          role="textbox"
          aria-label="Note"
          aria-multiline="true"
          contentEditable
          suppressContentEditableWarning
          data-placeholder="Start writing…"
          onInput={(e) => set({ body: e.currentTarget.innerHTML })}
          className="mt-4 flex-1 overflow-auto whitespace-pre-wrap text-base outline-hidden empty:before:opacity-50 empty:before:content-[attr(data-placeholder)]"
          style={{ fontFamily: fonts[s.font] }}
        />
        <button onClick={() => { update((st) => ({ ...st, notes: st.notes.filter((n) => n.id !== id) })); history.back(); }} className="flex w-fit items-center gap-2 text-sm opacity-70 hover:opacity-100"><Trash2 className="size-4" /> Delete note</button>
      </div>
      {open && (
        <div role="dialog" aria-label="Settings" className="absolute right-4 top-16 z-10 w-60 rounded-xl border bg-popover p-4 text-sm text-popover-foreground shadow-lg">
          <p className="mb-3 text-xs text-muted-foreground">Highlight text in your note, then pick a font or size.</p>
          <p className="mb-2 font-semibold">Font</p>
          <div className="mb-3 flex gap-1">
            {Object.keys(fonts).map((f) => (
              <button key={f} aria-label={`${f} font`} onMouseDown={keep} onClick={() => styleSelection({ fontFamily: fonts[f] ?? "" })} style={{ fontFamily: fonts[f] }} className="flex-1 rounded-md border py-1 hover:bg-accent">Aa</button>
            ))}
          </div>
          <p className="mb-2 font-semibold">Font size</p>
          <div className="mb-3 grid grid-cols-3 gap-1">
            {sizes.map((z) => (
              <button key={z} onMouseDown={keep} onClick={() => styleSelection({ fontSize: `${z}px` })} className="rounded-md border py-1 hover:bg-accent">{z}px</button>
            ))}
          </div>
          {hint && <p className="mb-3 text-xs text-destructive">{hint}</p>}
          <p className="mb-2 font-semibold">Themes</p>
          <div className="flex gap-2">
            {themes.map((t) => (
              <button key={t} aria-label={`${t} theme`} onMouseDown={keep} onClick={() => update((st) => ({ ...st, theme: t }))} className={`theme-${t} note-surface size-9 rounded-full border-2 ${s.theme === t ? "border-primary" : "border-transparent"}`} />
            ))}
          </div>
        </div>
      )}
    </Phone>
  );
}
