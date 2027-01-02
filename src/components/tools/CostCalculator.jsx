"use client";
import { useState } from "react";
import ToolCard from "./ToolCard";
import ToolResults from "./ToolResults";
import { ToolSelect, ToolNumber } from "./ToolInputs";
import ToolConversion, { CopyResult } from "./ToolConversion";
import { calculateCosts, costDefaults } from "@/lib/calculations";
export default function CostCalculator() {
    const [input,setInput] = useState(costDefaults);
    const change = key => event => setInput(old => ({...old,[key]:event.target.value}));
    const result = calculateCosts(input);
    const money = value => new Intl.NumberFormat("en-US",{style:"currency",currency:input.currency,maximumFractionDigits:0}).format(value);
    const summary = result ? `${input.role} · ${input.people} people · ${input.months} months · ${input.currency}. Onshore: ${money(result.onshoreTotal)}; Manila: ${money(result.manilaTotal)}; difference: ${money(result.difference)}.` : "";
    return <><div className="tool-grid">
        <ToolCard title="Your assumptions" eyebrow="Cost model"><div className="tool-input-grid">
            <ToolSelect label="Currency" value={input.currency} onChange={change("currency")} options={["USD","AUD","PHP","GBP","EUR"]}/>
            <ToolSelect label="Role" value={input.role} onChange={change("role")} options={["Senior software engineer","QA engineer","Data engineer","Cloud engineer","ERP specialist","Other"]}/>
            <ToolNumber label="Number of people" value={input.people} onChange={change("people")} min={1}/>
            <ToolNumber label="Contract length (months)" value={input.months} onChange={change("months")} min={1}/>
            <ToolNumber label="Fully-loaded onshore cost per person / year" value={input.onshore} onChange={change("onshore")} step="any"/>
            <ToolNumber label="Estimated Manila cost per person / year" value={input.manila} onChange={change("manila")} step="any"/>
        </div><p className="tool-small tool-model-note">Defaults are illustrative, not a quotation. Currency changes denomination only, not exchange rates; role selection does not change costs. Enter both annual costs in the selected currency.</p><button className="btn btn-outline" type="button" onClick={()=>setInput(costDefaults)}>Reset assumptions</button></ToolCard>
        <ToolResults title="Indicative comparison" eyebrow="Live estimate">{result ? <div className="tool-result-stack" aria-live="polite">
            <div><p className="tool-big-number">{result.percent === null ? "N/A" : `${Math.abs(result.percent).toFixed(1)}%`}</p><p>{result.difference < 0 ? "Potential cost increase" : "Potential cost reduction"} over {input.months} months for {input.people} people</p></div>
            {[ ["Onshore total",result.onshoreTotal], ["Manila engagement total",result.manilaTotal] ].map(([label,value],i)=><div key={label}><div className="tool-result-row"><span>{label}</span><strong>{money(value)}</strong></div><div className="tool-meter" aria-hidden="true"><span className={i===0?"tool-bar-onshore":""} style={{width:`${Math.max(result.onshoreTotal,result.manilaTotal) ? value/Math.max(result.onshoreTotal,result.manilaTotal)*100 : 0}%`}}/></div></div>)}
            <dl className="tool-metrics"><div><dt>Monthly difference</dt><dd>{money(result.monthlyDifference)}</dd></div><div><dt>Total difference</dt><dd>{money(result.difference)}</dd></div></dl>
            <a className="btn tool-white-action" href="#tool-inquiry">Send this estimate to IT-SPAC <span aria-hidden="true">→</span></a><CopyResult text={summary}/>
        </div>:<p role="status">Enter valid nonnegative costs and positive whole numbers for headcount and months.</p>}</ToolResults>
    </div><ToolConversion title="Want the estimate pressure-tested against real Philippine salary bands?" description="Send the role and team size and we will come back with the salary band the market actually supports, plus an availability read." detailsLabel="Anything else about the team you are modelling?" submitLabel="Send this estimate" summary={summary} assessment={result ? {tool:"cost-calculator",inputs:input,result} : null}/></>;
}
