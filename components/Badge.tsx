import type { ReactNode } from "react";

type Variant = "default" | "success" | "warning" | "danger";

interface BadgeProps {
    children: ReactNode;
    variant?: Variant;
}

const variants: Record<Variant, string> = {
    default: "bg-primary/15 text-primary",
    success: "bg-green-500/15 text-green-600",
    warning: "bg-secondary/20 text-amber-600",
    danger: "bg-red-500/15 text-red-500",
};

export default function Badge({
    children,
    variant = "default",
}: BadgeProps) {
    return (
        <span
            className={`
                inline-block rounded-full px-3 py-1
                text-xs font-semibold
                ${variants[variant]}
            `}
        >
            {children}
        </span>
    );
}
