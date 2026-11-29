import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";

// Final manifesto text. docs/manifesto.md mirrors it — edit both together.

const opening = [
  "Artificial intelligence, along with years of efforts to democratize technology, has made the tool much more accessible than ever, in terms of both creation and consumption.",
  "Yet the real gap never lay in the tool itself. It lies in the knowledge to adopt it meaningfully, knowing where it fits in our own work and how to turn it into real value, and in the network of trusted people who already know how.",
  "Project X Vietnam is a youth-led organization that wants to address that gap and do good for Vietnamese communities, so that the young hustlers and the underserved parts of our society can turn what they believe in into value that lasts, with technology.",
];

const focusAreas = [
  "Providing access to our internal effort to centralize the building blocks of knowledge, network and opportunities, for young students at scale",
  "Supporting and partnering with tech companies so they can find promising talent",
  "Inviting experienced people in the industry to support and share their knowledge and guidance",
  "Thus, gradually turning this centralization effort into a shared approach, built and contributed to by both our internal team and the wider community",
  "Lastly, identifying high-potential young individuals to provide dedicated support to nurture and empower the next generation of tech leaders (hopefully)",
];

const techForGood = [
  "As mentioned above, the tool is now within almost everyone's reach. In theory, it should raise everyone's productivity and let anyone create value in more meaningful ways.",
  "However, in practice, this promise rarely goes beyond acknowledgement in the developing parts of the world, where what is missing is not the tool, but the knowledge and the trusted network to adopt it.",
  "This explains why we, as tech people, have been hyping up every single movement of AI within our own community, every new model, every new feature, every new way of working. Yet when we look at the non-tech people around us, the picture is surprisingly different: their overall productivity has only been able to adopt a small fraction of the value these technologies offer today.",
  "And when knowledge and network are concentrated in a group of people, mostly those of us working in tech, they come to act as the real means of production: whoever lacks them has to go through those who hold them. So they are sold as a service, advising, consulting and implementing how technology is adopted by the very non-tech people above. Once adopted, the client's labor becomes more productive and generates more surplus value. Part of it goes to the intermediary as profit, the rest is reinvested, and the accumulation of capital continues, larger with every cycle. That is how the outsourcing game has always worked. What has changed is who plays it: with artificial intelligence, it is no longer only large firms, but more and more individuals.",
  "But this intermediary only steps in when both sides can see surplus value that converts into money: a share of the profit for driving adoption on one side, and multiplied productivity on the other. So what about the value-driven parts of our society, those who carry the cultural, the artistic, the traditional, or who simply want to do good for their communities and their origins? Their values are non-materialistic, with no surplus value to capitalize, and thus no intermediary actively willing to step in. Who, then, gives them the chance to adopt such technologies and express their values more widely and more meaningfully?",
  "We believe those who are driven by these values can do far more than they do today. What they need is a partner who shares their values, one who bridges the gap without needing to turn it into another chance for capitalization.",
  "This is where we want to stand.",
  "With the base of young talent we have been building in the Summer Fellowship Program, we strongly believe we can make this feasible together with like-minded young people, with the goal of doing good, through end-to-end involvement in making something that lasts and brings value.",
];

// Break after the colon so the phrase "tech, for good, for Vietnam" stays together.
const titleContent = (
  <>
    <span className="block">The plan:</span> tech, for good, for Vietnam
  </>
);

const titleClass =
  "text-4xl font-normal leading-[1.12] tracking-[-0.025em] text-[#183253] [text-wrap:balance] md:text-5xl";
const bodyClass = "flex flex-col gap-6 text-base leading-[1.7] text-[#183253] md:text-lg";
const subheadingClass = "mt-8 text-[22px] font-medium leading-snug tracking-[-0.01em] text-[#183253]";

/** The full manifesto, used as the body of /manifesto. */
export function ManifestoArticle() {
  return (
    <article className="mx-auto max-w-[760px] px-6 pb-24 pt-36 md:pb-32 md:pt-44">
      <h1 className={titleClass}>{titleContent}</h1>
      <p className="mt-4 text-[15px] text-[#52617b]">Project X Vietnam</p>

      <div className={`mt-12 md:mt-14 ${bodyClass}`}>
        {opening.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}

        <h2 className={subheadingClass}>Where we started: the Summer Fellowship Program</h2>
        <p>
          Our first product is the Summer Fellowship Program, and we still run it every year. It was
          the first problem we chose to solve, and the one we felt closest to: the fragmentation of
          knowledge, network and opportunities, which poses a huge upfront cost of time and effort
          for the young and those taking their first steps into technology to navigate through.
        </p>
        <p>For the past 4 years, we have focused on following things:</p>
        <ol className="flex list-decimal flex-col gap-2.5 pl-6">
          {focusAreas.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
        <p>This is a long-run bet, especially the last point.</p>
        <p>
          Some may ask: does a summer program for a few dozen students really have that much of an
          impact on the Vietnamese tech ecosystem? Honestly, not much, at least not on its own. But
          that misses the point. SFP is where we learn, earn trust and build the trusted network we
          will need for everything that comes next.
        </p>

        <h2 className={subheadingClass}>Where we&apos;re going: Tech for Good</h2>
        {techForGood.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}

        <h2 className={subheadingClass}>Who we are</h2>
        <p>
          We are young and value-driven individuals from Vietnam, and we simply want to do good for
          our own nation with our love and passion for technology.
        </p>
      </div>
    </article>
  );
}

/** Short version for /about: the opening, then a link to /manifesto. */
export function ManifestoTeaser() {
  return (
    <section aria-labelledby="manifesto-teaser-title" className="border-y border-[#dbe5f6] bg-white">
      <Reveal className="mx-auto max-w-[760px] px-6 py-20 md:py-28">
        <h2 id="manifesto-teaser-title" className={titleClass}>
          {titleContent}
        </h2>
        <div className={`mt-10 md:mt-12 ${bodyClass}`}>
          {opening.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <Link
          href="/manifesto"
          className="mt-10 inline-flex min-h-11 items-center gap-2 text-base font-medium text-[#0E56FA] transition-colors duration-200 hover:text-[#0a44c8]"
        >
          Read our manifesto
          <ArrowRight className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
        </Link>
      </Reveal>
    </section>
  );
}
