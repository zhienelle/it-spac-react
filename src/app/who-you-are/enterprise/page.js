import WhoYouArePage from "@/components/consulting/WhoYouArePage";
import { enterprise } from "@/data/who-you-are/enterprise";

export const metadata = enterprise.metadata;

export default function Page() {
    return <WhoYouArePage content={enterprise} />;
}
