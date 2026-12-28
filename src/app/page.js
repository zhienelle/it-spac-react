export default function Home() {
    const companyName = "IT-SPAC";
    const tagline = "The Right Talent. The Right Technology.";

    return (
        <main style={{ padding: "5%" }}>
            <h1>{companyName}</h1>
            <h2>{tagline}</h2>

            <p>
                IT staffing, outsourcing, and technology solutions
                built around your business needs.
            </p>

            <button className="btn btn-primary">
                Explore Our Services
            </button>
        </main>
    );
}
