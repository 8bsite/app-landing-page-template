/** calls: feature list beside a sticky phone whose screen builds one step per feature (animation: scene:calls) */
export default function Calls() {
  return (
    <section className="calls on-dark" id="calls" data-8b-section="calls" aria-labelledby="calls-title">
      <div className="calls__sheet m-band-3" aria-hidden="true" data-8b-motion="bandRise" />
      <div className="calls__inner l-wrap">
        <div className="calls__head">
          <h2 className="m-text-3" id="calls-title" data-8b-motion="captionIn" data-8b-split="lines">Calls that feel easy again.</h2>
          <div className="calls__head-copy">
            <p className="m-text-4 calls__lead">Phone calls should be simple, not stressful. With Linea you see every word as it’s said, so you can follow along and answer in your own way.</p>
            {" "}
            <a className="m-btn" href="#start">
              <span className="m-btn__label">Download the app</span>
              <span className="m-btn__wave" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </a>
          </div>
        </div>
        <div className="calls__grid">
          <ul className="calls__list" data-8b-items=":scope > li" data-8b-fixed="5">
            <li className="calls__item">
              <h3 className="m-text-5">Live captions, word for word</h3>
              <p className="m-text-8">Every word the caller says appears on your screen within a beat — accurate enough for fast talkers, soft voices and bad lines.</p>
            </li>
            <li className="calls__item">
              <h3 className="m-text-5">Keep the number you have</h3>
              <p className="m-text-8">Use your existing number for calls and texts, or pick a new one just for Linea. Your contacts don’t change a thing.</p>
            </li>
            <li className="calls__item">
              <h3 className="m-text-5">Answer by voice or by keyboard</h3>
              <p className="m-text-8">Speak back like any call, or type and let Linea read your words aloud in a voice you choose.</p>
            </li>
            <li className="calls__item">
              <h3 className="m-text-5">See who’s talking, and how</h3>
              <p className="m-text-8">Speaker names, pauses and laughter show up in the transcript, so tone never gets lost on the way.</p>
            </li>
            <li className="calls__item">
              <h3 className="m-text-5">Transcripts that stay yours</h3>
              <p className="m-text-8">Every call is saved privately on your phone. Search it later, share it if you want, delete it any time.</p>
            </li>
          </ul>
          <div className="calls__aside">
            <div className="calls__sticky">
              <div className="calls__device">
                <figure className="phone" aria-label="Example of a captioned call on Linea">
                  <div className="phone__screen">
                    <div className="phone__top">
                      <p className="phone__who">Dr. Park’s office</p>
                      <p className="phone__state"><span className="phone__dot" aria-hidden="true" />Captioning live · 02:14</p>
                      {" "}
                      <span className="phone__end" aria-hidden="true">
                        <svg viewBox="0 0 24 24">
                          <path d="M4 14c4-4 12-4 16 0l-2 3-3-1v-2c-2-1-4-1-6 0v2l-3 1z" />
                        </svg>
                      </span>
                    </div>
                    <p className="phone__number" data-step="2">Your number · (415) 000-0000</p>
                    <ol className="phone__log">
                      <li className="phone__msg" data-step="1">
                        <p className="m-caption">
                          <span className="m-caption__wave" aria-hidden="true">
                            <i />
                            <i />
                            <i />
                            <i />
                          </span>
                          <span className="m-caption__text">Hello, you’ve reached Dr. Park’s office. How can I help?</span>
                        </p>
                      </li>
                      <li className="phone__msg phone__msg--you" data-step="3">
                        <p className="m-caption-2">
                          <span className="m-caption__wave" aria-hidden="true">
                            <i />
                            <i />
                            <i />
                            <i />
                          </span>
                          <span className="m-caption__text">Hi! I’d like to move my Thursday visit.</span>
                        </p>
                        <p className="phone__note">Typed · read aloud in Voice 2</p>
                      </li>
                      <li className="phone__cue" data-step="4">Receptionist · pauses to check the calendar</li>
                      <li className="phone__msg" data-step="4">
                        <p className="m-caption">
                          <span className="m-caption__wave" aria-hidden="true">
                            <i />
                            <i />
                            <i />
                            <i />
                          </span>
                          <span className="m-caption__text">Of course. Does Friday at ten work?</span>
                        </p>
                      </li>
                      <li className="phone__msg phone__msg--you" data-step="5">
                        <p className="m-caption-2">
                          <span className="m-caption__wave" aria-hidden="true">
                            <i />
                            <i />
                            <i />
                            <i />
                          </span>
                          <span className="m-caption__text">Friday at ten works for me.</span>
                        </p>
                      </li>
                    </ol>
                    <p className="phone__saved" data-step="5"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>Transcript saved on this phone</p>
                    <div className="phone__bar" aria-hidden="true">
                      <span><svg viewBox="0 0 24 24"><path d="M4 10v4h4l5 4V6L8 10zM16 9a4 4 0 0 1 0 6" /></svg>Speaker</span>
                      {" "}
                      <span><svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></svg>Mute</span>
                      {" "}
                      <span><svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="2" /><path d="M7 10h1M11 10h1M15 10h1M8 14h8" /></svg>Type</span>
                      {" "}
                      <span><svg viewBox="0 0 24 24"><path d="M6 6h.01M12 6h.01M18 6h.01M6 12h.01M12 12h.01M18 12h.01M6 18h.01M12 18h.01M18 18h.01" /></svg>Keypad</span>
                    </div>
                  </div>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
