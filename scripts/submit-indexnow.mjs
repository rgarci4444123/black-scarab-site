import { readFile } from "node:fs/promises";

const baseUrl = "https://www.blackscarab.ai";
const key = "1236d5c01b7fa121d6e83700200c5e67";
const requestedEntry = process.argv[2];
const [newsSource, insightsSource, palladyneSource, foxgloveSource, plusOneSource, antiochSource, physicalAiFundsSource, mexicoSource, manufacturingSeriesSource, manufacturingPlantSource, manufacturingMachinesSource, productManufacturingSource, factoryBuildersSource, manufacturingPlantDesignSource, industrialAutomationSource, physicalAiManufacturingSource, manufacturingPlantBuildSource, robotActuatorsSource, whatIsPhysicalAiSource, digitalTwinsSource, roboticsDataCollectionSource] = await Promise.all([
  readFile(new URL("../lib/news.ts", import.meta.url), "utf8"),
  readFile(new URL("../lib/case-studies.ts", import.meta.url), "utf8"),
  readFile(new URL("../lib/palladyne-ai.ts", import.meta.url), "utf8"),
  readFile(new URL("../lib/foxglove.ts", import.meta.url), "utf8"),
  readFile(new URL("../lib/plus-one-robotics.ts", import.meta.url), "utf8"),
  readFile(new URL("../lib/antioch.ts", import.meta.url), "utf8"),
  readFile(new URL("../lib/physical-ai-venture-funds.ts", import.meta.url), "utf8"),
  readFile(new URL("../lib/mexico-automation.ts", import.meta.url), "utf8"),
  readFile(new URL("../lib/manufacturing-physical-ai-series.ts", import.meta.url), "utf8"),
  readFile(new URL("../lib/manufacturing-plant-deep-dive.ts", import.meta.url), "utf8"),
  readFile(new URL("../lib/manufacturing-machines-guide.ts", import.meta.url), "utf8"),
  readFile(new URL("../lib/product-manufacturing-guide.ts", import.meta.url), "utf8"),
  readFile(new URL("../lib/factory-builders-guide.ts", import.meta.url), "utf8"),
  readFile(new URL("../lib/manufacturing-plant-design-guide.ts", import.meta.url), "utf8"),
  readFile(new URL("../lib/industrial-automation-guide.ts", import.meta.url), "utf8"),
  readFile(new URL("../lib/physical-ai-manufacturing-guide.ts", import.meta.url), "utf8"),
  readFile(new URL("../lib/manufacturing-plant-build-guide.ts", import.meta.url), "utf8"),
  readFile(new URL("../lib/robot-actuators.ts", import.meta.url), "utf8"),
  readFile(new URL("../lib/what-is-physical-ai.ts", import.meta.url), "utf8"),
  readFile(new URL("../lib/digital-twins.ts", import.meta.url), "utf8"),
  readFile(new URL("../lib/robotics-data-collection.ts", import.meta.url), "utf8"),
]);
const newsSlugs = Array.from(
  newsSource.matchAll(/"?slug"?:\s*"([^"]+)"/g),
  (match) => match[1],
);
const micro1Source = await readFile(new URL("../lib/micro1.ts", import.meta.url), "utf8");
const vibeSource = await readFile(new URL("../lib/vibe-manufacturing.ts", import.meta.url), "utf8");
const grittSource = await readFile(new URL("../lib/gritt-ai.ts", import.meta.url), "utf8");
const robotPoliciesSource = await readFile(new URL("../lib/robot-policies.ts", import.meta.url), "utf8");
const fccSource = await readFile(new URL("../lib/fcc-supply-chain.ts", import.meta.url), "utf8");
const roboticWeldingSource = await readFile(new URL("../lib/robotic-welding.ts", import.meta.url), "utf8");
const roboticPalletizersSource = await readFile(new URL("../lib/robotic-palletizers.ts", import.meta.url), "utf8");
const encordSource = await readFile(new URL("../lib/encord.ts", import.meta.url), "utf8");
const robotGuideArticle = JSON.parse(await readFile(new URL("../data/nvidia-robot-guide/article.json", import.meta.url), "utf8"));
const mhsSource = await readFile(new URL("../lib/model-hardware-standard.ts", import.meta.url), "utf8");
const insightSlugs = new Set(
  Array.from(
    `${mhsSource}\n${roboticWeldingSource}\n${encordSource}\n${fccSource}\n${roboticPalletizersSource}\n${micro1Source}\n${grittSource}\n${vibeSource}\n${robotPoliciesSource}`.matchAll(/"?slug"?:\s*"([^"]+)"/g),
    (match) => match[1],
  ).concat(Array.from(
    `${insightsSource}\n${palladyneSource}\n${foxgloveSource}\n${plusOneSource}\n${antiochSource}\n${physicalAiFundsSource}\n${mexicoSource}\n${manufacturingSeriesSource}\n${manufacturingPlantSource}\n${manufacturingMachinesSource}\n${productManufacturingSource}\n${factoryBuildersSource}\n${manufacturingPlantDesignSource}\n${industrialAutomationSource}\n${physicalAiManufacturingSource}\n${manufacturingPlantBuildSource}\n${robotActuatorsSource}\n${whatIsPhysicalAiSource}\n${digitalTwinsSource}\n${roboticsDataCollectionSource}`.matchAll(
      /"?slug"?:\s*"([^"]+)"/g,
    ),
    (match) => match[1],
  )),
);

insightSlugs.add(robotGuideArticle.slug);
const workforceSource = await readFile(new URL("../lib/physical-ai-workforce.ts", import.meta.url), "utf8");
const workforceSlug = workforceSource.match(/export const workforceSlug = "([^"]+)";/)?.[1];
if (workforceSlug) insightSlugs.add(workforceSlug);

function resolvePaths(entry) {
  if (!entry) {
    return newsSlugs[0]
      ? ["/news", `/news/${newsSlugs[0]}`]
      : [];
  }

  const normalized = entry.startsWith("/") ? entry : null;

  if (normalized === "/markets" || normalized?.startsWith("/markets/")) {
    return normalized === "/markets" ? [normalized] : ["/markets", normalized];
  }

  if (normalized?.startsWith("/news/")) {
    const slug = normalized.slice("/news/".length);
    return newsSlugs.includes(slug) ? ["/news", normalized] : [];
  }

  if (normalized?.startsWith("/insights/")) {
    const slug = normalized.slice("/insights/".length);
    return insightSlugs.has(slug) ? ["/insights", normalized] : [];
  }

  if (newsSlugs.includes(entry)) {
    return ["/news", `/news/${entry}`];
  }

  if (insightSlugs.has(entry)) {
    return ["/insights", `/insights/${entry}`];
  }

  return [];
}

const paths = resolvePaths(requestedEntry);

if (paths.length === 0) {
  throw new Error(
    `Unknown article: ${requestedEntry ?? "none"}. Pass a news slug, an insight slug, or a full article path.`,
  );
}

const urlList = paths.map((path) => `${baseUrl}${path}`);
const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: new URL(baseUrl).host,
    key,
    keyLocation: `${baseUrl}/${key}.txt`,
    urlList,
  }),
});

if (!response.ok) {
  const responseText = await response.text();
  throw new Error(`IndexNow returned ${response.status}: ${responseText}`);
}

console.log(`IndexNow accepted ${urlList.length} URLs with status ${response.status}.`);
