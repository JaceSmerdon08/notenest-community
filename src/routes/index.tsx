import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Phone } from "@/components/Phone";
import { update } from "@/lib/store";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Welcome — Notes Simple" },
      { name: "description", content: "Welcome to Notes Simple. Read and accept the user agreement to start." },
      { property: "og:title", content: "Welcome — Notes Simple" },
      { property: "og:description", content: "A calm, simple notes app." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Welcome,
});

function Welcome() {
  const navigate = useNavigate();
  const [declined, setDeclined] = useState(false);
  return (
    <Phone>
      <div className="flex flex-1 flex-col p-8">
        <h1 className="mt-10 font-serif text-5xl font-bold">Notes<br /><span className="bg-highlight px-1">Simple</span></h1>
        <p className="mt-4 text-muted-foreground">Jot it down. Keep it simple.</p>
        <div className="mt-8 flex-1 overflow-auto rounded-xl border bg-card p-4 text-sm leading-relaxed text-muted-foreground">
          <h2 className="mb-2 font-semibold text-foreground">User Agreement</h2>
          <p>By using Notes Simple you agree to use the app respectfully. Your notes are stored on this device. In the Community Hub, be kind: no harassment, spam or harmful content. Community fonts, themes and avatars are shared by other users. We may update these terms from time to time.</p>
        </div>
        {declined && <p className="mt-4 text-center text-sm text-destructive">You need to agree to use Notes Simple.</p>}
        <div className="mt-6 flex justify-between gap-4">
          <button onClick={() => setDeclined(true)} className="flex-1 rounded-full bg-secondary py-3 font-medium">Disagree</button>
          <button onClick={() => { update((s) => ({ ...s, agreed: true })); navigate({ to: "/notes" }); }} className="flex-1 rounded-full bg-primary py-3 font-semibold text-primary-foreground">Agree</button>
        </div>
      </div>
    </Phone>
  );
}
