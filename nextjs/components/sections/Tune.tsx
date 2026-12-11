import type { CSSProperties } from 'react';

/** caption-styles: a wall-sized sample sentence over a list of eight settings with drawn controls (animation: scene:tune) */
export default function Tune() {
  return (
    <section className="tune" id="tune" data-8b-section="caption-styles" aria-labelledby="tune-title">
      <div className="tune__sheet m-band-2" aria-hidden="true" />
      <div className="tune__inner l-wrap">
        <div className="tune__stage">
          <p className="tune__meta m-text-6">
            <span><i aria-hidden="true" />Live preview</span>
            <span>Size L · Weight 600 · Dark</span>
          </p>
          <p className="tune__sample m-text-2"><span className="tune__line" style={{ '--len': "13" } as CSSProperties}>Friday at ten</span> <span className="tune__line" style={{ '--len': "13" } as CSSProperties}>works for me.</span></p>
        </div>
        <div className="tune__body">
          <div className="tune__head">
            <h2 className="m-text-3" id="tune-title" data-8b-motion="captionIn" data-8b-split="lines">Captions, set your way.</h2>
            <p className="m-text-4">Big or small, light or bold, dark on light or light on dark. Linea learns how you read best and keeps every call that way.</p>
          </div>
          <ul className="tune__settings" data-8b-items=":scope > li" data-8b-fixed="8">
            <li className="tune__row">
              <h3 className="m-text-5">Text size</h3>
              <p className="m-text-8">From pocket print to wall-sized words.</p>
              <span className="tune__ctl tune__slider" data-ctl="size" aria-hidden="true">
                <span className="tune__fill" />
                <span className="tune__thumb" />
              </span>
            </li>
            <li className="tune__row">
              <h3 className="m-text-5">Weight</h3>
              <p className="m-text-8">Lighter or bolder strokes for tired eyes.</p>
              <span className="tune__ctl tune__slider" data-ctl="weight" aria-hidden="true">
                <span className="tune__fill" />
                <span className="tune__thumb" />
              </span>
            </li>
            <li className="tune__row">
              <h3 className="m-text-5">Contrast</h3>
              <p className="m-text-8">Dark on light, light on dark, or a pair of your own.</p>
              <span className="tune__ctl tune__seg" data-ctl="contrast" aria-hidden="true">
                <b className="tune__pill" />
                <span>Light</span>
                <span>Dark</span>
              </span>
            </li>
            <li className="tune__row">
              <h3 className="m-text-5">Your typed voice</h3>
              <p className="m-text-8">Pick the tone and pace your typed words are read aloud in.</p>
              <span className="tune__ctl tune__tag" aria-hidden="true">Voice 2</span>
            </li>
            <li className="tune__row">
              <h3 className="m-text-5">One-tap replies</h3>
              <p className="m-text-8">Short answers suggested from the conversation itself.</p>
              <span className="tune__ctl tune__toggle" aria-hidden="true" />
            </li>
            <li className="tune__row">
              <h3 className="m-text-5">Forty-plus languages</h3>
              <p className="m-text-8">Switches on its own when the speaker does.</p>
              <span className="tune__ctl tune__tag" aria-hidden="true">Auto</span>
            </li>
            <li className="tune__row">
              <h3 className="m-text-5">Quiet the spam</h3>
              <p className="m-text-8">Screen out robocalls and words you’d rather not see.</p>
              <span className="tune__ctl tune__toggle" aria-hidden="true" />
            </li>
            <li className="tune__row">
              <h3 className="m-text-5">Pairs with your hearing aids</h3>
              <p className="m-text-8">Bluetooth hearing aids, implants and headsets.</p>
              <span className="tune__ctl tune__toggle" aria-hidden="true" />
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
