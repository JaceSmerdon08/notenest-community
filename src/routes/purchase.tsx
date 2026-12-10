import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Phone } from "@/components/Phone";
import { update } from "@/lib/store";

export const Route = createFileRoute("/purchase")({
  head: () => ({
    meta: [
      { title: "Join the Community Hub — Notes Simple" },
      { name: "description", content: "Unlock the Community Hub and Shop for $1.99." },
      { property: "og:title", content: "Join the Community Hub — Notes Simple" },
      { property: "og:description", content: "Unlock the Community Hub and Shop for $1.99." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Purchase,
});

function Purchase() {
  const navigate = useNavigate();
  return (
    <Phone>
      <div className="flex flex-1 flex-col p-8 text-center">
        <p className="mt-10 text-sm font-semibold uppercase tracking-widest text-muted-foreground">Community Hub</p>
        <h1 className="mt-3 font-serif text-4xl font-bold">Notes are better <span className="bg-highlight px-1">together</span></h1>
        <p className="mt-6 leading-relaxed text-muted-foreground">Come and join the group of people experiencing the wonders of Notes Simple's Community Hub. Talk to friends, share notes, and download custom fonts and themes made by the community to make your note jotting more exciting.</p>
        <p className="mt-4 font-medium">This subscription gives access to the community hub chat room for planning and organizing, and the community store with themes designed and published by the community.</p>
        <p className="mt-8 font-serif text-5xl font-bold">$1.99</p>
        <div className="mt-auto flex gap-4 pt-8">
          <Link to="/notes" className="flex-1 rounded-full bg-secondary py-3 font-medium">Home</Link>
          <button onClick={() => { update((s) => ({ ...s, purchased: true })); navigate({ to: "/hub" }); }} className="flex-1 rounded-full bg-primary py-3 font-semibold text-primary-foreground">Purchase</button>
        </div>
      </div>
    </Phone>
  );
}
