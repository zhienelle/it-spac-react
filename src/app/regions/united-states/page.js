import RegionPage from "@/components/regions/RegionPage";
import { region } from "@/data/regions/united-states";

export const metadata = region.metadata;
export default function Page() {
    return <RegionPage content={region} />;
}
