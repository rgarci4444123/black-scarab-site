import type { ReactNode } from "react";

const panel = "rounded-lg border border-[#dce2d7] bg-[#f2f5ed] p-2.5 text-sm leading-5 text-[#29362b]";
const sage = "#6c865f";
const slate = "#637487";

function Figure({ id, title, note, children }: {
  id: string;
  title: string;
  note: string;
  children: ReactNode;
}) {
  return (
    <figure data-mhs-figure={id} aria-labelledby={id + "-title"} className="my-8 rounded-2xl border border-[#dce1d6] bg-[#fcfcf8] p-3.5 text-sm leading-6 text-[#263127] sm:p-6">
      <h4 id={id + "-title"} className="mb-4 text-lg font-semibold leading-tight tracking-tight sm:text-xl">{title}</h4>
      {children}
      <figcaption className="mt-4 border-t border-[#e5e8df] pt-3 text-xs leading-5 text-[#565f53]">{note}</figcaption>
    </figure>
  );
}

function Arrow({ bidirectional = false }: { bidirectional?: boolean }) {
  return <span aria-hidden="true" className="block text-center text-base leading-5 text-[#5b6e5a]">{bidirectional ? "↕" : "↓"}</span>;
}

function Metrics({ items }: { items: [string, string][] }) {
  return (
    <dl className="grid gap-2 min-[380px]:grid-cols-2">
      {items.map(([label, value]) => (
        <div key={label} className={panel}>
          <dt className="text-xs font-medium text-[#4f6050]">{label}</dt>
          <dd className="mt-1.5 text-xl font-semibold leading-tight tracking-tight tabular-nums sm:text-2xl">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Bar({ label, detail, value, color }: { label: string; detail: string; value: number; color: string }) {
  return (
    <div>
      <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-x-3 text-sm leading-5">
        <span>{label}</span><span className="font-semibold tabular-nums">{detail}</span>
      </div>
      <div aria-hidden="true" className="h-2.5 overflow-hidden rounded-full bg-[#e8ebe4]">
        <div className="h-full rounded-full" style={{ width: value + "%", backgroundColor: color }} />
      </div>
    </div>
  );
}

export function FactoryStack() {
  const layers = [
    ["Enterprise systems", "ERP · Procurement · Inventory", "Business planning"],
    ["Manufacturing systems", "MES · QMS · Scheduling", "Production management"],
    ["Monitoring systems", "SCADA · Historians", "Operational information"],
    ["Industrial controllers", "PLCs · CNC controllers · Robot controllers", "Machine control"],
    ["Physical equipment", "Robots · CNCs · Cameras · Sensors", "Physical execution"],
  ];
  return (
    <Figure id="factory-stack" title="The modern manufacturing facility" note="Source: Black Scarab. Simplified industrial architecture.">
      <ol>
        {layers.map(([layer, examples, role], index) => (
          <li key={layer}>
            {index > 0 ? <Arrow bidirectional /> : null}
            <div className={panel + " sm:flex sm:items-start sm:justify-between sm:gap-3"}>
              <div>
                <p className="font-semibold">{layer}</p>
                <p className="text-xs text-[#4e5c4d]">{examples}</p>
              </div>
              <p className="text-xs font-medium text-[#526551] sm:text-right">{role}</p>
            </div>
          </li>
        ))}
      </ol>
    </Figure>
  );
}

export function HardwareStandard() {
  const rows = [
    ["Robot driver", "CNC driver", "Camera driver"],
    ["Industrial robot", "CNC machine", "Vision system"],
  ];
  return (
    <Figure id="mhs-connection" title="How MHS connects AI to physical equipment" note="Source: Black Scarab, based on Anthropic's proposed architecture.">
      <div className={panel + " mx-auto max-w-72 text-center"}>
        <p className="font-semibold">AI model</p><p className="text-xs">Claude or another model</p>
      </div>
      <Arrow />
      <div className="rounded-lg border border-[#c6d4bf] bg-[#e7eee2] p-3 text-center">
        <p className="font-semibold">Model Hardware Standard</p>
        <ol className="mt-2 grid grid-cols-2 gap-1.5 text-xs font-medium min-[390px]:grid-cols-4">
          {["Read", "Set", "Run", "Events"].map((action) => <li className="rounded bg-[#f8faf5] px-1.5 py-1" key={action}>{action}</li>)}
        </ol>
      </div>
      {rows.map((row, index) => (
        <div key={row[0]}>
          {index === 1 ? <>
            <Arrow />
            <div className={panel + " text-center"}>
              <p className="font-semibold">Existing industrial interfaces</p>
              <p className="text-xs">Protocols · APIs · Vendor SDKs</p>
            </div>
          </> : null}
          <Arrow />
          <ul className="grid grid-cols-3 gap-1.5 text-center sm:gap-2">
            {row.map((label) => <li className={panel + " grid place-content-center px-1 text-xs sm:text-sm"} key={label}>{label}</li>)}
          </ul>
        </div>
      ))}
    </Figure>
  );
}

export function UnifyingLayer() {
  const connections = [
    {
      title: "MCP / APIs", subtitle: "Digital connectivity",
      systems: [["ERP", "Orders and inventory"], ["MES / SCADA", "Production and monitoring"], ["Maintenance systems", "Service records and manuals"]],
    },
    {
      title: "MHS", subtitle: "Physical connectivity",
      systems: [["Industrial robots", "Assembly and handling"], ["CNC machines", "Machining operations"], ["Vision systems", "Inspection and measurements"]],
    },
  ];
  return (
    <Figure id="common-intelligence" title="AI as the unifying layer" note="Source: Black Scarab. Conceptual architecture requiring compatible integrations and appropriate permissions.">
      <div className="rounded-lg bg-[#34483b] px-3 py-2.5 text-center text-white">
        <p className="font-semibold">Claude</p>
        <p className="text-xs text-[#e7eee4]">Reasoning · Planning · Coordination</p>
      </div>
      <div className="grid grid-cols-2 gap-1.5 sm:gap-3">
        {connections.map(({ title, subtitle, systems }) => (
          <div key={title}>
            <Arrow />
            <div className="rounded-lg border border-[#c6d4bf] bg-[#e7eee2] px-2 py-2.5 text-center">
              <p className="font-semibold">{title}</p><p className="text-xs leading-4">{subtitle}</p>
            </div>
            <ul className="mt-1.5 space-y-1.5">
              {systems.map(([system, detail]) => (
                <li className={panel + " min-h-17 px-1.5 text-center sm:min-h-0"} key={system}>
                  <p className="text-xs font-semibold sm:text-sm">{system}</p>
                  <p className="text-xs text-[#4e5c4d]">{detail}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Figure>
  );
}

export function QuEraResults() {
  return (
    <Figure id="quera-results" title="QuEra laser recovery experiment" note="Source: Anthropic and QuEra Computing. Experimental results. Bars represent the upper end of reported time ranges.">
      <p className="mb-2 text-xs font-medium text-[#565f53]">Reported recovery time</p>
      <div className="mb-5 space-y-3">
        <Bar label="Human specialist" detail="5–10 minutes" value={100} color={slate} />
        <Bar label="Previous automation software" detail="150 seconds" value={25} color={slate} />
        <Bar label="Claude-generated software" detail="0.9–14 seconds" value={14 / 6} color={sage} />
      </div>
      <Metrics items={[["Previous software success rate", "58%"], ["New software success rate", "99.3%"]]} />
    </Figure>
  );
}

export function IntegrationEconomics() {
  return (
    <Figure id="integration-economics" title="The economics of standardized integration" note="Source: Black Scarab. Illustrative architecture based on Anthropic's integration framework. Financial savings would depend on implementation complexity.">
      <div className="space-y-3">
        <Bar label="Traditional architecture · 5 × 20" detail="100 integrations" value={100} color={slate} />
        <Bar label="Standardized architecture · 5 + 20" detail="25 integrations" value={25} color={sage} />
      </div>
      <p className="mt-4 font-semibold">75% fewer theoretical integrations</p>
    </Figure>
  );
}

export function RoiScenario() {
  const inputs = [
    ["Production lines", "5"],
    ["Annual downtime per line", "100 hours"],
    ["Economic cost per downtime hour", "$1,500"],
    ["Expected downtime reduction", "20%"],
    ["Initial implementation cost", "$100,000"],
    ["Annual operating expenses", "$30,000"],
  ];
  return (
    <Figure id="roi-scenario" title="Industrial AI ROI scenario" note="Source: Black Scarab. Hypothetical assumptions, not demonstrated MHS performance or commercial pricing. Excludes taxes, financing and discounting.">
      <dl className="mb-5 divide-y divide-[#e5e8df] border-y border-[#e5e8df] text-xs leading-5 sm:text-sm">
        {inputs.map(([label, value]) => (
          <div key={label} className="flex items-baseline justify-between gap-3 py-2">
            <dt>{label}</dt><dd className="shrink-0 font-semibold tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mb-4 space-y-3">
        <Bar label="Annual gross benefit" detail="$150,000" value={100} color={slate} />
        <Bar label="Annual net benefit" detail="$120,000" value={80} color={sage} />
      </div>
      <Metrics items={[["Simple payback period", "10.0 months"], ["Annual net benefit / initial cost", "120%"]]} />
    </Figure>
  );
}

export function CostOfIntelligence() {
  return (
    <Figure id="cost-of-intelligence" title="The declining cost of intelligence" note="Source: Stanford HAI, 2025 AI Index Report. Based on comparable MMLU benchmark performance, not equivalent industrial capabilities.">
      <Metrics items={[["November 2022 · per million tokens", "$20.00"], ["October 2024 · per million tokens", "$0.07"]]} />
      <p className="mt-4 font-semibold">99.65% price decline</p>
    </Figure>
  );
}

const volumes = [1, 2, 5, 10, 20];
const scenarios = [
  { label: "Unchanged inference price", fraction: 1, color: "#374c41", dash: undefined },
  { label: "50% price reduction", fraction: 0.5, color: slate, dash: "7 3" },
  { label: "90% price reduction", fraction: 0.1, color: "#985737", dash: "2 3" },
];

export function InferenceSpending() {
  const consumptionTicks = [0, 5, 10, 15, 20];
  return (
    <Figure id="inference-spending" title="Inference spending as consumption grows" note="Source: Black Scarab. Illustrative inference spending relative to an initial spending level of 1x.">
      <p className="mb-2 text-xs font-medium text-[#565f53]">Spending relative to the initial level</p>
      <div className="grid grid-cols-[1.65rem_minmax(0,1fr)] gap-x-2">
        <div aria-hidden="true" className="flex flex-col justify-between py-0.5 text-right text-xs leading-none tabular-nums text-[#565f53]">
          {[20, 15, 10, 5, 0].map((value) => <span key={value}>{value}x</span>)}
        </div>
        <svg viewBox="-3 -4 106 108" preserveAspectRatio="none" className="block h-44 w-full sm:h-64" role="img" aria-label="At 20x consumption, spending is 20x at the original price, 10x after a 50% price cut, and 2x after a 90% price cut.">
          {[0, 25, 50, 75, 100].map((y) => <line key={y} x1="0" x2="100" y1={y} y2={y} stroke="#d8dfd3" strokeWidth="1" vectorEffect="non-scaling-stroke" />)}
          {scenarios.map(({ label, fraction, color, dash }) => (
            <polyline key={label} points={volumes.map((volume) => (volume * 5) + "," + (100 - volume * fraction * 5)).join(" ")} fill="none" stroke={color} strokeWidth="2.5" strokeDasharray={dash} vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        <div aria-hidden="true" className="relative col-start-2 mt-1 h-4 text-xs text-[#565f53]">
          {consumptionTicks.map((value) => (
            <span key={value} className="absolute -translate-x-1/2" style={{ left: (value * 5 + 3) / 106 * 100 + "%" }}>{value}x</span>
          ))}
        </div>
      </div>
      <p className="mt-1 text-center text-xs font-medium text-[#565f53]">AI consumption relative to the initial level</p>
      <ul aria-label="Price scenarios and spending at 20x consumption" className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs leading-4">
        {scenarios.map(({ label, fraction, color, dash }) => (
          <li key={label} className="flex items-center gap-1.5">
            <svg aria-hidden="true" width="22" height="8" className="shrink-0"><line x1="0" y1="4" x2="22" y2="4" stroke={color} strokeWidth="2.5" strokeDasharray={dash} /></svg>
            <span>{label} <strong className="tabular-nums">· {20 * fraction}x</strong></span>
          </li>
        ))}
      </ul>
    </Figure>
  );
}

export function ProjectCosts() {
  const projects = [
    { label: "Conventional project", engineering: 100, total: "$200,000" },
    { label: "AI-assisted project", engineering: 40, total: "$140,000" },
  ];
  return (
    <Figure id="project-costs" title="How cheaper integration could expand automation" note="Source: Black Scarab. Hypothetical project economics, not measured industry averages.">
      <div className="mb-5 space-y-4">
        {projects.map(({ label, engineering, total }) => (
          <div key={label}>
            <div className="flex flex-wrap justify-between gap-x-2 font-semibold">
              <p>{label}</p><p className="tabular-nums">{total}</p>
            </div>
            <div aria-hidden="true" className="mt-1.5 flex h-3 overflow-hidden rounded-full bg-[#e8ebe4]">
              <span className="h-full w-1/2" style={{ backgroundColor: slate }} />
              <span className="h-full" style={{ width: engineering / 2 + "%", backgroundColor: sage }} />
            </div>
            <p className="mt-1.5 flex flex-wrap gap-x-3 text-xs leading-5">
              <span><strong>$100k</strong> hardware</span>
              <span><strong>{"$" + engineering + "k"}</strong> integration and engineering</span>
              {engineering < 100 ? <span><strong>$60k</strong> saved</span> : null}
            </p>
          </div>
        ))}
      </div>
      <Metrics items={[["Project cost reduction", "30%"], ["Hardware price reduction", "0%"]]} />
    </Figure>
  );
}

export function Outlook() {
  const stages = [
    ["2027–28", "AI-assisted engineering", "Manufacturers experiment with diagnostics, equipment programming and process optimization. Reusable drivers begin to emerge.", "Accessible interfaces and successful research pilots."],
    ["2029–30", "AI-enabled factories", "Selected facilities introduce AI across multiple software systems and production processes. AI compatibility begins influencing equipment purchases.", "Commercial ROI, reliable integrations and validated operating procedures."],
    ["2031–35", "Programmable manufacturing capacity", "Advanced manufacturers make selected production capabilities accessible through AI-enabled platforms. New industrial services and business models emerge.", "Broad interoperability, commercial trust and standardized capacity information."],
  ];
  return (
    <Figure id="industrial-ai-outlook" title="The potential evolution of industrial AI" note="Source: Black Scarab forward-looking analysis. Not Anthropic's official roadmap.">
      <ol className="divide-y divide-[#e5e8df]">
        {stages.map(([years, headline, detail, requirement]) => (
          <li key={years} className="grid gap-1 py-3 first:pt-0 last:pb-0 sm:grid-cols-[5.25rem_minmax(0,1fr)] sm:gap-3">
            <p className="font-semibold tabular-nums text-[#52684e]">{years}</p>
            <div>
              <p className="font-semibold">{headline}</p>
              <p className="text-sm leading-5">{detail}</p>
              <p className="mt-1 text-xs leading-5 text-[#565f53]">Requires: {requirement}</p>
            </div>
          </li>
        ))}
      </ol>
    </Figure>
  );
}
