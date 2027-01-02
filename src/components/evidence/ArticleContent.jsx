function formatText(text = "") {
    return text.split(/(\*\*.*?\*\*)/g).map((part, index) => {
        if (part.startsWith("**") && part.endsWith("**")) {
            return (
                <strong key={index}>
                    {part.slice(2, -2)}
                </strong>
            );
        }

        return part;
    });
}

export default function ArticleContent({ content = [] }) {
    return (
        <div className="insight-detail-content">
            {content.map((block, index) => {
                switch (block.type) {

                    case "heading":
                        return (
                            <h2 key={index}>
                                {block.text}
                            </h2>
                        );

                    case "paragraph":
                        return (
                            <p key={index}>
                                {formatText(block.text)}
                            </p>
                        );

                    case "list":
                        return (
                            <ul key={index}>
                                {block.items.map((item, i) => (
                                    <li key={i}>
                                        {formatText(item)}
                                    </li>
                                ))}
                            </ul>
                        );

                    case "image":
                        return (
                            <figure key={index}>
                                <img
                                    src={block.src}
                                    alt={block.alt || ""}
                                    loading="lazy"
                                />

                                {block.caption && (
                                    <figcaption>
                                        {block.caption}
                                    </figcaption>
                                )}
                            </figure>
                        );

                    default:
                        return null;
                }
            })}
        </div>
    );
}
