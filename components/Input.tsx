import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
}

export default function Input({
    label,
    className = "",
    ...props
}: InputProps) {
    return (
        <label className="flex flex-col gap-2 text-sm font-medium">
            {label}

            <input
                {...props}
                className={`
                    w-full rounded-lg border border-slate-300 bg-surface
                    px-4 py-3 text-dark outline-none transition
                    focus:border-primary focus:ring-2 focus:ring-primary/30
                    dark:border-slate-600 dark:bg-slate-800 dark:text-white
                    ${className}
                `}
            />
        </label>
    );
}
