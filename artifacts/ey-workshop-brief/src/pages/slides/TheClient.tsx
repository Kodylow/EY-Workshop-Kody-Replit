export default function TheClient() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg font-body text-text">
      <div className="absolute top-0 right-0 h-full w-[1.2vw] bg-accent" />
      <div className="absolute top-[8vh] left-[6vw]">
        <span className="inline-block font-body font-semibold text-[2.2vw] tracking-[0.2em] uppercase text-accent border border-accent rounded-full px-[1.6vw] py-[0.8vh]">
          02 · The client brief
        </span>
        <h2 className="font-display font-bold text-[4.8vw] tracking-tight mt-[3vh]">
          Your client: a PE-backed studio chain
        </h2>
      </div>
      <div className="absolute left-[6vw] top-[36vh] w-[48vw]">
        <p className="font-body text-[2.3vw] leading-relaxed [text-wrap:pretty]">
          A private equity firm just acquired a chain of martial arts studios
          across California.
        </p>
        <p className="font-body text-[2.3vw] leading-relaxed text-muted mt-[3vh] [text-wrap:pretty]">
          The studios are strong businesses with loyal members — but the web
          presence is holding growth back, and the firm wants it fixed.
        </p>
      </div>
      <div className="absolute right-[10vw] top-[36vh] w-[30vw] bg-white shadow-[0_0.8vh_3vh_rgba(47,48,52,0.08)] rounded-[1vw] p-[2.5vw]">
        <p className="font-body font-semibold text-[2.2vw] tracking-[0.2em] uppercase text-muted">
          Current state
        </p>
        <p className="font-display font-bold text-[2.2vw] mt-[1.5vh] leading-snug">
          One dated Wix site per studio
        </p>
        <p className="font-body text-[2.2vw] text-muted mt-[1.5vh] leading-relaxed [text-wrap:pretty]">
          The Santa Cruz studio's site is in this workspace — it's your
          reference for what the client has today.
        </p>
      </div>
      <p className="absolute bottom-[8vh] left-[6vw] font-body text-[2.2vw] text-muted">
        Fictional scenario, realistic constraints.
      </p>
    </div>
  );
}
