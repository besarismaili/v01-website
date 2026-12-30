import PageHead from "@/components/PageHead";
import Frame from "@/components/Frame";
import EndCta from "@/components/EndCta";
import Markers from "@/components/Markers";
import WorkPager from "@/components/WorkPager";
import WipeCompare from "@/components/WipeCompare";
import LayerStepper from "@/components/LayerStepper";
import Breakdown from "@/components/Breakdown";
import JsonLd from "@/components/JsonLd";
import { END_MARKERS } from "@/lib/markers";
import { pageMeta, workJsonLd } from "@/lib/seo";
import {
  jaffyBreakdown,
  jaffyDrawing,
  jaffyDrawingArt,
  jaffyFilms,
  jaffyFlavours,
  jaffyGenerated,
  jaffyLibraryWipes,
  jaffyLooks,
  jaffyMeeting,
  jaffyModel,
  jaffyOrigin,
  jaffyProject as p,
  jaffySheet,
  jaffyShots,
  jaffyTeasers,
  jaffyTeaserShot,
} from "@/lib/jaffy";
import "@/app/case-study/[id]/page.css";
import "@/app/work/sola/page.css";
import "./page.css";

export const metadata = pageMeta({
  title: "V01 — Jaffy for Jaffa Plus",
  description: p.summary,
  path: p.href,
  image: p.hero_url,
  imageAlt: "Jaffy, a small character made of iced tea, leans on a Jaffa Plus pack",
});

export default function JaffyPage() {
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
          agency: p.agency,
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

      <section className="v-straddle" aria-label="Breakdown film">
        <div className="v-wrap">
          <div className="v-reel-head">
            <span className="v-tag v-tag--lime">VFX and AI breakdown</span>
            <span className="v-tag">{jaffyBreakdown.runtime} / music</span>
          </div>
          <Frame>
            <video
              src={jaffyBreakdown.src}
              poster={jaffyBreakdown.poster}
              controls
              playsInline
              preload="none"
              aria-label="Jaffy VFX and AI breakdown"
            />
          </Frame>
          <p className="v-reel-note">{jaffyBreakdown.note}</p>
        </div>
      </section>

      <div className="v-wrap v-case-facts">
        <dl className="v-facts v-facts--dark">
          <div><dt>Client</dt><dd>{p.client}</dd></div>
          <div><dt>Agency</dt><dd>{p.agency}</dd></div>
          <div><dt>Year</dt><dd>{p.year}</dd></div>
          <div><dt>Role</dt><dd>{p.role}</dd></div>
        </dl>
      </div>

      <section className="v-sec v-sec--white">
        <div className="v-wrap">
          <div className="v-tag v-tag--ink v-sec__tag" data-reveal>01 / Overview</div>
          <h2 className="v-h2 v-case-headline" data-reveal style={{ "--i": 1 } as React.CSSProperties}>{p.headline}</h2>
          <div className="v-split v-case-intro">
            <p className="v-split__a v-case-lead" data-reveal>{p.overview}</p>
            <div className="v-split__a v-case-brief" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
              <h3 className="v-tag v-tag--ink">The brief</h3>
              <p>{p.brief}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="v-sec">
        <div className="v-wrap">
          <div className="v-tag v-sec__tag" data-reveal>02 / Approach</div>
          <p className="v-case-approach" data-reveal style={{ "--i": 1 } as React.CSSProperties}>{p.approach}</p>
          <Breakdown lines={p.breakdown} />
        </div>
      </section>

      <section className="v-sec v-sec--white">
        <div className="v-wrap">
          <div className="v-tag v-tag--ink v-sec__tag" data-reveal>03 / The character</div>
          <p className="v-case-approach" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
            Jaffy came to us as a purple design. We cleaned up the pose, tested what he is made of, and settled on juice.
          </p>
          <div className="v-case-frames jaffy-gap">
            {jaffyOrigin.map((g, i) => (
              <figure key={g.src} data-reveal style={{ "--i": i } as React.CSSProperties}>
                <img src={g.src} alt={g.alt} loading="lazy" />
                <figcaption><span>{g.caption}</span></figcaption>
              </figure>
            ))}
          </div>
          <p className="v-case-approach jaffy-gap" data-reveal>
            One sheet fixed his shape, his material and his face before any shot started. Each juice then got its own Jaffy.
          </p>
          <div className="jaffy-sheets jaffy-gap">
            <img src={jaffySheet} alt="Orange Jaffy from the front, the side and the back" loading="lazy" data-reveal />
            <img src={jaffyFlavours} alt="Jaffy in seven flavours, from orange to iced tea peach" loading="lazy" data-reveal />
          </div>
        </div>
      </section>

      <section className="v-sec">
        <div className="v-wrap">
          <div className="v-case-frames-head v-sec__tag" data-reveal>
            <h2 className="v-tag">04 / In 3D</h2>
            <span className="v-tag v-tag--lime">Pick a layer</span>
          </div>
          <p className="v-case-approach" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
            We are also building him as a full 3D model. This is where it stands today.
          </p>
          <div className="jaffy-gap">
            <LayerStepper title={jaffyModel.title} craft={jaffyModel.craft} layers={jaffyModel.layers} />
          </div>
        </div>
      </section>

      <section className="v-sec v-sec--tight-top">
        <div className="v-wrap">
          <div className="v-tag v-sec__tag" data-reveal>05 / The studio teasers</div>
          <p className="v-case-approach" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
            The teasers introduced him before the ads. We started from a real shoot: a white table, a pack, a hand and one drop of juice. Then we tracked the plates and put Jaffy in.
          </p>
          <div className="jaffy-gap" data-reveal>
            <LayerStepper title={jaffyTeaserShot.title} craft={jaffyTeaserShot.craft} layers={jaffyTeaserShot.layers} />
          </div>
          <div className="jaffy-films jaffy-films--two jaffy-gap">
            {jaffyTeasers.map((f) => (
              <figure key={f.id}>
                <video src={f.src} poster={f.poster} controls playsInline preload="none" aria-label={`Jaffy teaser, ${f.title}`} />
                <figcaption>
                  <span className="layers__title">{f.title}</span>
                  <span className="layers__craft">Teaser / {f.runtime}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="v-sec v-sec--tight-top">
        <div className="v-wrap">
          <div className="v-case-frames-head v-sec__tag" data-reveal>
            <h2 className="v-tag">06 / The boy in 3D</h2>
            <span className="v-tag v-tag--lime">Pick a layer</span>
          </div>
          <p className="v-case-approach" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
            Jaffy runs up a real arm. For that, the arm has to exist in 3D, so we tracked the whole boy.
          </p>
          <div className="jaffy-gap">
            <LayerStepper title={jaffyMeeting.title} craft={jaffyMeeting.craft} layers={jaffyMeeting.layers} />
          </div>
        </div>
      </section>

      <section className="v-sec v-sec--tight-top">
        <div className="v-wrap">
          <div className="v-case-frames-head v-sec__tag" data-reveal>
            <h2 className="v-tag">07 / The drawing</h2>
            <span className="v-tag v-tag--lime">Pick a layer</span>
          </div>
          <p className="v-case-approach" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
            The story needs her to draw Jaffy. The paper on the table had another drawing on it, so we replaced it in every shot where it shows.
          </p>
          <div className="jaffy-art jaffy-gap">
            {jaffyDrawingArt.map((g, i) => (
              <figure key={g.src} data-reveal style={{ "--i": i } as React.CSSProperties}>
                <img src={g.src} alt={g.alt} loading="lazy" />
                <figcaption><span>{g.caption}</span></figcaption>
              </figure>
            ))}
          </div>
          <div className="jaffy-gap">
            <LayerStepper title={jaffyDrawing.title} craft={jaffyDrawing.craft} layers={jaffyDrawing.layers} />
          </div>
        </div>
      </section>

      <section className="v-sec v-sec--tight-top">
        <div className="v-wrap">
          <div className="v-case-frames-head v-sec__tag" data-reveal>
            <h2 className="v-tag">08 / A new library</h2>
            <span className="v-tag v-tag--lime">Drag to compare</span>
          </div>
          <p className="v-case-approach" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
            The ad was shot between red shelves and bright gaps. The film plays in a calm green library in morning sun.
          </p>
          <div className="sola-wipes jaffy-gap">
            {jaffyLibraryWipes.map((w) => (
              <WipeCompare key={w.title} {...w} media="video" beforeAlt="The library as photographed" afterAlt="The library in the finished film" />
            ))}
          </div>
          <div className="jaffy-looks jaffy-gap">
            {jaffyLooks.map((g, i) => (
              <figure key={g.src} data-reveal style={{ "--i": i } as React.CSSProperties}>
                <img src={g.src} alt={g.alt} loading="lazy" />
                <figcaption><span>{g.caption}</span></figcaption>
              </figure>
            ))}
          </div>
          <p className="v-reel-note">Look tests on one frame, before the whole film was relit.</p>
        </div>
      </section>

      <section className="v-sec v-sec--tight-top">
        <div className="v-wrap">
          <div className="v-case-frames-head v-sec__tag" data-reveal>
            <h2 className="v-tag">09 / Plate to final</h2>
            <span className="v-tag v-tag--lime">Pick a layer</span>
          </div>
          <div className="sola-wipes">
            {jaffyShots.map((s) => (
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
          <div className="v-tag v-sec__tag" data-reveal>10 / Never filmed</div>
          <p className="v-case-approach" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
            Six moments had no plate. We generated them whole and matched them to the shots on either side.
          </p>
          <div className="v-case-frames jaffy-gap">
            {jaffyGenerated.map((g, i) => (
              <figure key={g.src} data-reveal style={{ "--i": i % 3 } as React.CSSProperties}>
                <img src={g.src} alt={g.alt} loading="lazy" />
                <figcaption><span>{g.caption}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="v-sec v-sec--tight-top">
        <div className="v-wrap">
          <div className="v-tag v-sec__tag" data-reveal>11 / The films</div>
          <div className="jaffy-films">
            {jaffyFilms.map((f) => (
              <figure key={f.id}>
                <video src={f.src} poster={f.poster} controls playsInline preload="none" aria-label={`Jaffy, ${f.title}`} />
                <figcaption>
                  <span className="layers__title">{f.title}</span>
                  <span className="layers__craft">{f.flavour} / 0:28</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="v-case-frames jaffy-gap">
            {p.gallery.map((g, i) => (
              <figure key={g.src} data-reveal style={{ "--i": i % 3 } as React.CSSProperties}>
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
