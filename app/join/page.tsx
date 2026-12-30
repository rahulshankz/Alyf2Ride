import type { Metadata } from "next";
import Hero from "@/components/Hero";
import WhatsAppButton from "@/components/WhatsAppButton";
import etiquette from "@/data/etiquette.json";
import site from "@/data/site.json";

export const metadata: Metadata = {
  title: "Join Us",
  description: `How to join ${site.name} and what we expect from every rider.`,
};

const STEPS = [
  {
    step: "01",
    title: "DM Us on WhatsApp or Instagram",
    detail:
      "Reach us through the WhatsApp number or Instagram account in the Contact section. We'll answer all ride-related questions and share further details there.",
  },
  {
    step: "02",
    title: "Register for the Ride and Follow the WhatsApp Channel",
    detail:
      "Read our riding etiquette — this is how we ride together, safely and respectfully. It is mandatory for every participant.",
  },
  {
    step: "03",
    title: "Arrive for the Ride",
    detail:
      "Watch the WhatsApp channel for ride updates, and meet everyone at the meet point on time and geared up for the ride.",
  },
];

export default function JoinPage() {
  return (
    <>
      <Hero
        eyebrow="Join Us"
        title="Become a Part of the Community"
        subtitle="Here's how to join a ride and what we expect from every rider on the road."
        imageSrc="/images/hero/join-hero.jpg"
        imageAlt="Group of riders gathered before a ride start"
        height="full"
        textPosition="top"
        mobileTextPosition="overlay"
        mobileTextEdge="bottom"
        childrenPosition="bottom"
      >
        <WhatsAppButton href={site.whatsapp.communityLink} />
      </Hero>

      <section className="section">
        <p className="eyebrow">How It Works</p>
        <h2 className="mt-3 text-4xl text-cream sm:text-5xl">
          Three Steps In
        </h2>

        <div className="mt-12 grid gap-8 sm:grid-cols-3">
          {STEPS.map((item) => (
            <div key={item.step}>
              <p className="font-heading text-5xl text-rust/60">
                {item.step}
              </p>
              <h3 className="mt-3 text-xl text-cream">{item.title}</h3>
              <p className="mt-3 text-cream-dim">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section border-t border-cream/10">
        <p className="eyebrow">Ground Rules</p>
        <h2 className="mt-3 text-4xl text-cream sm:text-5xl">
          Riding Etiquette
        </h2>
        <p className="mt-4 max-w-2xl text-cream-dim">
          At {site.name}, every ride is about exploring new roads, sharing
          experiences, and creating memories together. To keep our rides
          safe, enjoyable, and memorable for everyone, we follow a few
          simple principles.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {etiquette.map((rule) => (
            <div key={rule.title} className="card p-6">
              <h3 className="text-lg text-rust">{rule.title}</h3>
              <p className="mt-3 text-sm text-cream-dim">{rule.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section border-t border-cream/10 text-center">
        <h2 className="mx-auto max-w-xl text-4xl text-cream sm:text-5xl">
          Ready to ride?
        </h2>
        <div className="mt-8 flex justify-center">
          <WhatsAppButton href={site.whatsapp.communityLink} />
        </div>
      </section>
    </>
  );
}
