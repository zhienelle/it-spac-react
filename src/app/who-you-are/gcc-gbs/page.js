import WhoYouArePage from "@/components/consulting/WhoYouArePage";
import { gccGbs } from "@/data/who-you-are/gcc-gbs";

// Remove noindex after the draft is approved.
export const metadata = { ...gccGbs.metadata, robots: { index: false, follow: true } };

export default function Page() { return <WhoYouArePage content={gccGbs} />; }
