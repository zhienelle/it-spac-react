import Link from "next/link";
import { tools } from "@/data/tools/navigation";
export default function ToolsNav({ active }) {
    return <nav className="tool-nav" aria-label="Business tools"><div className="tool-shell tool-nav-grid">
        {tools.map(tool => {
            const body = <><i className={`fa-solid ${tool.icon}`} aria-hidden="true" /><span>{tool.label}</span>{!tool.ready && <small>Coming soon</small>}</>;
            return tool.ready ? <Link key={tool.slug} href={`/tools/${tool.slug}`} aria-current={active === tool.slug ? "page" : undefined}>{body}</Link> : <span key={tool.slug} className="tool-nav-pending" aria-disabled="true">{body}</span>;
        })}
    </div></nav>;
}
