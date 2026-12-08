import type { ReactNode } from "react";
import { mhsSources, mhsWebsite } from "@/lib/model-hardware-standard";
import {
  CostOfIntelligence,
  FactoryStack,
  HardwareStandard,
  InferenceSpending,
  IntegrationEconomics,
  Outlook,
  ProjectCosts,
  QuEraResults,
  RoiScenario,
  UnifyingLayer,
} from "./figures";

const articleSections = {
  "fragmented-factory": "1. The fragmented factory",
  "model-hardware-standard": "2. Anthropic's Model Hardware Standard",
  "unifying-layer": "3. AI as the unifying layer",
  "competitive-landscape": "4. The competitive landscape",
  "industrial-ai-economics": "5. The economics of industrial AI",
  "what-needs-to-change": "6. What needs to change",
  "future-factory": "7. The factory of the future",
  "what-manufacturers-can-do": "8. What manufacturers can do today",
  conclusion: "Conclusion",
  sources: "Sources and further reading",
};

export function ModelHardwareStandardOutline() {
  return (
    <nav aria-labelledby="mhs-outline-label" className="h-fit rounded-[24px] border border-[#e8e4dc] bg-[#fffdfa] p-4 sm:p-6 lg:col-start-2 lg:row-start-1">
      <p id="mhs-outline-label" className="px-2 text-sm font-semibold text-[#263127]">In this article</p>
      <ul className="mt-2 grid sm:grid-cols-2 sm:gap-x-4 lg:grid-cols-1">
        {Object.entries(articleSections).filter(([id]) => id !== "sources").map(([id, title]) => (
          <li key={id}>
            <a href={"#" + id} className="flex min-h-10 items-center rounded-md px-2 py-1.5 text-sm leading-5 text-[#40563e] hover:bg-[#eef2e9] hover:underline focus-visible:outline-2 focus-visible:outline-[#526147]">
              {title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function ArticleSection({ id, children }: { id: keyof typeof articleSections; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-8">
      <h2 className="mb-4 text-2xl font-semibold tracking-tight text-[#171b18] md:text-3xl">{articleSections[id]}</h2>
      <div className="space-y-5">{children}</div>
    </section>
  );
}

function Subheading({ children }: { children: ReactNode }) {
  return <h3 className="pt-3 text-xl font-semibold tracking-tight text-[#171b18] md:text-2xl">{children}</h3>;
}

function ArticleTable({ columns, rows, label, note }: {
  columns: string[];
  rows: ReactNode[][];
  label: string;
  note?: string;
}) {
  return (
    <div className="my-7">
      <table aria-label={label} className="w-full table-fixed border-collapse text-left text-xs leading-5 text-[#373f38] sm:text-sm sm:leading-6">
        {columns.length === 3 ? <colgroup><col className="w-[27%]" /><col className="w-[31%]" /><col /></colgroup> : null}
        <thead className="border-b border-[#d8ded2] bg-[#f1f3ed] text-[#253127]">
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col" className="px-2 py-2.5 text-left font-semibold wrap-break-word sm:px-3">{column}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#ecece4]">
          {rows.map(([heading, ...cells], index) => (
            <tr key={index}>
              <th scope="row" className="px-2 py-2.5 align-top font-medium wrap-break-word sm:px-3">{heading}</th>
              {cells.map((cell, column) => (
                <td key={columns[column + 1]} className="px-2 py-2.5 align-top wrap-break-word sm:px-3">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {note ? <p className="mt-3 text-xs leading-5 text-[#60695d]">{note}</p> : null}
    </div>
  );
}

export default function ModelHardwareStandardArticle() {
  return (
    <div data-mhs-body className="space-y-11 text-base leading-8 text-[#4b5563] md:text-lg">
      <div className="space-y-5">
        <p>For decades, manufacturers have invested in machines that can perform increasingly complex tasks. Robots assemble vehicles, CNC machines produce precision components and vision systems inspect products at speeds that humans cannot match.</p>
        <p>Yet introducing AI across an entire manufacturing facility remains difficult.</p>
        <p>In August 2026, Anthropic introduced the Model Hardware Standard (MHS), an initiative designed to give AI models a common way to interact with physical equipment.</p>
        <p>Its success could have implications far beyond factory automation. It could change how manufacturers purchase equipment, how engineers develop software, how much computing power factories consume and how companies access manufacturing capacity.</p>
      </div>

      <ArticleSection id="fragmented-factory">
        <p>Manufacturing has undergone several waves of automation over the past 60 years. PLCs changed how machines were controlled. Industrial robots automated repetitive physical tasks. ERP and MES platforms gave manufacturers greater control over inventory, production planning and operations.</p>
        <p>Yet much of this infrastructure remains fragmented.</p>
        <p>A single automotive plant might operate FANUC robots, Siemens PLCs, Cognex vision systems and SAP software. Some equipment may have been installed last year, while other machines have been running for more than two decades.</p>
        <p>Each system serves a purpose, but connecting them often requires specialized engineering.</p>
        <p>{"Consider Northfield Assembly, a fictional manufacturing facility introduced in Anthropic's "}<em>Claude for Manufacturing</em>{" presentation. When a production line underperforms, identifying the cause may require reviewing equipment alarms, inspection results, maintenance records and production data across several systems."}</p>
        <p>Experienced employees often provide the knowledge needed to connect these pieces of information.</p>
        <FactoryStack />
        <p>Introducing AI into this environment presents a new challenge. Giving an AI model access to production records is one thing. Giving it the ability to understand, coordinate and safely operate equipment from different manufacturers is another.</p>
        <p>This raises an important question: how much more manufacturing activity could be automated if connecting machines, software and AI became significantly cheaper?</p>
      </ArticleSection>

      <ArticleSection id="model-hardware-standard">
        <p>In November 2024, Anthropic introduced the Model Context Protocol (MCP), a common way for AI models to connect with external software, tools and data.</p>
        <p>On August 27, 2026, the company extended this idea to physical equipment with the announcement of MHS.</p>
        <p>The initiative began as a collaboration between Anthropic and HHMI Janelia Research Campus. Researchers needed a better way to coordinate scientific instruments from different manufacturers. What began as an effort to improve scientific research could eventually have much broader applications in manufacturing.</p>
        <p>At the center of MHS is a standardized hardware driver. It connects to a machine through its existing programming interface and describes what the machine can do, what information it can provide and what operating restrictions apply.</p>
        <p>{"Anthropic's manufacturing presentation describes four basic types of interaction."}</p>
        <ArticleTable label="Four types of interaction" columns={["Interaction", "Function", "Manufacturing example"]} rows={[
          ["Read", "Retrieve information", "Check machine temperature"],
          ["Set", "Adjust a parameter", "Modify an approved setting"],
          ["Run", "Execute an operation", "Start an inspection routine"],
          ["Events", "Receive notifications", "Detect the end of a production cycle"],
        ]} />
        <HardwareStandard />
        <p>Importantly, MHS is not designed to replace existing industrial protocols. Machines can retain their controllers, operating logic and safety systems.</p>
        <p>The standard is also model-agnostic. Although Anthropic is developing it, other AI models could use it through compatible implementations.</p>
        <p>Another important feature is that AI does not need to remain involved in every machine operation. It can develop a program that runs independently on conventional computing hardware.</p>
        <p>Anthropic is testing MHS with partners across science, robotics and manufacturing before its planned open-source release. Early participants include Universal Robots, Doosan Robotics, AWS, Danaher, Automata and Tecan.</p>
      </ArticleSection>

      <ArticleSection id="unifying-layer">
        <p>Imagine a plant manager at Northfield Assembly asking Claude why the facility missed its production target last night.</p>
        <p>With access to the appropriate systems, Claude could review production records, machine alarms, inspection results and maintenance logs. It could investigate the cause of the interruption and recommend a solution.</p>
        <p>If given additional permissions, it could potentially execute an approved recovery procedure and monitor the results.</p>
        <p>This is where MCP and MHS could work together. AI could access business software, operational information and physical equipment through a common intelligence layer.</p>
        <UnifyingLayer />
        <p>Although Northfield Assembly is fictional, early experiments with MHS offer a glimpse of what could be possible.</p>

        <Subheading>The QuEra experiment</Subheading>
        <p>QuEra Computing builds quantum computers that rely on lasers operating at extremely precise frequencies. When a laser loses its target frequency, recovering it can take an experienced specialist between five and ten minutes.</p>
        <p>QuEra previously spent several months developing software to automate this process. The software took approximately 150 seconds per attempt and succeeded only 58% of the time.</p>
        <p>Using MHS, Claude conducted experiments on a dedicated test system and developed a new recovery program. The program achieved a 99.3% success rate.</p>
        <QuEraResults />
        <p>Perhaps the most interesting result is that the new program does not require Claude to operate. Once developed and validated, it runs independently without consuming additional AI inference.</p>
        <p>Other experiments have also shown promising results. Carnegie Mellon University reported completing certain biological experiments approximately three times faster. At HHMI Janelia, researchers connected microscopy equipment that previously relied on seven separate vendor programs.</p>

        <Subheading>Potential manufacturing applications</Subheading>
        <ArticleTable label="Potential manufacturing applications" columns={["Industry", "Potential application"]} rows={[
          ["Automotive", "Investigate recurring robotic welding failures."],
          ["Precision machining", "Analyze tool wear and machining performance."],
          ["Electronics", "Correlate defects with production conditions."],
          ["Food and beverage", "Identify sources of waste and inconsistent filling."],
          ["Plastics", "Improve changeovers and process consistency."],
          ["Pharmaceuticals", "Coordinate laboratory equipment and experiments."],
        ]} />
        <p>Imagine a manufacturer operating 20 facilities around the world. Instead of having engineers at each facility independently solve similar equipment problems, the company could develop, validate and distribute solutions across compatible production lines.</p>
        <p>The economic value of AI may ultimately come from its ability to solve problems once and apply those solutions repeatedly.</p>
      </ArticleSection>

      <ArticleSection id="competitive-landscape">
        <p>Anthropic is not entering an empty market. Established industrial automation companies are already developing their own solutions for introducing AI into manufacturing.</p>
        <p>Siemens has outlined an architecture that connects industrial equipment to models from Anthropic, OpenAI and Google. Its Industrial AI Orchestration Layer is designed to evaluate AI-generated instructions against machine conditions, permissions and plant rules before they reach a PLC.</p>
        <p>In October 2026, Rockwell Automation announced FactoryTalk Conductor, a platform designed to coordinate AI agents across industrial engineering and automation workflows. Commercial availability is planned for the first quarter of 2027.</p>
        <p>The distinction is that Anthropic is developing a common hardware standard rather than a complete industrial automation platform. MHS could complement many existing industrial solutions.</p>

        <Subheading>Does Anthropic need equipment manufacturers to participate?</Subheading>
        <p>Consider a manufacturer operating CNC machines equipped with FANUC controllers. FANUC already offers its FOCAS API, which provides software access to compatible CNC systems.</p>
        <p>An independent systems integrator could potentially develop an MHS driver using this interface without FANUC formally adopting the standard. This would depend on equipment capabilities, software licenses and access permissions.</p>
        <p>Similarly, existing SAP APIs could provide access to authorized business information without SAP needing to participate directly in MHS.</p>
        <p>This creates several possible paths for adoption.</p>
        <ArticleTable label="Possible paths for adoption" columns={["Pathway", "How MHS could expand"]} rows={[
          ["Anthropic-led", "Anthropic develops reference drivers for popular equipment."],
          ["Customer-led", "Manufacturers develop integrations for their own machinery."],
          ["Developer-led", "Independent developers build reusable driver libraries."],
          ["OEM-led", "Equipment manufacturers introduce official support."],
          ["Consortium-led", "Industry participants jointly develop and maintain the standard."],
        ]} />
        <p>These pathways could develop simultaneously.</p>

        <Subheading>From research preview to industry standard</Subheading>
        <p>{"Anthropic has already followed a similar path with MCP. In December 2025, it contributed MCP to the Linux Foundation's Agentic AI Foundation. By that point, Anthropic reported more than 10,000 active public MCP servers."}</p>
        <p>MHS could eventually follow a similar path, potentially involving established industrial organizations such as the OPC Foundation. However, a consortium is not a prerequisite for commercial adoption.</p>
        <p>Smaller equipment manufacturers may have a particularly strong incentive to support MHS. Making their machines easier to integrate could help them compete against established brands.</p>
        <p>Over time, factory owners could begin requesting AI compatibility when purchasing equipment.</p>
        <p>Anthropic may not need to convince every equipment manufacturer to adopt MHS. It may simply need to create enough customer demand that supporting the standard becomes commercially advantageous.</p>
      </ArticleSection>

      <ArticleSection id="industrial-ai-economics">
        <p>The adoption of industrial AI will ultimately depend on whether it makes financial sense for manufacturers.</p>
        <p>One of the largest opportunities lies in reducing integration costs. Anthropic describes this as moving from an N × M architecture to an N + M architecture.</p>
        <p>Consider a manufacturer connecting five software applications to 20 equipment interfaces. If each application requires a separate connection to each interface, the manufacturer could need 100 integrations. Under a common standard, that number could theoretically fall to 25.</p>
        <IntegrationEconomics />
        <p>Lower integration costs could make automation accessible to manufacturers that previously struggled to justify the investment.</p>

        <Subheading>Building the business case</Subheading>
        <p>Consider a facility with five production lines, each experiencing 100 hours of unplanned downtime annually. Assuming each hour of downtime costs $1,500, reducing downtime by 20% would generate $150,000 in annual gross economic benefits.</p>
        <RoiScenario />
        <p>Downtime is only one source of economic value. Manufacturers could also benefit from lower scrap rates, faster changeovers, improved energy efficiency and fewer engineering hours spent solving recurring problems.</p>

        <Subheading>The cost of industrial intelligence</Subheading>
        <p>{"According to Stanford's 2025 AI Index Report, the cost of using an AI model with performance comparable to GPT-3.5 on a common language benchmark fell from $20 per million tokens in November 2022 to $0.07 in October 2024."}</p>
        <CostOfIntelligence />
        <p>For a factory operating 100 connected machines, annual inference spending could vary significantly depending on how frequently AI assistance is required.</p>
        <ArticleTable label="Annual inference spending" columns={["AI requests per machine per day", "Annual inference spending"]} rows={[
          ["10", "$12,000"],
          ["50", "$60,000"],
          ["100", "$120,000"],
          ["500", "$600,000"],
        ]} note="Source: Black Scarab estimates. Assumes $0.04 per request and 300 operating days annually. Excludes additional infrastructure and integration costs." />
        <p>However, as the QuEra experiment demonstrated, machines do not necessarily require AI inference every time they perform an operation.</p>
        <p>AI could develop software that runs independently. Smaller local models could handle routine tasks, while frontier models address more complex problems.</p>
        <p>This makes industrial compute demand particularly interesting.</p>
        <p>If inference prices decline by 90%, but industrial AI consumption increases twentyfold, total inference spending would still double.</p>
        <InferenceSpending />
        <p>This is related to the Jevons paradox: making a resource cheaper can encourage greater consumption.</p>
        <p>Growing industrial demand could create additional opportunities for semiconductor manufacturers, cloud providers and industrial edge computing companies. Limited chip supply, electricity availability and data center capacity could also influence the price of industrial intelligence.</p>
        <p>For Anthropic, the opportunity may be less about charging for every machine operation and more about becoming a tool that manufacturers continuously use to solve engineering and operational problems.</p>
      </ArticleSection>

      <ArticleSection id="what-needs-to-change">
        <p>Giving AI access to a machine does not necessarily mean it understands how to operate it safely.</p>
        <p>{"During Anthropic's collaboration with Genentech, Claude encountered problems caused by foaming in protein samples. Researchers had to help Claude recognize that it was dealing with a physical problem rather than a software error."}</p>
        <p>This highlights an important limitation of current AI models. Their understanding of the physical world is still developing.</p>
        <p>{"Anthropic's manufacturing presentation approaches physical safety through three categories."}</p>
        <ArticleTable label="Physical safety categories" columns={["Safety category", "Primary concern"]} rows={[
          ["Equipment", "Could AI damage the machine?"],
          ["Environment", "Could its actions endanger workers or surrounding equipment?"],
          ["Intent", "Could an authorized instruction produce an unsafe outcome?"],
        ]} />
        <p>Manufacturers will need to define what AI can access, which operations it can perform and when human approval is required. Existing safety controllers, emergency stops and interlocks should remain independent of AI reasoning.</p>
        <p>Cybersecurity is equally important. Connecting AI to enterprise software and physical equipment creates additional security risks. Network segmentation, restricted access and operational monitoring will remain essential.</p>
        <p>Beyond safety, several developments could accelerate commercial adoption.</p>
        <ArticleTable label="Requirements for commercial adoption" columns={["Requirement", "What needs to improve"]} rows={[
          ["Equipment accessibility", "More documented programming interfaces"],
          ["Driver availability", "Reusable and maintained driver libraries"],
          ["Physical reasoning", "Better understanding of machines and materials"],
          ["Accountability", "Clear liability and validation practices"],
          ["Commercial viability", "Documented production-scale returns"],
          ["Computing infrastructure", "Affordable and reliable inference"],
        ]} />
        <p>We expect monitoring and diagnostics to become common before autonomous equipment operation.</p>
        <p>AI will likely gain responsibilities gradually. It will first observe, then recommend and eventually execute selected operations as its reliability is demonstrated.</p>
        <p>Manufacturers do not need to achieve full autonomy to generate meaningful economic returns.</p>
      </ArticleSection>

      <ArticleSection id="future-factory">
        <p>Imagine returning to Northfield Assembly in 2030. Much of the equipment installed today is still operating. The difference is how the facility is managed.</p>
        <p>A customer places an order for 10,000 components. AI reviews material availability, machine capacity, existing orders and maintenance schedules. It recommends a production plan and identifies potential delays before manufacturing begins.</p>
        <p>During production, inspection systems detect an increase in defective components. AI investigates the relationship between machine settings, material batches and inspection results. It recommends an adjustment for an engineer to review.</p>
        <p>Overnight, approved automation programs continue running while AI monitors selected operations and escalates problems that require human intervention.</p>
        <p>The factory does not necessarily employ fewer engineers. However, those engineers can spend more time improving production and less time investigating recurring problems.</p>

        <Subheading>When cheaper software increases hardware demand</Subheading>
        <p>One of the more interesting consequences of industrial AI could be an increase in demand for conventional manufacturing equipment.</p>
        <p>Consider an automation project costing $200,000. Half of that investment goes toward hardware and the other half toward integration, programming and commissioning.</p>
        <p>If AI reduces the latter costs by 60%, the entire project becomes 30% cheaper without any reduction in hardware prices.</p>
        <ProjectCosts />
        <p>Projects that previously failed to meet investment requirements could become economically viable. Smaller manufacturers could begin automating processes that were previously too expensive.</p>
        <p>Systems integrators could also benefit. If revenue per project falls by 60%, but the number of projects triples, total revenue would still increase by 20%, assuming the integrator captures the same share of projects.</p>
        <p>The companies selling robots, sensors, controllers and machine tools could therefore become some of the largest beneficiaries of cheaper industrial software.</p>
        <p>Over time, this could also influence where products are manufactured. As automation reduces the importance of labor costs in selected industries, manufacturing closer to customers could become more attractive.</p>

        <Subheading>From programmable machines to programmable factories</Subheading>
        <p>Today, a company looking to manufacture a component must identify suppliers, communicate technical requirements, request quotes and negotiate delivery schedules.</p>
        <p>By 2035, an AI agent could potentially evaluate the capabilities and available capacity of multiple manufacturing facilities. It could coordinate production across several suppliers and monitor progress through connected systems.</p>
        <p>Manufacturers could compete not only on price and quality but also on how easily customers can access their production capabilities.</p>
        <p>This would require more than MHS. Manufacturers would need standardized ways to communicate capacity, pricing, quality requirements and delivery commitments. Commercial agreements and payment systems would also need to support these transactions.</p>
        <p>Nevertheless, standardized equipment access could provide one of the foundations for this future.</p>

        <Subheading>{"Black Scarab's outlook"}</Subheading>
        <p>We expect industrial AI to develop unevenly over the next several years.</p>
        <Outlook />
        <p>Our base case is not a world of fully autonomous factories. It is a world where manufacturers gradually give AI greater responsibilities as its reliability improves and its economic benefits become clearer.</p>
        <p>If equipment interfaces remain restricted and implementation costs remain high, industrial AI may remain concentrated among large manufacturers.</p>
        <p>If interoperability develops faster than expected, advanced automation could become accessible to a much broader segment of the manufacturing economy.</p>
      </ArticleSection>

      <ArticleSection id="what-manufacturers-can-do">
        <p>Manufacturers interested in industrial AI do not need to wait for MHS to become commercially available.</p>
        <p>A good starting point is identifying recurring operational problems that require significant engineering time or human intervention. Understanding the cost of these problems, the equipment involved and its communication interfaces can help identify promising applications for AI.</p>
        <p>Companies should also consider equipment accessibility when making new capital investments. A machine purchased today could remain operational for another 20 years. Its ability to communicate with future software and AI systems may become increasingly valuable.</p>

        <Subheading>{"Participating in Anthropic's research preview"}</Subheading>
        <p>Anthropic is inviting organizations across science and industry to participate in its MHS research preview. Access is application-based, and the program will help develop safety evaluations and operating practices before the planned open-source release.</p>
        <p>Manufacturers interested in applying should consider preparing the following information:</p>
        <ul className="list-disc space-y-1 pl-6">
          <li>A specific operational problem they want to solve.</li>
          <li>The equipment and software involved.</li>
          <li>Available programming interfaces.</li>
          <li>Expected economic or operational benefits.</li>
          <li>Internal engineering resources and safety requirements.</li>
        </ul>
        <aside className="rounded-2xl border border-[#dce3d7] bg-[#f3f5ef] p-4 text-sm leading-6 sm:p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h4 className="font-semibold text-[#263127]">Model Hardware Standard</h4>
            <span className="rounded-full bg-[#e4eadd] px-2.5 text-xs font-medium text-[#495541]">Research preview</span>
          </div>
          <p className="mt-1 text-xs text-[#586154]">Anthropic and HHMI Janelia Research Campus</p>
          <p className="mt-3">Manufacturers and research organizations can submit their interest through the official MHS website.</p>
          <a href={mhsWebsite} target="_blank" rel="noreferrer" className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[#28372c] px-4 text-center font-semibold text-white hover:bg-[#3c503e]">
            Apply for research preview access<span className="ml-2" aria-hidden="true">↗</span>
          </a>
          <p className="mt-2 text-xs text-[#586154]">{"Select \"Apply for access\" on the official website. Participation is subject to acceptance."}</p>
        </aside>
        <p>For manufacturers that prefer to wait, the most important developments to monitor are the public release of MHS, equipment driver availability, commercial manufacturing case studies and documented implementation costs.</p>
      </ArticleSection>

      <ArticleSection id="conclusion">
        <p>For much of industrial history, improving manufacturing capabilities has required investments in new machinery, specialized software and engineering expertise.</p>
        <p>AI introduces another possibility: improving what manufacturers can accomplish with the equipment they already own.</p>
        <p>If common hardware interfaces become widely adopted, manufacturers could develop automation more quickly, transfer knowledge between facilities and introduce intelligence into processes that were previously too expensive to automate.</p>
        <p>{"Whether Anthropic's Model Hardware Standard becomes the dominant standard or another technology takes its place, the underlying opportunity remains the same."}</p>
        <p>The next generation of intelligent factories may be built, in large part, using the machines that are already on the factory floor.</p>
      </ArticleSection>

      <ArticleSection id="sources">
        <ArticleTable label="Sources and further reading" columns={["Source", "Research contribution"]} rows={mhsSources.map(({ label, italicTitle, url, contribution }) => [
          <a key={url} href={url} target="_blank" rel="noreferrer" className="text-[#40563e] underline decoration-[#a2af9b] underline-offset-4 hover:text-[#192d1e]">
            {italicTitle ? <>Anthropic — <em>{italicTitle}</em></> : label}
          </a>,
          contribution,
        ])} />
      </ArticleSection>
    </div>
  );
}
