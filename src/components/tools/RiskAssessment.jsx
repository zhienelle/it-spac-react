"use client";
import { useState, useEffect } from "react";
import ToolCard from "./ToolCard";
import ToolResults from "./ToolResults";
import { ToolInput, ToolSelect, ToolNumber } from "./ToolInputs";
import ToolConversion, { CopyResult } from "./ToolConversion";
import { assessRisk, localToday, riskDefaults } from "@/lib/riskScoring";
const advice = { Low:"Maintain delivery readiness and monitor specialist dependencies.", Moderate:"Validate availability now, and start shortlisting before the next milestone review.", Critical:"Prioritise critical vacancies and review delivery commitments immediately." };
function RiskGauge({ score, level }) { return <div className="tool-gauge" role="img" aria-label={`${level} risk, ${score} out of 9`}><div className="tool-gauge-track"><span style={{left:`${score/9*100}%`}}/></div><div className="tool-gauge-labels"><span>Low · 0–3</span><span>Moderate · 4–6</span><span>Critical · 7–9</span></div></div>; }
export default function RiskAssessment() {
    const [input,setInput] = useState(riskDefaults);
    const [today,setToday] = useState("");
    useEffect(()=>{const refresh=()=>setToday(localToday());refresh();window.addEventListener("focus",refresh);const timer=setInterval(refresh,60000);return()=>{window.removeEventListener("focus",refresh);clearInterval(timer);};},[]);
    const change = key => event => setInput(old=>({...old,[key]:event.target.value}));
    const result = assessRisk(input,today);
    const summary = result ? `${result.provisional ? "Provisional · " : ""}${result.level} risk (${result.score}/9). ${result.open} open roles; deadline: ${input.deadline || "not supplied"}; ${result.pace === null ? "weekly pace unavailable" : `${result.pace.toFixed(1)} roles/week`}.` : "";
    return <><div className="tool-grid">
        <ToolCard title="The programme" eyebrow="Your inputs"><div className="tool-input-grid">
            <ToolNumber label="Roles in scope" value={input.roles} onChange={change("roles")} min={1}/>
            <ToolNumber label="Roles already filled" value={input.filled} onChange={change("filled")} max={input.roles}/>
            <ToolInput label="Delivery deadline"><input type="date" value={input.deadline} onChange={change("deadline")}/></ToolInput>
            <ToolSelect label="Single-person dependencies?" value={input.dependency} onChange={change("dependency")} options={[{value:"yes",label:"Yes — one person holds a critical role"},{value:"no",label:"No"}]}/>
            <div className="tool-input-wide"><ToolSelect label="Critical skills you still need" value={input.skills} onChange={change("skills")} options={[{value:"standard",label:"Standard technology skills"},{value:"advanced",label:"Advanced engineering"},{value:"specialist",label:"Specialist (SAP, Oracle, mainframe)"}]}/></div>
        </div><p className="tool-small tool-model-note">Indicative, unvalidated scoring model. Not a guarantee of delivery. A missing deadline gives a provisional score.</p><button className="btn btn-outline" type="button" onClick={()=>setInput(riskDefaults)}>Reset assessment</button>
        <details className="tool-scoring"><summary>How the score is calculated</summary><p>Vacancy share: 0–3 points (none, up to 20%, up to 50%, above 50%). Single-person dependency: 1 point. Skills scarcity: 0–2 points (standard, advanced, specialist; zero if no vacancies). Urgency: 0–3 points (no vacancies or unknown deadline, up to 1 role/week, up to 2, above 2 or deadline reached). Low 0–3, Moderate 4–6, Critical 7–9.</p></details></ToolCard>
        <ToolResults title="Assessment" eyebrow="Live talent risk">{result ? <div className="tool-result-stack" aria-live="polite"><p className={`tool-risk-title tool-risk-${result.level.toLowerCase()}`}>{result.level} talent risk</p><RiskGauge score={result.score} level={result.level}/><div className="tool-stat-pair tool-risk-metrics"><div><strong>{result.open}</strong><p>Open roles</p></div><div><strong>{result.weeks === null ? "—" : result.weeks.toFixed(1)}</strong><p>Weeks to deadline</p></div><div><strong>{result.pace === null ? "—" : result.pace.toFixed(1)}</strong><p>Roles needed / week</p></div><div><strong>{result.score}/9</strong><p>Risk score</p></div></div>
            {result.provisional && <p className="tool-small">Provisional: add a delivery deadline to assess hiring urgency.</p>}{result.days !== null && result.days <= 0 && <p>The deadline has been reached or passed.</p>}<p>{advice[result.level]}</p><a className="btn tool-white-action" href="#tool-inquiry">Send this score to IT-SPAC <span aria-hidden="true">→</span></a><CopyResult text={summary}/></div>:<p role="status">Enter a valid role count, filled count no greater than scope, and a valid deadline if supplied.</p>}</ToolResults>
    </div><ToolConversion title={result ? `What does a ${result.level.toLowerCase()}-risk programme need to do next?` : "What does your programme need next?"} description="Send the score to IT-SPAC and we will come back with the availability of the specific skills you listed, plus a 72-hour shortlist plan for the most critical open role." detailsLabel="Which roles are the most critical to fill first?" submitLabel="Send this assessment" summary={summary} assessment={result ? {tool:"risk-score",inputs:input,assessmentDate:today,result} : null}/></>;
}
