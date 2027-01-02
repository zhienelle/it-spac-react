import ToolPage from "@/components/tools/ToolPage";
import CostCalculator from "@/components/tools/CostCalculator";
export const metadata = { title: "Offshore team cost calculator | IT-SPAC", description: "Model the difference between onshore headcount and a Manila engagement for the same role, team size and contract length. Use your own salary benchmarks — the defaults are illustrative and editable." };
export default function Page() { return <ToolPage slug="cost-calculator" title="Offshore team" highlight="cost calculator" description="Model the difference between onshore headcount and a Manila engagement for the same role, team size and contract length. Use your own salary benchmarks — the defaults are illustrative and editable."><CostCalculator/></ToolPage>; }
