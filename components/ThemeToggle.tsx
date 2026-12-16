"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            const theme = localStorage.getItem("theme");

            if (theme === "dark") {
                document.documentElement.classList.add("dark");
                setIsDark(true);
            }
        }, 0);

        return () => clearTimeout(timer);
    }, []);

    function toggleTheme() {
        if (isDark) {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("theme", "light");
        } else {
            document.documentElement.classList.add("dark");
            localStorage.setItem("theme", "dark");
        }

        setIsDark(!isDark);
    }

    return (
        <button
            type="button"
            onClick={toggleTheme}
            className="rounded-lg px-3 py-2 text-xl transition hover:bg-slate-100
                       dark:hover:bg-slate-800"
        >
            {isDark ? "☀️" : "🌙"}
        </button>
    );
}
