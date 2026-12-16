import DestinationCard from "@/components/DestinationCard/DestinationCard";
import Button from "@/components/Button";
import { destinations } from "@/lib/destinations";

type QueryValue = string | string[] | undefined;

interface PageProps {
    searchParams: Promise<{
        continent?: QueryValue;
        search?: QueryValue;
        sort?: QueryValue;
    }>;
}

function getValue(value: QueryValue) {
    return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

export default async function DestinationsPage({
    searchParams,
}: PageProps) {
    const query = await searchParams;

    const continent = getValue(query.continent);
    const search = getValue(query.search);
    const sort = getValue(query.sort);

    const filteredDestinations = destinations.filter(destination => {
        const matchesContinent =
            !continent || destination.continent === continent;

        const matchesSearch =
            destination.city.toLowerCase().includes(search.toLowerCase()) ||
            destination.country.toLowerCase().includes(search.toLowerCase());

        return matchesContinent && matchesSearch;
    });

    if (sort === "price-asc") {
        filteredDestinations.sort((a, b) => a.price - b.price);
    }

    if (sort === "price-desc") {
        filteredDestinations.sort((a, b) => b.price - a.price);
    }

    if (sort === "rating") {
        filteredDestinations.sort((a, b) => b.rating - a.rating);
    }

    return (
        <div>
            <h1 className="text-4xl font-bold">
                {continent ? continent : "All Destinations"}
            </h1>

            <form
                action="/destinations"
                method="GET"
                className="my-6 flex flex-col gap-3 sm:flex-row"
            >
                <input
                    type="hidden"
                    name="continent"
                    value={continent}
                />

                <input
                    type="text"
                    name="search"
                    defaultValue={search}
                    placeholder="Search city or country..."
                    className="w-full rounded-lg border border-slate-300 bg-surface px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 dark:border-slate-600 dark:bg-slate-800"
                />

                <select
                    name="sort"
                    defaultValue={sort}
                    className="rounded-lg border border-slate-300 bg-surface px-4 py-3 outline-none focus:border-primary dark:border-slate-600 dark:bg-slate-800"
                >
                    <option value="">Default</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating">Top Rated</option>
                </select>

                <Button type="submit">Apply</Button>
            </form>

            <p className="mb-5 text-muted">
                {filteredDestinations.length} destinations found
            </p>

            {filteredDestinations.length === 0 ? (
                <p>No destinations found.</p>
            ) : (
                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                    {filteredDestinations.map(destination => (
                        <DestinationCard
                            key={destination.id}
                            destination={destination}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
