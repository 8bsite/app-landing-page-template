/** faq: questions and answers (native <details>) */
export default function Faq() {
  return (
    <section className="faq" id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="faq__sheet m-band" aria-hidden="true" />
      <div className="faq__inner l-wrap">
        <div className="faq__head">
          <h2 className="m-text-3" id="faq-title" data-8b-motion="captionIn" data-8b-split="lines">Questions, answered plainly.</h2>
          <p className="m-text-8">Still wondering about something? <a className="m-link" href="#contact">Ask a person</a> — we reply within a day.</p>
        </div>
        <div className="faq__list" data-8b-items=":scope > details">
          <details className="faq__item">
            <summary className="m-text-5">Who can use Linea for free?<span className="faq__icon" aria-hidden="true" /></summary>
            <p className="m-text">Anyone whose hearing loss makes phone calls hard. You confirm it once in the app; captioning is paid for by a public accessibility fund, so there is nothing to buy and no subscription.</p>
          </details>
          <details className="faq__item">
            <summary className="m-text-5">Does it work with my current number?<span className="faq__icon" aria-hidden="true" /></summary>
            <p className="m-text">Yes. Keep your mobile number for calls and texts, or take a free new number just for captioned calls. The people you call won’t notice a difference.</p>
          </details>
          <details className="faq__item">
            <summary className="m-text-5">How accurate are the captions?<span className="faq__icon" aria-hidden="true" /></summary>
            <p className="m-text">Linea pairs speech recognition tuned for phone audio with corrections as each sentence completes, so names, numbers and addresses come through reliably. Flag any line to help it learn.</p>
          </details>
          <details className="faq__item">
            <summary className="m-text-5">Can it caption people in the same room?<span className="faq__icon" aria-hidden="true" /></summary>
            <p className="m-text">Yes. Room mode uses your phone’s microphone to caption the people around you and labels each voice, so you always know who said what.</p>
          </details>
          <details className="faq__item">
            <summary className="m-text-5">Are my calls and transcripts private?<span className="faq__icon" aria-hidden="true" /></summary>
            <p className="m-text">Transcripts are stored on your phone, not on our servers. Audio is processed only for the length of the call and is never used for advertising.</p>
          </details>
          <details className="faq__item">
            <summary className="m-text-5">Which languages does it support?<span className="faq__icon" aria-hidden="true" /></summary>
            <p className="m-text">More than forty, including Spanish, French, Mandarin, Arabic and Hindi. Linea notices when a speaker switches language and follows along.</p>
          </details>
          <details className="faq__item">
            <summary className="m-text-5">Do I need an internet connection?<span className="faq__icon" aria-hidden="true" /></summary>
            <p className="m-text">Calls need mobile data or Wi-Fi, like any app-based call. Saved transcripts stay readable offline.</p>
          </details>
          <details className="faq__item">
            <summary className="m-text-5">Will it work with my hearing aids?<span className="faq__icon" aria-hidden="true" /></summary>
            <p className="m-text">Linea pairs with Bluetooth hearing aids, cochlear implant processors and headsets, so you can listen and read at the same time.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
