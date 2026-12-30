import type { Metadata } from "next";
import Hero from "@/components/Hero";
import TravelCard from "@/components/TravelCard";
import { getPastTrips } from "@/lib/travel";
import site from "@/data/site.json";

export const metadata: Metadata = {
  title: "Journeys Beyond the Road",
  description: `Treks, cruises, road trips and other journeys from ${site.name}.`,
};

export default function TravelPage() {
  const pastTrips = getPastTrips();

  return (
    <>
      <Hero
        eyebrow="Beyond Two Wheels"
        title="Journeys Beyond the Road"
        subtitle="Explore mountain treks, coastal cruises and other adventures beyond motorcycle rides."
        imageSrc="/images/travel/netharavathi-trek/nethravati-8.jpg"
        imageAlt="River crossing through the Netharavathi forest trail"
        height="tall"
        textPosition="bottom"
        textInset="tight"
        mobileTextPosition="overlay"
        mobileTextEdge="bottom"
      />

      <section className="section">
        <p className="eyebrow">Archive</p>
        <h2 className="mt-3 text-4xl text-cream sm:text-5xl">Past Trips</h2>

        {pastTrips.length > 0 ? (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pastTrips.map((trip) => (
              <TravelCard key={trip.slug} trip={trip} />
            ))}
          </div>
        ) : (
          <p className="mt-8 text-cream-dim">
            No past trips logged yet — this is where the archive will grow.
          </p>
        )}
      </section>
    </>
  );
}
