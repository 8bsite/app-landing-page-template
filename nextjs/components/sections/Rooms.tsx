/** in-person: horizontal track of five places with photos and caption pairs, two curved lines run through all of them (animation: scene:rooms) */
export default function Rooms() {
  return (
    <section className="rooms on-dark" id="rooms" data-8b-section="in-person" aria-labelledby="rooms-title">
      <div className="rooms__sheet m-band-4" aria-hidden="true" />
      <div className="rooms__head l-wrap">
        <h2 className="m-text-3" id="rooms-title" data-8b-motion="captionIn" data-8b-split="lines">Captions for the room, too.</h2>
        <p className="m-text-4 rooms__lead" data-8b-motion="readAlong" data-8b-split="words">Switch on Room mode and Linea listens to the people around you — at the counter, around the table, in the waiting room — and keeps every voice on its own line.</p>
      </div>
      <div className="rooms__hold">
        <div className="rooms__stage">
          <p className="rooms__now m-text-6"><i aria-hidden="true" />Room mode · two voices</p>
          <div className="rooms__track" data-8b-items=":scope > .rooms__place">
            <svg className="rooms__lines" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
              {" "}
              <path className="rooms__line rooms__line--a" pathLength="1" d="M0 60C40 10 80 10 120 50S200 95 240 55 320 5 360 45 440 95 480 55 560 5 600 45 680 95 720 55 800 5 840 45 920 95 1000 50" />
              {" "}
              <path className="rooms__line rooms__line--b" pathLength="1" d="M0 40C40 90 80 90 120 50S200 5 240 45 320 95 360 55 440 5 480 45 560 95 600 55 680 5 720 45 800 95 840 55 920 5 1000 50" />
              {" "}
            </svg>
            {" "}
            <figure className="rooms__place">
              <img src="https://images.unsplash.com/photo-1786772444593-63542e7d0618?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8cGhhcm1hY2lzdCUyMHRhbGtpbmclMjB0byUyMGN1c3RvbWVyJTIwY291bnRlcnxlbnwxfDF8fHwxNzkxMjA5NTc1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" width="1600" height="2400" alt="A woman with a backpack orders at a café counter" loading="lazy" decoding="async" />
              {" "}
              <figcaption className="rooms__label m-text-6">At the counter</figcaption>
              <div className="rooms__talk">
                <p className="m-caption">
                  <span className="m-caption__wave" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="m-caption__text">Oat milk, and anything else?</span>
                </p>
                <p className="m-caption-2">
                  <span className="m-caption__wave" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="m-caption__text">Just a cinnamon bun, thanks.</span>
                </p>
              </div>
            </figure>
            <figure className="rooms__place">
              <img src="https://images.unsplash.com/photo-1627662166825-a860471632e4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8ZmFtaWx5JTIwZGlubmVyJTIwdGFibGUlMjBjb252ZXJzYXRpb24lMjBsYXVnaGluZ3xlbnwxfDF8fHwxNzkxMjA5NTc1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=740&amp;q=60" width="1600" height="1803" alt="A family laughs together over lunch at a home table" loading="lazy" decoding="async" />
              {" "}
              <figcaption className="rooms__label m-text-6">Around the table</figcaption>
              <div className="rooms__talk">
                <p className="m-caption">
                  <span className="m-caption__wave" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="m-caption__text">Who wants the last one?</span>
                </p>
                <p className="m-caption-2">
                  <span className="m-caption__wave" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="m-caption__text">Split it — half each!</span>
                </p>
              </div>
            </figure>
            <figure className="rooms__place">
              <img src="https://images.unsplash.com/photo-1790469337210-02bde622b520?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8ZG9jdG9yJTIwdGFsa2luZyUyMHdpdGglMjBlbGRlcmx5JTIwcGF0aWVudHxlbnwxfDF8fHwxNzkxMjA5NTc3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" width="1600" height="2400" alt="A smiling clinician in a white coat talks with an older patient" loading="lazy" decoding="async" />
              {" "}
              <figcaption className="rooms__label m-text-6">At the clinic</figcaption>
              <div className="rooms__talk">
                <p className="m-caption">
                  <span className="m-caption__wave" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="m-caption__text">Any ringing since your last visit?</span>
                </p>
                <p className="m-caption-2">
                  <span className="m-caption__wave" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="m-caption__text">Less than before, honestly.</span>
                </p>
              </div>
            </figure>
            <figure className="rooms__place">
              <img src="https://images.unsplash.com/photo-1638957835514-224c57ffe617?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8bGVjdHVyZSUyMGhhbGwlMjBzdHVkZW50cyUyMGxpc3RlbmluZ3xlbnwxfDF8fHwxNzkxMjA5NTc2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" width="1600" height="2397" alt="An audience listens to a talk in a bright hall" loading="lazy" decoding="async" />
              {" "}
              <figcaption className="rooms__label m-text-6">At the talk</figcaption>
              <div className="rooms__talk">
                <p className="m-caption">
                  <span className="m-caption__wave" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="m-caption__text">Questions from the back row?</span>
                </p>
                <p className="m-caption-2">
                  <span className="m-caption__wave" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="m-caption__text">Will the slides be shared?</span>
                </p>
              </div>
            </figure>
            <figure className="rooms__place">
              <img src="https://images.unsplash.com/photo-1787767296743-b59cbed3809d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8ZnJpZW5kcyUyMHRhbGtpbmclMjBvdXRkb29ycyUyMGNhZmV8ZW58MXwxfHx8MTc5MTIwOTU3N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=640&amp;q=60" width="1600" height="2092" alt="Neighbours sit and chat outside a shop on a cobbled street" loading="lazy" decoding="async" />
              {" "}
              <figcaption className="rooms__label m-text-6">On the corner</figcaption>
              <div className="rooms__talk">
                <p className="m-caption">
                  <span className="m-caption__wave" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="m-caption__text">Same time tomorrow?</span>
                </p>
                <p className="m-caption-2">
                  <span className="m-caption__wave" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="m-caption__text">Only if you’re buying.</span>
                </p>
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
