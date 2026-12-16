"use client";

interface RatingProps {
    value: number;
    onChange?: (value: number) => void;
    size?: "sm" | "lg";
}

const stars = [1, 2, 3, 4, 5];

export default function Rating({
    value,
    onChange,
    size = "sm",
}: RatingProps) {
    return (
        <div className="flex items-center gap-1">
            {stars.map(star => (
                <button
                    key={star}
                    type="button"
                    disabled={!onChange}
                    onClick={() => onChange && onChange(star)}
                    className={`
                        transition disabled:cursor-default
                        ${size === "lg" ? "text-3xl hover:scale-110" : "text-base"}
                        ${star <= Math.round(value)
                            ? "text-secondary"
                            : "text-slate-300 dark:text-slate-600"}
                    `}
                >
                    ★
                </button>
            ))}
        </div>
    );
}
