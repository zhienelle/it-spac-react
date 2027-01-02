"use client";

import { useState } from "react";
import ContentSection from "@/components/ui/ContentSection";
import SectionTitle from "@/components/ui/SectionTitle";
import JobCard from "./JobCard";
import { jobs, careersLinkedIn } from "@/data/careers";

export default function JobsSection() {
    const [query, setQuery] = useState("");
    const [category, setCategory] = useState("");
    const [arrangement, setArrangement] = useState("");
    const activeJobs = jobs.filter(job => job.active === true);
    const categories = [...new Set(activeJobs.map(job => job.category).filter(Boolean))].sort();
    const arrangements = [...new Set(activeJobs.map(job => job.arrangement).filter(Boolean))].sort();
    const visibleJobs = activeJobs.filter(job => {
        const text = [job.title, job.category, job.location, job.description].join(" ").toLowerCase();
        return text.includes(query.trim().toLowerCase()) &&
            (!category || job.category === category) &&
            (!arrangement || job.arrangement === arrangement);
    });
    function reset() { setQuery(""); setCategory(""); setArrangement(""); }

    return (
        <ContentSection className="careers-openings" id="openings" aria-labelledby="openings-title">
                <SectionTitle id="openings-title">Explore <span>Opportunities</span></SectionTitle>
                <p>Find a role that matches your skills and career goals.</p>
                {activeJobs.length > 0 && (
                    <div className="careers-filters" role="group" aria-label="Filter opportunities">
                        <label>Search roles<input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Job title, skill or location" /></label>
                        <label>Specialisation<select value={category} onChange={e => setCategory(e.target.value)}><option value="">All specialisations</option>{categories.map(item => <option key={item}>{item}</option>)}</select></label>
                        <label>Work arrangement<select value={arrangement} onChange={e => setArrangement(e.target.value)}><option value="">All arrangements</option>{arrangements.map(item => <option key={item}>{item}</option>)}</select></label>
                        <button type="button" className="btn btn-outline" onClick={reset}>Clear filters</button>
                    </div>
                )}
                <p className="careers-count" role="status">{visibleJobs.length} {visibleJobs.length === 1 ? "role" : "roles"} listed</p>
                {visibleJobs.length ? <div className="careers-jobs-grid">{visibleJobs.map(job => <JobCard key={job.id} job={job} />)}</div> : (
                    <div className="careers-empty">
                        <i className="fa-solid fa-briefcase" aria-hidden="true" />
                        <h3>{activeJobs.length ? "No matching roles" : "No vacancies published here yet"}</h3>
                        <p>{activeJobs.length ? "Try another keyword or clear your filters." : "Follow IT-SPAC for company updates and recruitment announcements."}</p>
                        {activeJobs.length ? <button type="button" className="btn btn-outline" onClick={reset}>Clear filters</button> : <a className="btn btn-primary" href={careersLinkedIn}>Follow IT-SPAC on LinkedIn</a>}
                    </div>
                )}
        </ContentSection>
    );
}
