import Link from "next/link";
import Container from "@/components/Container";
import SearchBar from "@/components/SearchBar";
import DestinationCard from "@/components/DestinationCard/DestinationCard";
import Rating from "@/components/Rating";
import Badge from "@/components/Badge";
import { destinations } from "@/lib/destinations";

const reviews = [
  {
    name: "Aysel M.",
    text: "Our trip to Paris was perfect. Everything was well organized!",
    rating: 5,
  },
  {
    name: "Elvin K.",
    text: "Good prices and very helpful support team. I will travel again.",
    rating: 4,
  },
  {
    name: "Nigar R.",
    text: "Tokyo tour was amazing. Thank you TravelGo!",
    rating: 5,
  },
];

export default function HomePage() {
  const popularDestinations = [...destinations]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);

  const featuredTours = destinations.filter(destination => destination.featured);

  return (
    <>
      <section className="bg-gradient-to-br from-dark via-teal-900 to-primary py-24 text-white">
        <Container className="text-center">
          <span className="rounded-full bg-white/15 px-4 py-2 text-sm">
            🌍 Your next adventure starts here
          </span>

          <h1 className="mt-8 text-4xl font-bold sm:text-6xl">
            Discover the World <br />
            with <span className="text-secondary">TravelGo</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-slate-200">
            Find amazing destinations, book tours and plan your perfect trip
            in a few clicks.
          </p>

          <div className="mx-auto mt-10 max-w-2xl">
            <SearchBar />
          </div>
        </Container>
      </section>

      <Container className="py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold">Popular Destinations</h2>
            <p className="mt-2 text-muted">Top rated places by our travelers</p>
          </div>

          <Link href="/destinations" className="font-semibold text-primary hover:underline">
            See all →
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {popularDestinations.map(destination => (
            <DestinationCard key={destination.id} destination={destination} />
          ))}
        </div>
      </Container>

      <section className="bg-teal-50 py-16 dark:bg-slate-800/50">
        <Container>
          <h2 className="text-3xl font-bold">Featured Tours</h2>
          <p className="mt-2 text-muted">Special tours selected for you</p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredTours.map(tour => (
              <Link
                key={tour.id}
                href={`/destinations/${tour.id}`}
                className="flex items-center gap-4 rounded-2xl bg-surface p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:bg-slate-800"
              >
                <span className="text-5xl">{tour.icon}</span>

                <div>
                  <Badge variant="warning">Featured</Badge>
                  <p className="mt-1 font-bold">{tour.city} Tour</p>
                  <p className="text-sm text-muted">
                    {tour.days} days · from ${tour.price}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <Container className="py-16">
        <h2 className="text-3xl font-bold">Customer Reviews</h2>
        <p className="mt-2 text-muted">What our travelers say about us</p>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {reviews.map(review => (
            <div
              key={review.name}
              className="rounded-2xl bg-surface p-6 shadow-sm dark:bg-slate-800"
            >
              <Rating value={review.rating} />
              <p className="mt-4">&quot;{review.text}&quot;</p>
              <p className="mt-4 font-semibold text-primary">{review.name}</p>
            </div>
          ))}
        </div>
      </Container>
    </>
  );
}
