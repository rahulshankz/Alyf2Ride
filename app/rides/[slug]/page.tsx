import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import WhatsAppButton from "@/components/WhatsAppButton";
import { getAllRides, getRideBySlug, formatDateRange } from "@/lib/rides";
import { withBasePath } from "@/lib/basePath";
import site from "@/data/site.json";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  const params = getAllRides().map((ride) => ({ slug: ride.slug }));
  params.push({ slug: "ladakh-full-curcuit-2022" });
  return params;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const ride = getRideBySlug(slug);
  if (!ride) return {};

  return {
    title: ride.title,
    description: ride.summary,
    openGraph: {
      title: ride.title,
      description: ride.summary,
      // Absolute cover image URL built from the configured site domain.
      images: [{ url: `${site.url}${ride.coverImage}` }],
    },
  };
}

export default async function RideDetailPage({ params }: Props) {
  const { slug } = await params;
  const ride = getRideBySlug(slug);
  if (!ride) notFound();

  return (
    <>
      <section className="relative flex h-[52vh] h-[52svh] min-h-[360px] items-end overflow-hidden bg-charcoal-lighter sm:h-[60vh] sm:h-[60svh] sm:min-h-[420px]">
        <Image
          src={withBasePath(ride.coverImage)}
          alt={ride.title}
          fill
          priority
          sizes="100vw"
          className={`object-cover ${
            ride.coverPosition === "top"
              ? "object-top"
              : ride.coverPosition === "bottom"
                ? "object-bottom"
                : "object-center"
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-charcoal/10" />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-14 sm:px-8">
          <p className="eyebrow mb-4">
            {ride.status === "upcoming" ? "Upcoming Ride" : "Past Ride"} ·{" "}
            {ride.dateLabel || formatDateRange(ride.startDate, ride.endDate)}
          </p>
          <h1 className="max-w-3xl text-3xl leading-[1.05] text-cream sm:text-5xl sm:leading-[0.95] lg:text-6xl">
            {ride.title}
          </h1>
        </div>
      </section>

      <section className="section grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="text-lg text-cream-dim">{ride.summary}</p>

          {ride.highlights.length > 0 && (
            <div className="mt-10">
              <h2 className="text-2xl text-cream">Highlights</h2>
              <ul className="mt-4 space-y-2">
                {ride.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-3 text-cream-dim">
                    <span className="text-rust">—</span>
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-10">
            <h2 className="text-2xl text-cream">Route</h2>
            <p className="mt-4 text-cream-dim">{ride.route}</p>
          </div>
        </div>

        <aside className="card h-fit p-6">
          <dl className="space-y-4 text-sm">
            <div className="flex justify-between gap-4 border-b border-cream/10 pb-3">
              <dt className="text-cream-dim">Dates</dt>
              <dd className="text-right text-cream">
                {ride.dateLabel || formatDateRange(ride.startDate, ride.endDate)}
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-cream/10 pb-3">
              <dt className="text-cream-dim">Location</dt>
              <dd className="text-right text-cream">{ride.location}</dd>
            </div>
            {ride.status === "upcoming" && (
              <>
                <div className="flex justify-between gap-4 border-b border-cream/10 pb-3">
                  <dt className="text-cream-dim">Meet Point</dt>
                  <dd className="text-right text-cream">{ride.meetPoint}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-cream/10 pb-3">
                  <dt className="text-cream-dim">Meet Time</dt>
                  <dd className="text-right text-cream">{ride.meetTime}</dd>
                </div>
              </>
            )}
            <div className="flex justify-between gap-4 border-b border-cream/10 pb-3">
              <dt className="text-cream-dim">Difficulty</dt>
              <dd className="text-right text-cream">{ride.difficulty}</dd>
            </div>
            {ride.type && (
              <div className="flex justify-between gap-4 border-b border-cream/10 pb-3">
                <dt className="text-cream-dim">Type</dt>
                <dd className="text-right text-cream">{ride.type}</dd>
              </div>
            )}
            <div className="flex justify-between gap-4 pb-1">
              <dt className="text-cream-dim">Distance</dt>
              <dd className="text-right text-cream">
                {ride.distanceLabel || `${ride.distanceKm} km`}
              </dd>
            </div>
          </dl>

          {ride.priceNote && (
            <p className="mt-6 text-sm text-cream-dim">{ride.priceNote}</p>
          )}

          {ride.status === "upcoming" && ride.whatsappLink && (
            <div className="mt-6 flex flex-col gap-3">
              <WhatsAppButton href={ride.whatsappLink} label="RSVP on WhatsApp" />
              {ride.rsvpNote && (
                <p className="text-xs text-cream-dim">{ride.rsvpNote}</p>
              )}
            </div>
          )}

          {ride.interestedLink && (
            <div className="mt-6 flex flex-col gap-3">
              <WhatsAppButton href={ride.interestedLink} label="I'm interested" />
              {ride.rsvpNote && (
                <p className="text-xs text-cream-dim">{ride.rsvpNote}</p>
              )}
            </div>
          )}

          {ride.instagramHighlight && (
            <a
              href={ride.instagramHighlight}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary mt-3 w-full"
            >
              View Highlights on Instagram
            </a>
          )}

          {ride.routeGuidePdf && (
            <a
              href={withBasePath(ride.routeGuidePdf)}
              download
              className="btn-secondary mt-3 w-full"
            >
              Download 21-Day Route Guide
            </a>
          )}

          <p className="mt-6 text-sm text-cream-dim">
            For queries about the places covered or itinerary, DM{" "}
            <a
              href="https://www.instagram.com/alyf2ride/"
              target="_blank"
              rel="noreferrer"
              className="text-cream underline"
            >
              @alyf2ride
            </a>
            .
          </p>
        </aside>
      </section>

      {ride.gallery.length > 0 && (
        <section className="section border-t border-cream/10">
          <p className="eyebrow">Photos</p>
          <h2 className="mt-3 text-2xl text-cream">From This Ride</h2>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {ride.gallery.map((src) => (
              <div
                key={src}
                className="relative aspect-square overflow-hidden bg-charcoal-lighter"
              >
                <Image
                  src={withBasePath(src)}
                  alt={`${ride.title} photo`}
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="section border-t border-cream/10">
        <Link href="/rides" className="btn-secondary">
          &larr; Back to all rides
        </Link>
      </section>
    </>
  );
}
