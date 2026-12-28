"use client";

import { useState } from "react";

export default function Newsletter() {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState(
        "Stay connected with IT-SPAC."
    );

    function handleSubmit(event) {
        event.preventDefault();

        const submittedEmail = email.trim();

        if (!submittedEmail) {
            setMessage("Please enter your email address.");
            return;
        }

        // Backend integration will be added later.
        console.log("Newsletter email:", submittedEmail);

        setMessage(
            "Email captured for testing. Subscription service is not yet connected."
        );

        setEmail("");
    }

    return (
        <div className="newsletter-panel">

            <div className="newsletter-icon">
                <i
                    className="fa-regular fa-envelope"
                    aria-hidden="true"
                />
            </div>

            <h3 className="newsletter-title">
                Subscribe to Our Newsletter
            </h3>

            <p className="newsletter-description">
                Receive updates and exciting opportunities
                straight to your inbox.
            </p>

            <form
                className="newsletter-form"
                id="newsletter-form"
                onSubmit={handleSubmit}
            >
                <div className="newsletter-input-group">

                    <input
                        type="email"
                        id="newsletter-email"
                        name="email"
                        placeholder="Enter your email address"
                        aria-label="Email address"
                        autoComplete="email"
                        value={email}
                        onChange={event => setEmail(event.target.value)}
                        required
                    />

                    <button
                        type="submit"
                        className="newsletter-submit"
                    >
                        Subscribe
                    </button>

                </div>

                <p
                    className="newsletter-message"
                    id="newsletter-message"
                    aria-live="polite"
                >
                    {message}
                </p>
            </form>

        </div>
    );
}
