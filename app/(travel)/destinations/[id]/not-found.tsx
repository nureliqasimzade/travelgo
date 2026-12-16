import Link from "next/link";

export default function DestinationNotFound() {
    return (
        <div className="py-20 text-center">

            <p className="text-7xl">🗺️</p>

            <h1 className="mt-5 text-3xl font-bold">
                Destination Not Found
            </h1>

            <p className="my-5 text-muted">
                This destination does not exist or has been removed.
            </p>

            <Link
                href="/destinations"
                className="rounded-lg bg-primary px-6 py-3 text-white hover:bg-primary-dark"
            >
                Back to Destinations
            </Link>
        </div>
    );
}
