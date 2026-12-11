import type { CSSProperties } from 'react';

/** voice-to-text: two-panel stage: speech on one side, readable captions on the other (demo: They speak / You read) (animation: scene:listen) */
export default function Listen() {
  return (
    <section className="listen" id="listen" data-8b-section="voice-to-text" aria-labelledby="listen-title">
      <div className="listen__sheet m-band" aria-hidden="true" />
      <div className="listen__head l-wrap">
        <h2 className="m-text-3 listen__title" id="listen-title">Nothing lost between a voice and a word.</h2>
        <p className="m-text-4 listen__lead" data-8b-motion="readAlong" data-8b-split="words">No gaps, no guessing, no asking twice. Linea exists so people who are deaf or hard of hearing can follow every conversation in full — with family, with doctors, with the world.</p>
      </div>
      <div className="listen__hold">
        <div className="listen__stage l-wrap">
          <div className="listen__panels">
            <div className="listen__panel listen__panel--voice">
              <p className="m-text-6 listen__label">They speak</p>
              <div className="listen__wave" aria-hidden="true">
                <i style={{ '--h': ".32" } as CSSProperties} />
                <i style={{ '--h': ".5" } as CSSProperties} />
                <i style={{ '--h': ".74" } as CSSProperties} />
                <i style={{ '--h': ".58" } as CSSProperties} />
                <i style={{ '--h': ".9" } as CSSProperties} />
                <i style={{ '--h': ".66" } as CSSProperties} />
                <i style={{ '--h': ".42" } as CSSProperties} />
                <i style={{ '--h': ".3" } as CSSProperties} />
                <i style={{ '--h': ".54" } as CSSProperties} />
                <i style={{ '--h': ".82" } as CSSProperties} />
                <i style={{ '--h': "1" } as CSSProperties} />
                <i style={{ '--h': ".7" } as CSSProperties} />
                <i style={{ '--h': ".46" } as CSSProperties} />
                <i style={{ '--h': ".36" } as CSSProperties} />
                <i style={{ '--h': ".6" } as CSSProperties} />
                <i style={{ '--h': ".86" } as CSSProperties} />
                <i style={{ '--h': ".64" } as CSSProperties} />
                <i style={{ '--h': ".4" } as CSSProperties} />
                <i style={{ '--h': ".28" } as CSSProperties} />
                <i style={{ '--h': ".48" } as CSSProperties} />
                <i style={{ '--h': ".72" } as CSSProperties} />
                <i style={{ '--h': ".94" } as CSSProperties} />
                <i style={{ '--h': ".62" } as CSSProperties} />
                <i style={{ '--h': ".38" } as CSSProperties} />
                <i style={{ '--h': ".52" } as CSSProperties} />
                <i style={{ '--h': ".78" } as CSSProperties} />
                <i style={{ '--h': ".56" } as CSSProperties} />
                <i style={{ '--h': ".34" } as CSSProperties} />
              </div>
              <div className="listen__track listen__track--voice" aria-hidden="true" />
            </div>
            <div className="listen__panel listen__panel--read">
              <p className="m-text-6 listen__label">You read</p>
              <div className="listen__track listen__track--read" data-8b-items=":scope > .listen__row" data-8b-fixed="3">
                <div className="listen__row">
                  <p className="m-caption">
                    <span className="m-caption__wave" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="m-caption__text">Hey love — what time are we meeting today?</span>
                  </p>
                </div>
                <div className="listen__row">
                  <p className="m-caption">
                    <span className="m-caption__wave" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="m-caption__text">Around six? The table is booked under Ada.</span>
                  </p>
                </div>
                <div className="listen__row">
                  <p className="m-caption">
                    <span className="m-caption__wave" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="m-caption__text">I’ll be the one in the orange coat.</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
