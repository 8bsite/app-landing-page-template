/** call-to-action: closing call to action over a photo that opens from a small window to the full band (animation: scene:start) */
export default function Start() {
  return (
    <section className="start on-dark" id="start" data-8b-section="call-to-action" aria-labelledby="start-title">
      <div className="start__sheet m-band-4" aria-hidden="true" />
      <div className="start__inner l-wrap">
        <div className="start__window">
          <img src="https://images.unsplash.com/photo-1726047336347-77803fc5f725?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8d29tYW4lMjBzbWlsaW5nJTIwYXQlMjBwaG9uZSUyMGdyZWVuJTIwbGVhdmVzJTIwYmFja2dyb3VuZHxlbnwxfDB8fHwxNzkxMjA5Njc3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" width="1600" height="1067" alt="A young woman smiles as she talks on the phone in a leafy garden" loading="lazy" decoding="async" />
        </div>
        <div className="start__copy">
          <h2 className="m-text-3" id="start-title" data-8b-split="words">Your next call can be the easy one.</h2>
          <p className="m-text-4">Free for people with hearing loss. Ready in five minutes on the phone you already own.</p>
          <div className="start__actions">
            <a className="m-btn" href="#hero">
              <span className="m-btn__label">Get Linea free</span>
              <span className="m-btn__wave" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </a>
            {" "}
            <a className="m-link m-text-6" href="#contact">Talk to our team</a>
          </div>
        </div>
      </div>
    </section>
  );
}
