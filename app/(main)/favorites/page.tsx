"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Container from "@/components/Container";
import DestinationCard from "@/components/DestinationCard/DestinationCard";
import Button from "@/components/Button";
import { destinations } from "@/lib/destinations";

export default function FavoritesPage() {
  const [favoriteIds, setFavoriteIds] = useState<number[]>([]);

  function loadFavorites() {
    const saved: number[] = JSON.parse(localStorage.getItem("favorites") || "[]");
    setFavoriteIds(saved);
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      loadFavorites();
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  function clearFavorites() {
    localStorage.removeItem("favorites");
    setFavoriteIds([]);
  }

  const favoriteDestinations = destinations.filter(destination =>
    favoriteIds.includes(destination.id)
  );

  return (
    <Container className="py-16">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold">My Favorites</h1>
          <p className="mt-2 text-muted">
            {favoriteDestinations.length} saved destinations
          </p>
        </div>

        {favoriteDestinations.length > 0 && (
          <Button variant="danger" size="sm" onClick={clearFavorites}>
            Clear All
          </Button>
        )}
      </div>

      {favoriteDestinations.length === 0 ? (
        <div className="mt-10 rounded-2xl bg-surface p-10 text-center shadow-sm dark:bg-slate-800">
          <p className="text-6xl">🧳</p>
          <p className="mt-4 text-muted">You do not have favorite destinations yet.</p>

          <Link
            href="/destinations"
            className="mt-6 inline-block rounded-lg bg-primary px-6 py-3 font-semibold text-white hover:bg-primary-dark"
          >
            Explore Destinations
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {favoriteDestinations.map(destination => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              onFavoriteChange={loadFavorites}
            />
          ))}
        </div>
      )}
    </Container>
  );
}
