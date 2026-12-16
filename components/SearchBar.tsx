import Button from "./Button";

interface SearchBarProps {
    defaultValue?: string;
}

export default function SearchBar({ defaultValue = "" }: SearchBarProps) {
    return (
        <form
            action="/destinations"
            method="GET"
            className="flex w-full flex-col gap-3 rounded-2xl bg-surface p-3
                       shadow-lg sm:flex-row dark:bg-slate-800"
        >
            <input
                type="text"
                name="search"
                defaultValue={defaultValue}
                placeholder="Where do you want to go?"
                className="w-full rounded-lg px-4 py-3 text-dark outline-none
                           focus:ring-2 focus:ring-primary/30 dark:text-white
                           dark:bg-slate-800"
            />

            <Button type="submit" size="md">
                Search
            </Button>
        </form>
    );
}
