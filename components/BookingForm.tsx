"use client";

import { useState } from "react";
import Input from "@/components/Input";
import Button from "@/components/Button";

interface BookingFormProps {
    city: string;
    price: number;
}

export default function BookingForm({ city, price }: BookingFormProps) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [date, setDate] = useState("");
    const [people, setPeople] = useState(1);
    const [isBooked, setIsBooked] = useState(false);

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setIsBooked(true);
    }

    if (isBooked) {
        return (
            <div id="booking" className="rounded-2xl bg-green-500/10 p-8 text-center">
                <p className="text-5xl">🎉</p>
                <h2 className="mt-3 text-2xl font-bold">Booking Confirmed!</h2>
                <p className="mt-2 text-muted">
                    Thank you {name}. Your trip to {city} for {people} people
                    on {date} is booked. Total: ${price * people}
                </p>

                <Button
                    variant="outline"
                    className="mt-5"
                    onClick={() => setIsBooked(false)}
                >
                    Book Again
                </Button>
            </div>
        );
    }

    return (
        <form
            id="booking"
            onSubmit={handleSubmit}
            className="scroll-mt-24 rounded-2xl bg-surface p-6 shadow-sm dark:bg-slate-800"
        >
            <h2 className="text-2xl font-bold">Book Your Trip</h2>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <Input
                    label="Full Name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                />

                <Input
                    label="Email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                />

                <Input
                    label="Travel Date"
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                />

                <Input
                    label="People"
                    type="number"
                    min={1}
                    max={10}
                    required
                    value={people}
                    onChange={(e) => setPeople(Number(e.target.value))}
                />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-lg">
                    Total: <span className="font-bold text-primary">${price * people}</span>
                </p>

                <Button type="submit" variant="secondary" size="lg">
                    Confirm Booking
                </Button>
            </div>
        </form>
    );
}
