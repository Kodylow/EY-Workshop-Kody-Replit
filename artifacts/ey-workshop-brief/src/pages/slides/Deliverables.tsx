export default function Deliverables() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg font-body text-text">
      <div className="absolute top-0 right-0 h-full w-[1.2vw] bg-accent" />
      <div className="absolute top-[8vh] left-[6vw]">
        <span className="inline-block font-body font-semibold text-[2.2vw] tracking-[0.2em] uppercase text-accent border border-accent rounded-full px-[1.6vw] py-[0.8vh]">
          03 · What you deliver
        </span>
        <h2 className="font-display font-bold text-[4.8vw] tracking-tight mt-[3vh]">
          Three deliverables per team
        </h2>
      </div>
      <div className="absolute left-[6vw] right-[8vw] top-[36vh] grid grid-cols-3 gap-[2.5vw]">
        <div className="border-t-[0.6vh] border-accent pt-[3vh]">
          <p className="font-body font-semibold text-[2.2vw] tracking-[0.2em] uppercase text-muted">
            Deliverable A
          </p>
          <p className="font-display font-bold text-[2.4vw] mt-[1.5vh] leading-snug">
            A 4-slide deck in EY format
          </p>
          <p className="font-body text-[2.2vw] text-muted mt-[1.5vh] leading-relaxed [text-wrap:pretty]">
            Problem · Solution · Demo · What I learned
          </p>
        </div>
        <div className="border-t-[0.6vh] border-accent pt-[3vh]">
          <p className="font-body font-semibold text-[2.2vw] tracking-[0.2em] uppercase text-muted">
            Deliverable B
          </p>
          <p className="font-display font-bold text-[2.4vw] mt-[1.5vh] leading-snug">
            A rebuilt, fully working website
          </p>
          <p className="font-body text-[2.2vw] text-muted mt-[1.5vh] leading-relaxed [text-wrap:pretty]">
            Featureful — you define what that means. Impress the client.
          </p>
        </div>
        <div className="border-t-[0.6vh] border-accent pt-[3vh]">
          <p className="font-body font-semibold text-[2.2vw] tracking-[0.2em] uppercase text-muted">
            Deliverable C
          </p>
          <p className="font-display font-bold text-[2.4vw] mt-[1.5vh] leading-snug">
            A working mobile companion app
          </p>
          <p className="font-body text-[2.2vw] text-muted mt-[1.5vh] leading-relaxed [text-wrap:pretty]">
            Branding unified with the new website.
          </p>
        </div>
      </div>
      <p className="absolute bottom-[8vh] left-[6vw] font-body text-[2.2vw] text-muted">
        All three ship from Replit by the end of the session.
      </p>
    </div>
  );
}
