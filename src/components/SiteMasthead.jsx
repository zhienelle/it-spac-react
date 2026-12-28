"use client";

import { usePathname } from "next/navigation";
import Masthead from "./Masthead";

export default function SiteMasthead() {
    const pathname = usePathname();

    if (pathname !== "/") {
        return null;
    }

    return <Masthead />;
}
