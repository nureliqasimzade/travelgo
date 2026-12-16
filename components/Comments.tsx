"use client";

import { useState } from "react";
import Rating from "@/components/Rating";
import Button from "@/components/Button";
import Input from "@/components/Input";

interface Comment {
    id: number;
    name: string;
    text: string;
    rating: number;
}

const startComments: Comment[] = [
    { id: 1, name: "Aysel M.", text: "Amazing place, I want to go again!", rating: 5 },
    { id: 2, name: "Elvin K.", text: "Very nice trip but a bit expensive.", rating: 4 },
];

export default function Comments() {
    const [comments, setComments] = useState<Comment[]>(startComments);
    const [name, setName] = useState("");
    const [text, setText] = useState("");
    const [rating, setRating] = useState(0);
    const [error, setError] = useState("");

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (rating === 0) {
            setError("Please select a rating.");
            return;
        }

        const newComment: Comment = {
            id: Date.now(),
            name: name,
            text: text,
            rating: rating,
        };

        setComments([newComment, ...comments]);
        setName("");
        setText("");
        setRating(0);
        setError("");
    }

    let total = 0;
    comments.forEach(comment => {
        total += comment.rating;
    });
    const average = comments.length > 0 ? total / comments.length : 0;

    return (
        <section className="rounded-2xl bg-surface p-6 shadow-sm dark:bg-slate-800">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="text-2xl font-bold">
                    Comments ({comments.length})
                </h2>

                <div className="flex items-center gap-2">
                    <span className="text-3xl font-bold">{average.toFixed(1)}</span>
                    <Rating value={average} />
                </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <Input
                    label="Your Name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                />

                <label className="flex flex-col gap-2 text-sm font-medium">
                    Comment
                    <textarea
                        required
                        rows={3}
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Share your experience..."
                        className="rounded-lg border border-slate-300 bg-surface px-4 py-3 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30 dark:border-slate-600 dark:bg-slate-800"
                    />
                </label>

                <div>
                    <p className="mb-1 text-sm font-medium">Your Rating</p>
                    <Rating value={rating} onChange={setRating} size="lg" />
                </div>

                {error && <p className="text-sm text-red-500">{error}</p>}

                <Button type="submit">Post Comment</Button>
            </form>

            <div className="mt-8 space-y-4">
                {comments.map(comment => (
                    <div
                        key={comment.id}
                        className="border-t border-slate-200 pt-4 dark:border-slate-700"
                    >
                        <div className="flex items-center gap-3">
                            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 font-bold text-primary">
                                {comment.name[0]}
                            </span>

                            <div>
                                <p className="font-semibold">{comment.name}</p>
                                <Rating value={comment.rating} />
                            </div>
                        </div>

                        <p className="mt-2 text-muted">{comment.text}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
