"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const animationGroups = [
    {
        selector: ".company-brand, .company-contact",
        animation: "reveal-fade",
    },
    {
        selector: ".hero-content",
        animation: "reveal-left",
    },
    {
        selector: ".hero-visual",
        animation: "reveal-right",
    },
    {
        selector: ".section-title",
        animation: "reveal-up",
    },
    {
        selector: ".service-card",
        animation: "reveal-up",
        stagger: true,
    },
    {
        selector: ".news-card",
        animation: "reveal-up",
        stagger: true,
    },
    {
        selector: ".news-actions",
        animation: "reveal-up",
    },
    {
        selector: ".clients-divider, .clients-description",
        animation: "reveal-up",
    },
    {
        selector: ".career-content",
        animation: "reveal-left",
    },
    {
        selector: ".newsletter-panel",
        animation: "reveal-right",
    },
    {
        selector: ".footer-container > *",
        animation: "reveal-up",
        stagger: true,
    },
];

export default function useScrollReveal() {
    const pathname = usePathname();

    useEffect(() => {
        // Check browser support.
        if (!("IntersectionObserver" in window)) {
            return;
        }

        // Respect reduced-motion preferences.
        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (prefersReducedMotion) {
            return;
        }

        const observedElements = new Set();

        // Create the observer.
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");

                        // Animate only once per element.
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.08,
                rootMargin: "0px 0px -20px 0px",
            }
        );

        // Initialize animation groups.
        animationGroups.forEach(group => {
            document.querySelectorAll(group.selector)
                .forEach((element, index) => {

                    // Prevent duplicate initialization.
                    if (observedElements.has(element)) {
                        return;
                    }

                    // Preserve previously revealed elements.
                    if (element.classList.contains("is-visible")) {
                        return;
                    }

                    element.classList.add(
                        "reveal",
                        group.animation
                    );

                    if (group.stagger) {
                        element.style.setProperty(
                            "--reveal-delay",
                            `calc(var(--reveal-stagger) * ${index % 4})`
                        );
                    }

                    observedElements.add(element);
                    observer.observe(element);
                });
        });

        // Effect cleanup.
        return () => {
            observer.disconnect();

            observedElements.forEach(element => {
                if (!element.classList.contains("is-visible")) {
                    element.classList.remove(
                        "reveal",
                        "reveal-up",
                        "reveal-left",
                        "reveal-right",
                        "reveal-fade"
                    );

                    element.style.removeProperty("--reveal-delay");
                }
            });
        };

    }, [pathname]);
}
