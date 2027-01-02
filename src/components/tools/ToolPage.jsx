import ToolHero from "./ToolHero";
import ToolsNav from "./ToolsNav";
import { tools } from "@/data/tools/navigation";
export default function ToolPage({ slug, title, highlight, description, children }) {
    const tool = tools.find(item => item.slug === slug);
    return <main className="tools-page">
        <ToolHero title={title} highlight={highlight} description={description} icon={tool.icon} label={tool.label} />
        <ToolsNav active={slug} />
        <div className="tool-shell tool-main">{children}</div>
    </main>;
}
