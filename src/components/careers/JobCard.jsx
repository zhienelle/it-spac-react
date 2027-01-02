export default function JobCard({ job }) {
    return (
        <article className="careers-job-card">
            <p className="careers-eyebrow">{job.category}</p>
            <h3>{job.title}</h3>
            <p>{job.description}</p>
            <ul className="careers-job-tags" aria-label="Job details">
                {[job.location, job.arrangement, job.type].filter(Boolean).map((item, index) => (
                    <li key={`${item}-${index}`}>{item}</li>
                ))}
            </ul>
            {job.applyUrl ? (
                <a className="btn btn-primary" href={job.applyUrl}>View application details</a>
            ) : <p>Application instructions are not yet available.</p>}
        </article>
    );
}
