import Link from "next/link";
import { notFound } from "next/navigation";
import Badge from "@/components/Badge";
import Rating from "@/components/Rating";
import FavoriteButton from "@/components/FavoriteButton";
import BookingForm from "@/components/BookingForm";
import Comments from "@/components/Comments";
import { getDestinationById } from "@/lib/destinations";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function DestinationDetailPage({ params }: PageProps) {
  const { id } = await params;

  const destination = getDestinationById(id);

  if (!destination) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2 text-sm text-muted">
        <Link href="/" className="hover:text-primary">Home</Link>
        <span>/</span>
        <Link href="/destinations" className="hover:text-primary">Destinations</Link>
        <span>/</span>
        <span className="text-primary">{destination.city}</span>
      </div>

      <div className="flex h-64 items-center justify-center rounded-3xl bg-gradient-to-br from-primary via-teal-400 to-secondary text-9xl sm:h-80">
        {destination.icon}
      </div>

      <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
        <div>
          <Badge>{destination.continent}</Badge>

          <h1 className="mt-3 text-4xl font-bold">
            {destination.city}, {destination.country}
          </h1>

          <div className="mt-3 flex items-center gap-2">
            <Rating value={destination.rating} />
            <span className="text-muted">{destination.rating} / 5</span>
          </div>

          <p className="mt-5 text-muted">{destination.description}</p>

          <h2 className="mt-8 text-2xl font-bold">Trip Program</h2>

          <div className="mt-4 space-y-3">
            {destination.program.map((item, index) => (
              <div
                key={item}
                className="flex items-center gap-4 rounded-xl bg-surface p-4 shadow-sm dark:bg-slate-800"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-white">
                  {index + 1}
                </span>
                <p>
                  <span className="font-semibold">Day {index + 1}:</span> {item}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="h-fit rounded-2xl bg-surface p-6 shadow-sm dark:bg-slate-800">
          <p className="text-muted">Price per person</p>
          <p className="text-4xl font-bold text-primary">${destination.price}</p>
          <p className="mt-2">⏱ {destination.days} days</p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#booking"
              className="rounded-lg bg-secondary px-6 py-3 font-semibold text-dark transition hover:bg-amber-400"
            >
              Book Now
            </a>

            <FavoriteButton id={destination.id} />
          </div>
        </div>
      </div>

      <BookingForm city={destination.city} price={destination.price} />

      <Comments />
    </div>
  );
}
