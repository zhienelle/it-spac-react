import WhoYouArePage from "@/components/consulting/WhoYouArePage";
import { consulting } from "@/data/who-you-are/consulting";

export const metadata = consulting.metadata;

export default function Page() {
    return <WhoYouArePage content={consulting} />;
}
