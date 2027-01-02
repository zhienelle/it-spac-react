import { caseStudies } from "@/data/caseStudies";

export const region = {
    "slug": "united-states",
    "metadata": {
        "title": "United States | IT-SPAC",
        "description": "US technology leaders come to IT-SPAC for a specific reason: a programme that cannot wait for the\n                    onshore hiring market.\n                    The work here is about removing delivery risk, with the cost difference as a consequence rather than\n                    the argument."
    },
    "hero": {
        "first": "Philippine technology capacity,",
        "second": "built for a",
        "highlight": "US delivery clock",
        "description": "US technology leaders come to IT-SPAC for a specific reason: a programme that cannot wait for the\n                    onshore hiring market.\n                    The work here is about removing delivery risk, with the cost difference as a consequence rather than\n                    the argument."
    },
    "market": {
        "stat": "60–70%",
        "title": "Potential cost advantage",
        "description": "Fully-loaded onshore engineering cost against a Manila engagement, on the same scope — a\n                            difference that funds the programme rather than reducing it.",
        "items": [
            {
                "title": "Access to scarce talent",
                "description": "SAP, Oracle, mainframe, cybersecurity and AI engineering skills are in genuine supply in\n                                the Philippines, and short in most US metros."
            },
            {
                "title": "Extended delivery coverage",
                "description": "Manila teams work your hours where the engagement requires it, so hand-offs happen inside\n                                your working day rather than across a night shift."
            },
            {
                "title": "Technology specialisation",
                "description": "Shortlists are built around the stack your delivery depends on — not a generalist pool\n                                filtered after the fact."
            },
            {
                "title": "Predictable staff augmentation",
                "description": "Contract length flexes with the programme. Capacity scales up and down without adding\n                                permanent onshore headcount."
            }
        ]
    },
    "delivery": {
        "stat": "12–13",
        "unit": "hours",
        "title": "Manila ahead of US Eastern time",
        "description": "Engagements are designed around overlap: teams work US hours where delivery demands it, and\n                        status, code and documentation stay in your tools so progress is visible while your onshore team\n                        is offline.",
        "engagementTitle": "Where US engagements usually start",
        "engagements": [
            "A signed contract with an unfilled delivery team",
            "A specialist role open past 90 days",
            "A modernisation programme that has slipped a quarter",
            "A vendor that cannot scale past its current bench"
        ]
    },
    "scan": {
        "first": "Start with the role that",
        "second": "is",
        "highlight": "causing the problem.",
        "description": "Send the requirement and we will come back with availability in the Philippine market and a\n                        72-hour shortlist plan."
    },
    "cta": {
        "title": "Compare the two markets we serve.",
        "description": "US buyers optimise for cost advantage, scarce skills and extended coverage. \nAustralian buyers optimise for same-day overlap. The delivery engine is\n                    the same.",
        "otherLabel": "Australia clients",
        "otherHref": "/regions/australia",
        "actionLabel": "Build my Manila team",
        "actionHref": "/contact"
    },
    cases: caseStudies.filter(item => item.country === "United States")
};
