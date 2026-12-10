import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, CircleUser, Plus, Store } from "lucide-react";
import { Phone } from "@/components/Phone";
import { update, useStore } from "@/lib/store";

export const Route = createFileRoute("/hub")({
  head: () => ({
    meta: [
      { title: "Community Hub — Notes Simple" },
      { name: "description", content: "Chat with the Notes Simple community." },
      { property: "og:title", content: "Community Hub — Notes Simple" },
      { property: "og:description", content: "Chat with the Notes Simple community." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Hub,
});

function Hub() {
  const [s, ready] = useStore();
  const navigate = useNavigate();
  const [text, setText] = useState("");
  useEffect(() => { if (ready && !s.purchased) navigate({ to: "/purchase" }); }, [ready, s.purchased, navigate]);
  const send = () => {
    if (!text.trim()) return;
    update((st) => ({ ...st, comments: [...st.comments, { who: "You", text: text.trim() }] }));
    setText("");
  };
  return (
    <Phone>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between">
          <Link to="/notes" aria-label="Back to notes" className="rounded-full p-2 hover:bg-secondary"><ArrowLeft className="size-5" /></Link>
          <h1 className="font-serif text-2xl font-bold">Community Hub</h1>
          <Link to="/shop" aria-label="Community Shop" className="rounded-full p-2 hover:bg-secondary"><Store className="size-5" /></Link>
        </div>
        <ul className="mt-6 flex-1 space-y-3 overflow-auto">
          {s.comments.map((c, i) => (
            <li key={i} className="flex items-start gap-3">
              <CircleUser className="size-7 shrink-0" />
              <div className="min-w-0 rounded-2xl bg-card px-3 py-2 shadow-xs"><p className="text-xs font-semibold">{c.who}</p><p className="text-sm">{c.text}</p></div>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex gap-2">
          <input aria-label="Comment" value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="Write a comment…" className="min-w-0 flex-1 rounded-full bg-secondary px-4 py-2 text-sm outline-hidden" />
          <button onClick={send} className="flex items-center gap-1 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"><Plus className="size-4" /> Comment</button>
        </div>
      </div>
    </Phone>
  );
}
