export default function TeamCard({
    name,
    role,
    email,
    image,
    bio = [],
}) {
    return (
        <article className="about-leader">

            <div className="about-portrait">
                <img
                    src={image}
                    alt={name}
                    width={240}
                    height={300}
                    loading="lazy"
                />
            </div>

            <div className="about-leader-copy">
                <h3>{name}</h3>

                <p className="about-role">
                    {role}
                </p>

                {email && (
                    <a
                        className="about-leader-email"
                        href={`mailto:${email}`}
                    >
                        <i
                            className="fa-regular fa-envelope"
                            aria-hidden="true"
                        />
                        {email}
                    </a>
                )}

                <div className="about-leader-bio">
                    {bio.map((paragraph, index) => (
                        <p key={index}>
                            {paragraph}
                        </p>
                    ))}
                </div>
            </div>

        </article>
    );
}
