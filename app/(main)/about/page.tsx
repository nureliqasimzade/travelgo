import Container from "@/components/Container";

const stats = [
    { title: "Destinations", value: "12+" },
    { title: "Happy Travelers", value: "5K+" },
    { title: "Average Rating", value: "4.7" },
];

export default function AboutPage() {
    return (
        <Container className="py-16">
            <h1 className="text-4xl font-bold">
                About TravelGo
            </h1>

            <p className="mt-5 max-w-2xl text-muted">
                TravelGo is a travel and trip planner project built with
                Next.js, TypeScript and Tailwind CSS. Here you can find
                destinations, save your favorites and book a trip.
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-3">
                {stats.map(stat => (
                    <div
                        key={stat.title}
                        className="rounded-2xl bg-surface p-6 text-center shadow-sm dark:bg-slate-800"
                    >
                        <p className="text-4xl font-bold text-primary">{stat.value}</p>
                        <p className="mt-2 text-muted">{stat.title}</p>
                    </div>
                ))}
            </div>
        </Container>
    );
}
