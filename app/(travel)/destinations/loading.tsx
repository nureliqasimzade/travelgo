export default function DestinationsLoading() {
    return (
        <div className="animate-pulse">

            <div className="mb-8 h-10 w-56 rounded bg-slate-200 dark:bg-slate-700" />

            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 6 }, (_, index) => (
                    <div
                        key={index}
                        className="rounded-2xl bg-surface p-5 dark:bg-slate-800"
                    >
                        <div className="h-40 rounded-xl bg-slate-200 dark:bg-slate-700" />

                        <div className="mt-5 h-5 w-3/4 rounded
                                        bg-slate-200 dark:bg-slate-700" />

                        <div className="mt-3 h-5 w-1/3 rounded
                                        bg-slate-200 dark:bg-slate-700" />

                        <div className="mt-5 h-10 rounded
                                        bg-slate-200 dark:bg-slate-700" />
                    </div>
                ))}
            </div>
        </div>
    );
}
