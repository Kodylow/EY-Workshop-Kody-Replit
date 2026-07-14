export default function WhatYouTouch() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg font-body text-text">
      <div className="absolute top-0 right-0 h-full w-[1.2vw] bg-accent" />
      <div className="absolute top-[8vh] left-[6vw]">
        <span className="inline-block font-body font-semibold text-[2.2vw] tracking-[0.2em] uppercase text-accent border border-accent rounded-full px-[1.6vw] py-[0.8vh]">
          04 · Why this exercise
        </span>
        <h2 className="font-display font-bold text-[4.8vw] tracking-tight mt-[3vh] max-w-[75vw]">
          One brief, most of the platform
        </h2>
      </div>
      <div className="absolute left-[6vw] right-[8vw] top-[38vh] flex flex-wrap gap-[1.5vw] content-start">
        <span className="font-body font-semibold text-[2.4vw] border border-text/30 rounded-full px-[2.2vw] py-[1.4vh]">
          Web apps
        </span>
        <span className="font-body font-semibold text-[2.4vw] border border-text/30 rounded-full px-[2.2vw] py-[1.4vh]">
          Mobile apps
        </span>
        <span className="font-body font-semibold text-[2.4vw] border border-text/30 rounded-full px-[2.2vw] py-[1.4vh]">
          Agent-driven builds
        </span>
        <span className="font-body font-semibold text-[2.4vw] border border-text/30 rounded-full px-[2.2vw] py-[1.4vh]">
          Design &amp; branding
        </span>
        <span className="font-body font-semibold text-[2.4vw] border border-text/30 rounded-full px-[2.2vw] py-[1.4vh]">
          Databases
        </span>
        <span className="font-body font-semibold text-[2.4vw] border border-text/30 rounded-full px-[2.2vw] py-[1.4vh]">
          Deployment
        </span>
        <span className="font-body font-semibold text-[2.4vw] border border-text/30 rounded-full px-[2.2vw] py-[1.4vh]">
          Slides
        </span>
      </div>
      <p className="absolute bottom-[10vh] left-[6vw] right-[10vw] font-body text-[2.4vw] text-muted [text-wrap:pretty]">
        Whatever you hit first is a feature worth knowing — that's the point of
        the brief.
      </p>
    </div>
  );
}
