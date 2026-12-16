import Link from "next/link";
import type { Destination } from "@/lib/destinations";
import Badge from "../Badge";
import Rating from "../Rating";
import FavoriteButton from "../FavoriteButton";
import styles from "./DestinationCard.module.css";

interface DestinationCardProps {
    destination: Destination;
    onFavoriteChange?: () => void;
}

export default function DestinationCard({
    destination,
    onFavoriteChange,
}: DestinationCardProps) {
    return (
        <article className={`${styles.card} bg-surface shadow-sm dark:bg-slate-800`}>
            <Link href={`/destinations/${destination.id}`}>
                <div className={styles.image}>
                    {destination.icon}
                </div>
            </Link>

            <div className="p-5">
                <div className="flex items-center justify-between gap-2">
                    <Badge>{destination.continent}</Badge>
                    <span className="text-sm text-muted">⏱ {destination.days} days</span>
                </div>

                <h2 className="mt-3 text-xl font-bold">
                    {destination.city}
                </h2>

                <p className="text-sm text-muted">{destination.country}</p>

                <div className="mt-2 flex items-center gap-2">
                    <Rating value={destination.rating} />
                    <span className="text-sm text-muted">{destination.rating}</span>
                </div>

                <p className={`${styles.price} mt-3`}>
                    ${destination.price}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                    <Link
                        href={`/destinations/${destination.id}`}
                        className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-dark"
                    >
                        View Details
                    </Link>

                    <FavoriteButton
                        id={destination.id}
                        onChange={onFavoriteChange}
                    />
                </div>
            </div>
        </article>
    );
}
