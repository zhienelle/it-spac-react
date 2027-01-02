import ToolCard from "./ToolCard";
export default function ToolResults({ title, eyebrow, children }) {
    return <ToolCard title={title} eyebrow={eyebrow} dark>{children}</ToolCard>;
}
