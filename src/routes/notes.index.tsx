import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Filter, Plus, Search, Users } from "lucide-react";
import { Phone } from "@/components/Phone";
import { update, useStore } from "@/lib/store";

export const Route = createFileRoute("/notes/")({
  head: () => ({
    meta: [
      { title: "Your Notes — Notes Simple" },
      { name: "description", content: "All your notes and tasks in one place." },
      { property: "og:title", content: "Your Notes — Notes Simple" },
      { property: "og:description", content: "All your notes and tasks in one place." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Home,
});

function Home() {
  const [s, ready] = useStore();
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [newest, setNewest] = useState(true);
  useEffect(() => { if (ready && !s.agreed) navigate({ to: "/" }); }, [ready, s.agreed, navigate]);
  const list = s.notes
    .filter((n) => (n.title + n.body).toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => (newest ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)));
  const add = () => {
    const id = crypto.randomUUID();
    update((st) => ({ ...st, notes: [...st.notes, { id, title: "", body: "", date: new Date().toISOString() }] }));
    navigate({ to: "/notes/$id", params: { id } });
  };
  return (
    <Phone>
      <div className="flex flex-1 flex-col p-6">
        <h1 className="text-center font-serif text-3xl font-bold">Your Notes</h1>
        <div className="mt-6 flex items-center gap-2">
          <div className="flex flex-1 items-center gap-2 rounded-full bg-secondary px-4 py-2">
            <Search className="size-4 shrink-0 text-muted-foreground" />
            <input aria-label="Search tasks" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search tasks" className="w-full bg-transparent text-sm outline-hidden" />
          </div>
          <button aria-label={newest ? "Sort oldest first" : "Sort newest first"} onClick={() => setNewest(!newest)} className="rounded-full p-2 hover:bg-secondary"><Filter className="size-5" /></button>
        </div>
        <button onClick={add} className="mt-5 flex w-fit items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"><Plus className="size-4" /> New note</button>
        <ul className="mt-5 flex-1 space-y-2">
          {ready && list.length === 0 && <li className="py-10 text-center text-sm text-muted-foreground">No notes yet. Tap “New note” to start.</li>}
          {list.map((n) => (
            <li key={n.id}>
              <Link to="/notes/$id" params={{ id: n.id }} className="flex items-center gap-3 rounded-xl border bg-card p-3 hover:bg-accent">
                <span className={`size-2 shrink-0 rounded-sm ${n.priority === "high" ? "bg-destructive" : "bg-primary"}`} />
                <span className="shrink-0 text-xs text-muted-foreground">{new Date(n.date).toLocaleDateString()}</span>
                <span className="min-w-0 flex-1 truncate font-medium">{n.title || "Untitled"}</span>
                {n.due && <span className="shrink-0 text-xs text-muted-foreground">Due {new Date(n.due + "T00:00").toLocaleDateString()}</span>}
                {n.priority && n.priority !== "none" && <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold capitalize ${prClass[n.priority]}`}>{n.priority}</span>}
              </Link>
            </li>
          ))}
        </ul>
        <Link to={s.purchased ? "/hub" : "/purchase"} className="mt-4 flex w-fit items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-medium"><Users className="size-4" /> Community Hub</Link>
      </div>
    </Phone>
  );
}

const prClass: Record<string, string> = { low: "bg-secondary", medium: "bg-highlight", high: "bg-destructive text-destructive-foreground" };
