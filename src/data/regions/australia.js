import { caseStudies } from "@/data/caseStudies";

export const region = {
    "slug": "australia",
    "metadata": {
        "title": "Australia | IT-SPAC",
        "description": "Manila capacity, on an Australian working day."
    },
    "hero": {
        "first": "Manila capacity, on an Australian",
        "second": "",
        "highlight": "working day",
        "description": "Australia’s advantage with the Philippines is geographic and cultural as much as commercial. Manila sits two to three hours behind Sydney and Melbourne, which turns an offshore team into a same-day extension of your delivery team.",
        "actionLabel": "Build my Manila team"
    },
    "market": {
        "items": [
            {
                "title": "Close time-zone alignment",
                "description": "Two to three hours behind the eastern seaboard — a full working day overlap, not a night shift arranged around someone else’s clock."
            },
            {
                "title": "Manila–Sydney collaboration",
                "description": "Stand-ups, architecture sessions and client calls happen live, in the same business day, with your team."
            },
            {
                "title": "Rapid scaling",
                "description": "Capacity added against the programme as it grows, with the option to reduce once a delivery phase closes."
            },
            {
                "title": "Cultural compatibility",
                "description": "English-first delivery, familiar working styles and long-established Australian–Philippine professional ties."
            },
            {
                "title": "Fractional and project capacity",
                "description": "Engage for a phase, a project or a managed pod rather than committing to a permanent headcount plan."
            },
            {
                "title": "Competitive cost structure",
                "description": "Manila cost base against Australian onshore rates, with the saving directed back into delivery."
            }
        ]
    },
    "delivery": {
        "stat": "2–3",
        "unit": "hours",
        "title": "Manila behind Sydney and Melbourne",
        "description": "Your team starts the day with the work Manila handed over the same morning — the overlap is long enough that most collaboration happens synchronously.",
        "engagementTitle": "Where Australian engagements usually start",
        "engagements": [
            "A client contract signed ahead of the delivery team",
            "An ERP or transformation phase that needs to start now",
            "A managed service line that needs more coverage",
            "A permanent hiring plan that is running behind the roadmap"
        ]
    },
    "scan": {
        "first": "Start with the role that",
        "second": "is",
        "highlight": "causing the problem.",
        "description": "Send the requirement and we will come back with availability in the Philippine market and a 72-hour shortlist plan.",
        "submitLabel": "Build my Manila team"
    },
    "cta": {
        "title": "Compare the two markets we serve.",
        "description": "US buyers optimise for cost advantage, scarce skills and extended coverage. \nAustralian buyers optimise for same-day overlap. The delivery engine is the same.",
        "otherLabel": "United States clients",
        "otherHref": "/regions/united-states",
        "actionLabel": "Build my Manila team",
        "actionHref": "/contact"
    },
    cases: caseStudies.filter(item => item.country === "Australia")
};
