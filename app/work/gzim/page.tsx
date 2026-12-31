import PageHead from "@/components/PageHead";
import Frame from "@/components/Frame";
import EndCta from "@/components/EndCta";
import Markers from "@/components/Markers";
import WorkPager from "@/components/WorkPager";
import LayerStepper from "@/components/LayerStepper";
import TakeLoop from "@/components/TakeLoop";
import Breakdown from "@/components/Breakdown";
import JsonLd from "@/components/JsonLd";
import { END_MARKERS } from "@/lib/markers";
import { pageMeta, workJsonLd } from "@/lib/seo";
import {
  gzimEdit,
  gzimFails,
  gzimFamily,
  gzimFlats,
  gzimHallway,
  gzimKinds,
  gzimLead,
  gzimMakingOf,
  gzimOdd,
  gzimProject as p,
  gzimRepeats,
  gzimScale,
  gzimScenes,
  gzimSheet,
  gzimShots,
  gzimStills,
  gzimStrip,
  gzimSuits,
  gzimWall,
} from "@/lib/gzim";
import "@/app/case-study/[id]/page.css";
import "@/app/work/sola/page.css";
import "@/app/work/jaffy/page.css";
import "./page.css";

export const metadata = pageMeta({
  title: "V01 — Gzim, hajde pak! for Wish By Tech",
  description: p.summary,
  path: p.href,
  image: p.hero_url,
  imageAlt: "Gëzim in a blue tuxedo stands up from the sofa while a second Gëzim stays sitting",
});

const i = (n: number) => ({ "--i": n }) as React.CSSProperties;

export default function GzimPage() {
  return (
    <main data-v data-page="case">
      <JsonLd
        data={workJsonLd({
          title: p.title,
          summary: p.summary,
          href: p.href,
          image: p.hero_url,
          year: p.year,
          category: p.category,
          role: p.role,
          client: p.client,
        })}
      />
      <PageHead
        crumbs={[{ label: "V01", href: "/" }, { label: "Work", href: "/work" }, { label: p.title }]}
        title={p.title}
        lede={p.summary}
        meta={
          <>
            <span>{p.category}</span><span aria-hidden="true">/</span>
            <span>AI / VFX</span><span aria-hidden="true">/</span>
            <strong>{p.year}</strong>
          </>
        }
      />

      <section className="v-straddle" aria-label="The film">
        <div className="v-wrap">
          <div className="v-reel-head">
            <span className="v-tag v-tag--lime">The film</span>
            <span className="v-tag">1:19 / in Albanian, sound on</span>
          </div>
          <Frame>
            <video src={p.video_url} poster={p.hero_url} controls playsInline preload="none" aria-label="Gzim, hajde pak!, the full film" />
          </Frame>
        </div>
      </section>

      <div className="v-wrap v-case-facts">
        <dl className="v-facts v-facts--dark">
          <div><dt>Client</dt><dd>{p.client}</dd></div>
          <div><dt>Length</dt><dd>79 seconds</dd></div>
          <div><dt>Year</dt><dd>{p.year}</dd></div>
          <div><dt>Role</dt><dd>{p.role}</dd></div>
        </dl>
      </div>

      <section className="v-sec v-sec--white">
        <div className="v-wrap">
          <div className="v-tag v-tag--ink v-sec__tag" data-reveal>01 / Overview</div>
          <h2 className="v-h2 v-case-headline" data-reveal style={i(1)}>{p.headline}</h2>
          <div className="v-split v-case-intro">
            <p className="v-split__a v-case-lead" data-reveal>{p.overview}</p>
            <div className="v-split__a v-case-brief" data-reveal style={i(1)}>
              <h3 className="v-tag v-tag--ink">The brief</h3>
              <p>{p.brief}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="v-sec">
        <div className="v-wrap">
          <div className="v-case-frames-head v-sec__tag" data-reveal>
            <h2 className="v-tag">02 / Takes, tests and failures</h2>
            <span className="v-tag v-tag--lime">{gzimMakingOf.runtime} / sound on</span>
          </div>
          <p className="v-case-approach" data-reveal style={i(1)}>{p.approach}</p>
          <div className="jaffy-gap">
            <Frame>
              <video
                src={gzimMakingOf.src}
                poster={gzimMakingOf.poster}
                controls
                playsInline
                preload="none"
                aria-label="How Gzim, hajde pak! was made: takes, tests and failures"
              />
            </Frame>
          </div>
          <Breakdown lines={p.breakdown} />
        </div>
      </section>

      <section className="v-sec v-sec--white">
        <div className="v-wrap">
          <div className="v-tag v-tag--ink v-sec__tag" data-reveal>03 / Finding Gëzim</div>
          <p className="v-case-approach" data-reveal style={i(1)}>
            He started as a normal boy in a hoodie. Too normal, so we kept going.
          </p>
          <div className="gzim-stack jaffy-gap">
            {gzimLead.map((g) => (
              <figure key={g.src} data-reveal>
                <img src={g.src} alt={g.alt} loading="lazy" />
                <figcaption>{g.caption}</figcaption>
              </figure>
            ))}
            <div className="gzim-pair">
              {gzimSuits.map((g, n) => (
                <figure key={g.src} data-reveal style={i(n)}>
                  <img src={g.src} alt={g.alt} loading="lazy" />
                  <figcaption>{g.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
          <p className="v-case-approach jaffy-gap" data-reveal>
            One sheet fixed his face, his hair and his suit. Then the rest of the family got theirs, and Dreni got a second one with a bag on his head.
          </p>
          <div className="jaffy-sheets jaffy-gap">
            <img src={gzimSheet} alt="Gëzim close up, from the front and from the back" loading="lazy" data-reveal />
            <img src={gzimFamily} alt="Portraits of Mum, Dad, Uncle, Grandpa, Ardi, Era, Dreni, and Dreni with a paper bag on his head" loading="lazy" data-reveal />
          </div>
        </div>
      </section>

      <section className="v-sec">
        <div className="v-wrap">
          <div className="v-tag v-sec__tag" data-reveal>04 / Finding the flat</div>
          <p className="v-case-approach" data-reveal style={i(1)}>
            It had to look like a flat you have already been in, with lace on the sofa.
          </p>
          <div className="gzim-flats jaffy-gap">
            {gzimFlats.map((g, n) => (
              <figure key={g.src} data-reveal style={i(n % 2)}>
                <img src={g.src} alt={g.alt} loading="lazy" />
                <figcaption>{g.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="v-sec v-sec--tight-top">
        <div className="v-wrap">
          <div className="v-case-frames-head v-sec__tag" data-reveal>
            <h2 className="v-tag">05 / From boxes to film</h2>
            <span className="v-tag v-tag--lime">Pick a step</span>
          </div>
          <div className="sola-wipes">
            {gzimScenes.map((s) => (
              <LayerStepper key={s.id} title={s.title} craft={s.craft} layers={s.layers} />
            ))}
          </div>
        </div>
      </section>

      <section className="v-sec v-sec--blue" aria-label="Idea">
        <Markers points={END_MARKERS} />
        <div className="v-wrap" style={{ position: "relative" }}>
          <p className="v-case-pull" data-reveal>{p.pull}</p>
        </div>
      </section>

      <section className="v-sec">
        <div className="v-wrap">
          <div className="v-case-frames-head v-sec__tag" data-reveal>
            <h2 className="v-tag">06 / Again, please</h2>
            <span className="v-tag v-tag--lime">All of it, counted</span>
          </div>
          <dl className="gzim-scale" data-reveal>
            {gzimScale.map((g) => (
              <div key={g.n}><dt>{g.text}</dt><dd>{g.n}</dd></div>
            ))}
          </dl>
          <figure className="gzim-strip jaffy-gap" data-reveal>
            <img src={gzimStrip.src} alt={gzimStrip.alt} loading="lazy" />
            <figcaption>{gzimStrip.caption}</figcaption>
          </figure>
          <p className="v-case-approach jaffy-gap" data-reveal>{gzimKinds}</p>
          <div className="gzim-wall jaffy-gap">
            <LayerStepper title={gzimWall.title} craft={gzimWall.craft} layers={gzimWall.layers} />
          </div>
          <div className="gzim-takes jaffy-gap">
            {gzimRepeats.map((t) => <TakeLoop key={t.src} {...t} />)}
          </div>
          <div className="gzim-big jaffy-gap">
            <TakeLoop {...gzimShots} />
            <figure className="take">
              <img src={gzimStills.src} alt={gzimStills.alt} loading="lazy" />
              <figcaption>{gzimStills.caption}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="v-sec v-sec--tight-top">
        <div className="v-wrap">
          <div className="v-case-frames-head v-sec__tag" data-reveal>
            <h2 className="v-tag">07 / The edit</h2>
            <span className="v-tag v-tag--lime">Pick a cut</span>
          </div>
          <p className="v-case-approach" data-reveal style={i(1)}>
            Then all of it had to become 79 seconds. Every block below is a real clip from our edit.
          </p>
          <div className="gzim-wall jaffy-gap">
            <LayerStepper title={gzimEdit.title} craft={gzimEdit.craft} layers={gzimEdit.layers} />
          </div>
        </div>
      </section>

      <section className="v-sec v-sec--tight-top">
        <div className="v-wrap">
          <div className="v-tag v-sec__tag" data-reveal>08 / Went wrong</div>
          <p className="v-case-approach" data-reveal style={i(1)}>
            None of these are in the film. We asked for something else every time.
          </p>
          <div className="gzim-takes gzim-fails jaffy-gap">
            {gzimFails.map((t) => <TakeLoop key={t.src} {...t} />)}
          </div>
          <div className="gzim-takes gzim-fails gzim-odd">
            {gzimOdd.map((g) => (
              <figure key={g.src} className="take">
                <img src={g.src} alt={g.alt} loading="lazy" />
                <figcaption>{g.caption}</figcaption>
              </figure>
            ))}
          </div>
          <div className="gzim-fails gzim-last">
            <TakeLoop {...gzimHallway} />
          </div>
        </div>
      </section>

      <section className="v-sec v-sec--tight-top">
        <div className="v-wrap">
          <div className="v-tag v-sec__tag" data-reveal>09 / What made it</div>
          <div className="v-case-frames">
            {p.gallery.map((g, n) => (
              <figure key={g.src} data-reveal style={i(n % 3)}>
                <img src={g.src} alt={g.alt} loading="lazy" />
                <figcaption><span>{g.caption}</span></figcaption>
              </figure>
            ))}
          </div>
          <p className="v-reel-note">{p.deliverables}</p>
        </div>
      </section>

      <WorkPager currentId={p.id} />

      <EndCta
        title={<>Make something worth replaying.</>}
        text="Bring the brief. We’ll shape the world, the workflow, and the finish."
        primary={{ href: "/contact", label: "Start a project" }}
        secondary={{ href: "/work", label: "All work" }}
      />
    </main>
  );
}
