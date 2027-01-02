import ToolPage from "@/components/tools/ToolPage";
import RiskAssessment from "@/components/tools/RiskAssessment";
export const metadata = { title: "Project talent risk score | IT-SPAC", description: "Assess whether your programme’s talent position is Low, Moderate or Critical — and what has to happen next." };
export default function Page() { return <ToolPage slug="risk-score" title="Project talent" highlight="risk score" description="Assess whether your programme’s talent position is Low, Moderate or Critical — and what has to happen next."><RiskAssessment/></ToolPage>; }
