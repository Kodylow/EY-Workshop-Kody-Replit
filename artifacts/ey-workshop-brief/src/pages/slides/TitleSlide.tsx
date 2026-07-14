const base = import.meta.env.BASE_URL;

export default function TitleSlide() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg font-body text-text">
      <div className="absolute top-0 right-0 h-full w-[1.2vw] bg-accent" />
      <div className="absolute top-[7vh] left-[6vw] flex items-center gap-[1.5vw]">
        <img
          src={`${base}replit-logo.svg`}
          crossOrigin="anonymous"
          alt="Replit"
          className="h-[5vh] w-auto"
        />
        <div className="h-[4vh] w-[0.15vw] bg-muted/40" />
        <span className="font-display font-semibold text-[2.4vw] tracking-tight">
          EY
        </span>
      </div>
      <div className="absolute left-[6vw] top-[32vh] max-w-[70vw]">
        <p className="font-body font-semibold text-[2.2vw] tracking-[0.25em] uppercase text-accent">
          Build Workshop · Client Brief
        </p>
        <h1 className="font-display font-bold text-[7vw] leading-[1.02] tracking-tight mt-[3vh] [text-wrap:balance]">
          A client walks in with a broken web presence.
        </h1>
        <p className="font-body text-[2.6vw] text-muted mt-[4vh] [text-wrap:pretty]">
          You have one session and Replit. Impress them.
        </p>
      </div>
      <div className="absolute bottom-[7vh] left-[6vw] flex items-center gap-[2vw]">
        <div className="w-[6vw] h-[0.5vh] bg-accent" />
        <p className="font-body text-[2.2vw] text-muted">
          Hands-on session for EY consultants · Led by Kody
        </p>
      </div>
    </div>
  );
}
