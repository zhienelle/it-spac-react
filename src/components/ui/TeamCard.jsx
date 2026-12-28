export default function TeamCard({
    name,
    role,
    image,
    bio = [],
}) {
    return (
        <article className="about-leader">

            <div className="about-portrait">
                <img
                    src={image}
                    alt={name}
                    width={88}
                    height={88}
                    loading="lazy"
                />
            </div>

            <div className="about-leader-copy">
                <h3>{name}</h3>

                <p className="about-role">
                    {role}
                </p>

                <p className="about-leader-bio">
                    {bio.map((paragraph, index) => (
                        <span key={index}>
                            {index > 0 && <br />}
                            {paragraph}
                        </span>
                    ))}
                </p>
            </div>

        </article>
    );
}
