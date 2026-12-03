import Image from "next/image";
import { stateNames, type ShopPreview, type StoryAnswer } from "../shop-intake";
import styles from "./shop-feature.module.css";

const list = new Intl.ListFormat("en", { type: "conjunction" });
const founderTopics = ["trade", "start", "first-job", "specialty", "skill", "business"];
const shopTopics = ["favorite", "hard-job", "machine", "project", "walkthrough", "detail", "rethink"];
const customerTopics = ["fit", "nearby", "customer", "design", "repeat", "next", "quote"];

function InterviewAnswers({ answers }: { answers: StoryAnswer[] }) {
  return answers.map(({ id, question, answer }) => (
    <div key={id} className={styles.interviewAnswer}>
      <h4>{question}</h4>
      <p>{answer}</p>
    </div>
  ));
}

export default function ShopArticle({ preview }: { preview: ShopPreview }) {
  const { company, founder, answers } = preview;
  const image = company.image;
  const photo = image?.upload || (image?.file && `/images/precision-manufacturing/companies/${image.file}`);
  const byline = [founder && answers.length > 0 ? `Interview with ${founder}` : "", company.sample ? "Fictional example" : ""].filter(Boolean).join(" · ");
  const { city, state } = company.locations[0];
  const answerById = new Map(answers.map((answer) => [answer.id, answer]));
  const selectAnswers = (ids: string[]) => ids.flatMap((id) => answerById.get(id) ?? []);
  const background = selectAnswers(founderTopics);
  const shopFloor = selectAnswers(shopTopics);
  const customers = selectAnswers(customerTopics);
  const custom = answers.filter(({ id }) => id.startsWith("custom-"));
  const files = company.specifications["Accepted file formats"];
  const founded = company.specifications["Year founded"];
  const industries = company.industries.flatMap((industry) => industry === "Industrial"
    ? ["industrial manufacturing"]
    : industry.toLowerCase().split(" / ").map((part) => part.replace(" & ", " and ")));
  const volume = [...(company.prototypeFriendly ? ["prototype"] : []), ...company.orderSizes.map((entry) => entry.toLowerCase())];
  const processes = company.processes.map((process) => /^(CNC |Swiss )/.test(process)
    ? process
    : process.replace(/^./, (character) => character.toLowerCase()));
  const market = industries.length ? `customers in ${list.format(industries)}` : "";
  const business = volume.length
    ? `takes on ${list.format(volume)} work${market ? ` for ${market}` : ""}`
    : market ? `serves ${market}` : "";

  return (
    <article className={styles.article} id="article" aria-labelledby="shop-article-title">
      <p className={styles.eyebrow}>Featured Shops</p>
      <h2 id="shop-article-title">Inside {company.name}</h2>
      <p className={styles.articleDeck}>
        A shop in {city}, {stateNames[state] ?? state}, offering {list.format(processes)}.
      </p>
      {byline && <p className={styles.articleByline}>{byline}</p>}
      {image && photo && (
        <figure className={styles.articleHero}>
          <Image src={photo} alt={image.alt} unoptimized={Boolean(image.upload)} fill sizes="(min-width: 1050px) 700px, 94vw" />
        </figure>
      )}
      <div className={styles.articleBody}>
        {(founded || business) && (
          <p>
            {founded && `${company.name} opened in ${founded}.`}
            {business && `${founded ? " The shop" : company.name} ${business}.`}
          </p>
        )}
        {background.length > 0 && (
          <section>
            <h3>How the shop started</h3>
            <InterviewAnswers answers={background} />
          </section>
        )}
        {(Boolean(company.partTypes?.length) || company.materials.length > 0 || shopFloor.length > 0) && (
          <section>
            <h3>What the shop makes</h3>
            {company.partTypes?.length ? <p>Typical part types include {list.format(company.partTypes.map((type) => type.toLowerCase()))}.</p> : null}
            {company.materials.length > 0 && <p>Materials include {list.format(company.materials.map((material) => material.toLowerCase()))}.</p>}
            <InterviewAnswers answers={shopFloor} />
          </section>
        )}
        {custom.length > 0 && (
          <section>
            <h3>From the shop</h3>
            <InterviewAnswers answers={custom} />
          </section>
        )}
        <section>
          <h3>Working with the shop</h3>
          <InterviewAnswers answers={customers} />
          {files && <p>Accepted files include {files}.</p>}
          {company.leadTimeBucket && <p>The shop reports a lead time of {company.leadTimeBucket}.</p>}
          {!company.sample && <p>{company.quoteMethod}</p>}
        </section>
        {!company.sample && <p className={styles.articleCredit}>Information provided by the shop.</p>}
      </div>
    </article>
  );
}
