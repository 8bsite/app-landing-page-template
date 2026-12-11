import type { CSSProperties } from 'react';

/** how-it-works: three numbered step cards that stack on top of each other (animation: scene:setup) */
export default function Setup() {
  return (
    <section className="setup" id="setup" data-8b-section="how-it-works" aria-labelledby="setup-title">
      <div className="setup__sheet m-band-2" aria-hidden="true" />
      <div className="setup__inner l-wrap">
        <div className="setup__head">
          <h2 className="m-text-3" id="setup-title" data-8b-motion="captionIn" data-8b-split="lines">Three steps, then just talk.</h2>
          <p className="m-text-4">No installer visit and no special handset. If you can use a smartphone, you can use Linea.</p>
        </div>
        <ol className="setup__steps" data-8b-items=":scope > li" data-8b-fixed="3">
          <li className="setup__card" style={{ '--setup-i': "0" } as CSSProperties}>
            <p className="setup__num m-text-2" aria-hidden="true">1</p>
            <div className="setup__copy">
              <h3 className="m-text-5">Download and confirm</h3>
              <p className="m-text-8">Install Linea and confirm your hearing loss once. Eligible people pay nothing — captioning is covered by a public accessibility fund.</p>
            </div>
            <div className="setup__ui m-text-6" aria-hidden="true">
              <p className="setup__check"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M8 12.5l2.5 2.5L16 9.5" /></svg>Hearing loss confirmed</p>
              <p className="setup__check"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M8 12.5l2.5 2.5L16 9.5" /></svg>Free plan active</p>
              <p className="setup__check"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M8 12.5l2.5 2.5L16 9.5" /></svg>Captions on by default</p>
            </div>
          </li>
          <li className="setup__card" style={{ '--setup-i': "1" } as CSSProperties}>
            <p className="setup__num m-text-2" aria-hidden="true">2</p>
            <div className="setup__copy">
              <h3 className="m-text-5">Choose your number</h3>
              <p className="m-text-8">Bring the number you already have, or take a new one in seconds. The people you call won’t notice a thing.</p>
            </div>
            <div className="setup__ui m-text-6" aria-hidden="true">
              <p className="setup__option setup__option--on">Keep (415) 000-0000<span>Selected</span></p>
              <p className="setup__option">Get a new number<span>Free</span></p>
            </div>
          </li>
          <li className="setup__card on-dark" style={{ '--setup-i': "2" } as CSSProperties}>
            <p className="setup__num m-text-2" aria-hidden="true">3</p>
            <div className="setup__copy">
              <h3 className="m-text-5">Call. Read. Reply.</h3>
              <p className="m-text-8">Dial anyone. Their words appear as they speak, and you answer out loud or by typing — whatever feels easier today.</p>
            </div>
            <div className="setup__ui" aria-hidden="true">
              <p className="m-caption">
                <span className="m-caption__wave">
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
                <span className="m-caption__text">Is this still a good time?</span>
              </p>
              <p className="m-caption-2">
                <span className="m-caption__wave">
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
                <span className="m-caption__text">Perfect timing. Go ahead.</span>
              </p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
