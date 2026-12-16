"use client";

import { useEffect, useState } from "react";

interface FavoriteButtonProps {
    id: number;
    onChange?: () => void;
}

export default function FavoriteButton({ id, onChange }: FavoriteButtonProps) {
    const [isFavorite, setIsFavorite] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            const saved: number[] = JSON.parse(localStorage.getItem("favorites") || "[]");
            setIsFavorite(saved.includes(id));
        }, 0);

        return () => clearTimeout(timer);
    }, [id]);

    function toggleFavorite() {
        const saved: number[] = JSON.parse(localStorage.getItem("favorites") || "[]");

        let newFavorites;

        if (saved.includes(id)) {
            newFavorites = saved.filter(item => item !== id);
        } else {
            newFavorites = [...saved, id];
        }

        localStorage.setItem("favorites", JSON.stringify(newFavorites));
        setIsFavorite(!isFavorite);

        if (onChange) {
            onChange();
        }
    }

    return (
        <button
            type="button"
            onClick={toggleFavorite}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                isFavorite
                    ? "bg-red-500 text-white hover:bg-red-600"
                    : "bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600"
            }`}
        >
            {isFavorite ? "❤️ Saved" : "🤍 Favorite"}
        </button>
    );
}
