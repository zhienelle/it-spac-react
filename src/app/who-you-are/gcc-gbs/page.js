import WhoYouArePage from "@/components/consulting/WhoYouArePage";
import { gccGbs } from "@/data/who-you-are/gcc-gbs";

export const metadata = gccGbs.metadata;

export default function Page() {
    return <WhoYouArePage content={gccGbs} />;
}
