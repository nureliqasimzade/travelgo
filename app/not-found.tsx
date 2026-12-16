import Link from "next/link";

export default function NotFoundPage() {
    return (
        <div className="flex min-h-[60vh] flex-col
                        items-center justify-center gap-5 px-4 text-center">

            <h1 className="text-8xl font-bold text-primary">
                404
            </h1>

            <h2 className="text-3xl font-semibold">
                Page Not Found
            </h2>

            <p className="text-muted">
                Looks like you are lost. This page does not exist.
            </p>

            <Link
                href="/"
                className="rounded-lg bg-primary px-6 py-3 text-white hover:bg-primary-dark"
            >
                Go Home
            </Link>
        </div>
    );
}
