import { useEffect, useMemo, useState, type FormEvent, type MouseEvent } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Sparkles,
  X,
} from 'lucide-react';

type FlowStep = 'goal' | 'moment' | 'resistance' | 'processing' | 'note';

const RESISTANCES = [
  'I need the whole plan before I can begin.',
  'I keep waiting until I feel ready.',
  'There is always a more urgent thing to do.',
  'If it is not perfect, it is not worth starting.',
];

const STEP_NUMBER: Record<FlowStep, number> = {
  goal: 1,
  moment: 2,
  resistance: 3,
  processing: 3,
  note: 3,
};

export function MVPView() {
  const [experienceOpen, setExperienceOpen] = useState(false);
  const [step, setStep] = useState<FlowStep>('goal');
  const [goal, setGoal] = useState('');
  const [moment, setMoment] = useState('');
  const [resistance, setResistance] = useState('');
  const [copied, setCopied] = useState(false);

  const noteParagraphs = useMemo(() => {
    const destination = goal.trim() || 'the thing you hoped for';
    const ordinaryMoment = moment.trim() || 'one small detail of an ordinary day';
    const oldStory = resistance || 'the old reason to wait';

    return [
      'Hey, you.',
      `I remember when ${destination} still felt like something on the other side of someday.`,
      `Then came one ordinary moment: ${ordinaryMoment}. It was not a finish line. It was proof that the future was beginning to show up in everyday life.`,
      `And when the old thought returned — “${oldStory}” — we stopped treating it as a verdict. We made the next step smaller.`,
      'You do not have to become somebody else in one great leap. Just keep one promise to yourself today. I am already here, a few small steps ahead.',
      'With you,\nYou',
    ];
  }, [goal, moment, resistance]);

  const noteText = noteParagraphs.join('\n\n');

  useEffect(() => {
    if (!experienceOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setExperienceOpen(false);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [experienceOpen]);

  useEffect(() => {
    if (!experienceOpen || step !== 'processing') return undefined;

    const timeout = window.setTimeout(() => setStep('note'), 1450);
    return () => window.clearTimeout(timeout);
  }, [experienceOpen, step]);

  const beginExperience = () => {
    setGoal('');
    setMoment('');
    setResistance('');
    setCopied(false);
    setStep('goal');
    setExperienceOpen(true);
  };

  const closeExperience = () => setExperienceOpen(false);

  const handleBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) closeExperience();
  };

  const handleGoalSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (goal.trim()) setStep('moment');
  };

  const handleMomentSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (moment.trim()) setStep('resistance');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(noteText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const startAnotherNote = () => {
    setGoal('');
    setMoment('');
    setResistance('');
    setCopied(false);
    setStep('goal');
  };

  const currentStep = STEP_NUMBER[step];

  return (
    <div className="site-shell">
      <header className="site-header page-gutter">
        <a className="brand" href="#top" aria-label="Segment Zero home">
          <span className="brand-mark" aria-hidden="true">
            <span />
          </span>
          <span className="brand-name">
            <strong>SEGMENT</strong>
            <span>ZERO</span>
          </span>
        </a>

        <nav className="site-nav" aria-label="Main navigation">
          <a href="#idea">The idea</a>
          <a href="#method">How it works</a>
        </nav>

        <button className="header-cta" type="button" onClick={beginExperience}>
          <span>Begin the experiment</span>
          <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
        </button>
      </header>

      <main id="top">
        <section className="hero page-gutter" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="eyebrow hero-eyebrow">
              <span className="eyebrow-line" />
              <span>A small experiment in becoming</span>
            </div>

            <h1 id="hero-title">
              Meet the person
              <br />
              you are <em>becoming.</em>
            </h1>

            <p className="hero-description">
              A quiet conversation with your future self — made to bring the next small step into focus.
            </p>

            <div className="hero-actions">
              <button className="button-primary" type="button" onClick={beginExperience}>
                <span>Open your first note</span>
                <ArrowUpRight size={17} strokeWidth={1.7} aria-hidden="true" />
              </button>
              <a className="button-text" href="#idea">
                <span>Take a look around</span>
                <ArrowDown size={14} strokeWidth={1.6} aria-hidden="true" />
              </a>
            </div>

            <div className="hero-details" aria-label="Experience details">
              <span>About 2 minutes</span>
              <span className="detail-dot" aria-hidden="true" />
              <span>No account needed</span>
              <span className="detail-dot" aria-hidden="true" />
              <span>Just for you</span>
            </div>
          </div>

          <div className="hero-art-wrap">
            <div className="hero-art" aria-label="Original character illustration of Orin, the Archive Guide">
              <div className="art-grid" aria-hidden="true" />
              <div className="art-orbit art-orbit-one" aria-hidden="true" />
              <div className="art-orbit art-orbit-two" aria-hidden="true" />
              <div className="art-index art-index-top">
                <span className="status-dot" />
                <span>ARCHIVE GUIDE / 001</span>
              </div>
              <img
                className="guide-art"
                src="/images/orin-guide.png"
                alt="Orin, a floating porcelain lantern guide in a midnight-blue cloak, surrounded by small glass memory fragments."
              />
              <div className="art-side-note" aria-hidden="true">A SIGNAL FROM AHEAD</div>
              <div className="art-caption">
                <div>
                  <span className="caption-kicker">Your guide to the in-between</span>
                  <strong>Orin keeps the light on.</strong>
                </div>
                <span className="caption-mark" aria-hidden="true">↗</span>
              </div>
              <span className="art-coordinate art-coordinate-left" aria-hidden="true">13° 04′ N</span>
              <span className="art-coordinate art-coordinate-right" aria-hidden="true">FUTURE / PRESENT</span>
            </div>
            <div className="hero-art-footnote">
              <span>FIG. 01</span>
              <span>An original guide for your next chapter</span>
            </div>
          </div>

          <a className="scroll-cue" href="#idea" aria-label="Scroll to the idea">
            <span>Scroll to explore</span>
            <span className="scroll-cue-line" />
          </a>
        </section>

        <section className="idea-section page-gutter" id="idea" aria-labelledby="idea-title">
          <div className="section-index">
            <span>01</span>
            <span className="index-rule" />
            <span>The idea</span>
          </div>

          <div className="idea-content">
            <h2 id="idea-title">
              Not another plan.
              <br />
              <em>A different point of view.</em>
            </h2>
            <div className="idea-aside">
              <p>
                Most plans ask you to push harder. This one asks you to pause, picture what matters, and listen for the smallest honest next move.
              </p>
              <p className="idea-aside-note">
                Think of it as a note from a version of you who made it through the middle.
              </p>
              <button className="inline-link" type="button" onClick={beginExperience}>
                <span>Write that first note</span>
                <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="idea-divider" aria-hidden="true">
            <Sparkles size={15} strokeWidth={1.3} />
            <span>THE DISTANCE BETWEEN HERE AND THERE IS MADE OF SMALL THINGS</span>
            <Sparkles size={15} strokeWidth={1.3} />
          </div>
        </section>

        <section className="method-section page-gutter" id="method" aria-labelledby="method-title">
          <div className="method-heading">
            <div className="section-index">
              <span>02</span>
              <span className="index-rule" />
              <span>The method</span>
            </div>
            <h2 id="method-title">A small shift.<br /><em>A little more room.</em></h2>
            <p>Three gentle prompts. One useful thing to carry back into your day.</p>
          </div>

          <div className="method-cards">
            <article className="method-card">
              <div className="method-card-top">
                <span>01 / FIND THE SIGNAL</span>
                <span className="method-glyph glyph-sun" aria-hidden="true">✳</span>
              </div>
              <h3>Name what matters.</h3>
              <p>Give the thing you want a few words. No pitch, no perfect plan — just a direction.</p>
              <div className="method-card-bottom"><span>Begin with a want</span><span>↗</span></div>
            </article>

            <article className="method-card">
              <div className="method-card-top">
                <span>02 / NOTICE THE STATIC</span>
                <span className="method-glyph glyph-orbit" aria-hidden="true"><span /></span>
              </div>
              <h3>Picture the ordinary.</h3>
              <p>Imagine a day when it is real. Find one small detail that feels different.</p>
              <div className="method-card-bottom"><span>Make it feel close</span><span>↗</span></div>
            </article>

            <article className="method-card">
              <div className="method-card-top">
                <span>03 / CARRY A MESSAGE</span>
                <span className="method-glyph glyph-star" aria-hidden="true">✦</span>
              </div>
              <h3>Take one thing back.</h3>
              <p>Leave with a personal note — and one next step small enough to start today.</p>
              <div className="method-card-bottom"><span>Return to the present</span><span>↗</span></div>
            </article>
          </div>
        </section>

        <section className="closing-section page-gutter" aria-labelledby="closing-title">
          <div className="closing-orbit closing-orbit-one" aria-hidden="true" />
          <div className="closing-orbit closing-orbit-two" aria-hidden="true" />
          <div className="closing-content">
            <span className="closing-label"><span className="status-dot" />YOUR FIRST FRAME IS WAITING</span>
            <h2 id="closing-title">Start where<br /><em>you are.</em></h2>
            <p>No big reveal. No perfect timing. Just a small note from the person you are becoming.</p>
            <button className="button-primary button-primary-light" type="button" onClick={beginExperience}>
              <span>Begin the experiment</span>
              <ArrowUpRight size={17} strokeWidth={1.7} aria-hidden="true" />
            </button>
          </div>
          <div className="closing-figure" aria-hidden="true">
            <img src="/images/orin-guide.png" alt="" />
          </div>
          <span className="closing-footnote" aria-hidden="true">A NOTE CAN BE A BEGINNING</span>
        </section>
      </main>

      <footer className="site-footer page-gutter">
        <a className="brand footer-brand" href="#top" aria-label="Segment Zero, back to top">
          <span className="brand-mark" aria-hidden="true"><span /></span>
          <span className="brand-name"><strong>SEGMENT</strong><span>ZERO</span></span>
        </a>
        <p>A small, private experiment in becoming.</p>
        <a className="back-to-top" href="#top">Back to the beginning <ArrowUpRight size={13} aria-hidden="true" /></a>
      </footer>

      {experienceOpen && (
        <div className="experience-backdrop" onMouseDown={handleBackdropClick}>
          <section
            className={`experience-window experience-${step}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="experience-title"
          >
            <div className="experience-topbar">
              <a className="modal-brand" href="#top" onClick={closeExperience}>
                <span className="brand-mark" aria-hidden="true"><span /></span>
                <span>SEGMENT ZERO</span>
              </a>
              <div className="experience-top-meta">
                <span>PRIVATE REFLECTION</span>
                <span className="top-meta-separator" />
                <span>~ 02 MIN</span>
              </div>
              <button className="close-experience" type="button" onClick={closeExperience} aria-label="Close experience">
                <X size={18} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <div className="experience-body">
              <aside className="experience-guide">
                <div className="guide-image-frame">
                  <div className="guide-frame-orbit" aria-hidden="true" />
                  <img src="/images/orin-guide.png" alt="Orin, your Archive Guide." />
                  <span className="guide-frame-number" aria-hidden="true">01</span>
                </div>
                <div className="guide-caption">
                  <span>ORIN <span className="caption-divider">/</span> ARCHIVE GUIDE</span>
                  <p>“We only need the next small thing.”</p>
                </div>
              </aside>

              <div className="experience-main">
                {step !== 'note' && (
                  <div className="flow-progress" aria-label={`Step ${currentStep} of 3`}>
                    {[1, 2, 3].map((number) => (
                      <span
                        key={number}
                        className={`progress-segment ${number <= currentStep ? 'is-active' : ''}`}
                        aria-current={number === currentStep ? 'step' : undefined}
                      />
                    ))}
                    <span className="progress-label">{String(currentStep).padStart(2, '0')} / 03</span>
                  </div>
                )}

                {step === 'goal' && (
                  <div className="flow-content" key="goal">
                    <span className="flow-eyebrow">01 / POINT THE COMPASS</span>
                    <h2 id="experience-title">What are you moving toward?</h2>
                    <p className="flow-description">A project, a feeling, a different kind of day. Put it in your own words.</p>
                    <form onSubmit={handleGoalSubmit}>
                      <label className="sr-only" htmlFor="goal-input">What are you moving toward?</label>
                      <textarea
                        id="goal-input"
                        autoFocus
                        rows={2}
                        maxLength={120}
                        value={goal}
                        onChange={(event) => setGoal(event.target.value)}
                        placeholder="I want to make…"
                      />
                      <div className="input-meta"><span>PRIVATE BY DESIGN</span><span>{goal.length} / 120</span></div>
                      <button className="flow-next" type="submit" disabled={!goal.trim()}>
                        <span>Continue</span><ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
                      </button>
                    </form>
                  </div>
                )}

                {step === 'moment' && (
                  <div className="flow-content" key="moment">
                    <button className="flow-back" type="button" onClick={() => setStep('goal')}><ArrowLeft size={14} /> Back</button>
                    <span className="flow-eyebrow">02 / MAKE IT ORDINARY</span>
                    <h2 id="experience-title">Picture a day when it is real.</h2>
                    <p className="flow-description">What small, ordinary detail would be different? The first quiet sign that things have changed.</p>
                    <form onSubmit={handleMomentSubmit}>
                      <label className="sr-only" htmlFor="moment-input">Describe one detail from that future day</label>
                      <textarea
                        id="moment-input"
                        autoFocus
                        rows={3}
                        maxLength={180}
                        value={moment}
                        onChange={(event) => setMoment(event.target.value)}
                        placeholder="Maybe I would…"
                      />
                      <div className="input-meta"><span>NOTHING TOO SMALL</span><span>{moment.length} / 180</span></div>
                      <button className="flow-next" type="submit" disabled={!moment.trim()}>
                        <span>Continue</span><ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
                      </button>
                    </form>
                  </div>
                )}

                {step === 'resistance' && (
                  <div className="flow-content" key="resistance">
                    <button className="flow-back" type="button" onClick={() => setStep('moment')}><ArrowLeft size={14} /> Back</button>
                    <span className="flow-eyebrow">03 / NAME THE STATIC</span>
                    <h2 id="experience-title">What tends to pull you off course?</h2>
                    <p className="flow-description">Choose the familiar thought. It does not get to decide what happens next.</p>
                    <div className="resistance-options" role="group" aria-label="Choose a familiar thought">
                      {RESISTANCES.map((option, index) => (
                        <button
                          className={`resistance-option ${resistance === option ? 'is-selected' : ''}`}
                          type="button"
                          key={option}
                          onClick={() => {
                            setResistance(option);
                            setStep('processing');
                          }}
                        >
                          <span className="option-number">0{index + 1}</span>
                          <span>{option}</span>
                          <span className="option-check" aria-hidden="true">{resistance === option ? <Check size={13} /> : ''}</span>
                        </button>
                      ))}
                    </div>
                    <span className="options-footnote">YOUR ANSWERS STAY IN THIS BROWSER.</span>
                  </div>
                )}

                {step === 'processing' && (
                  <div className="processing-content" key="processing" aria-live="polite">
                    <div className="processing-emblem"><span /><span /><span /></div>
                    <span className="flow-eyebrow">ARCHIVE / ASSEMBLING</span>
                    <h2 id="experience-title">Finding the thread.</h2>
                    <p className="flow-description">A little space between where you are and where you are going.</p>
                  </div>
                )}

                {step === 'note' && (
                  <div className="note-content" key="note">
                    <div className="note-heading-row">
                      <div>
                        <span className="flow-eyebrow">PRIVATE ARCHIVE <span className="caption-divider">/</span> NOTE 001</span>
                        <h2 id="experience-title">A little further ahead.</h2>
                      </div>
                      <div className="delivered-mark"><Check size={13} strokeWidth={1.7} /><span>DELIVERED</span></div>
                    </div>
                    <div className="letter-card">
                      <span className="letter-mark" aria-hidden="true">S<span>·</span>Z</span>
                      <div className="letter-copy">
                        {noteParagraphs.map((paragraph, index) => (
                          <p className={index === 0 ? 'letter-greeting' : ''} key={`${index}-${paragraph}`}>
                            {paragraph.split('\n').map((line, lineIndex) => (
                              <span key={`${lineIndex}-${line}`}>{lineIndex > 0 && <br />}{line}</span>
                            ))}
                          </p>
                        ))}
                      </div>
                      <div className="letter-footer"><span>FIELD NOTE 001</span><span>FROM YOU, AHEAD</span></div>
                    </div>
                    <div className="note-actions">
                      <button className="copy-button" type="button" onClick={handleCopy}>
                        {copied ? <Check size={15} /> : <Copy size={15} />}
                        <span>{copied ? 'Copied to clipboard' : 'Copy this note'}</span>
                      </button>
                      <button className="note-restart" type="button" onClick={startAnotherNote}>Write another <ArrowUpRight size={13} /></button>
                    </div>
                    <p className="note-privacy">Made from your answers. Stored nowhere. Take it with you.</p>
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
