const base = import.meta.env.BASE_URL;

export default function Closing() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg font-body text-text">
      <div className="absolute top-0 right-0 h-full w-[1.2vw] bg-accent" />
      <div className="absolute left-[6vw] top-[26vh] max-w-[74vw]">
        <p className="font-body font-semibold text-[2.2vw] tracking-[0.25em] uppercase text-accent">
          Wrap-up
        </p>
        <h2 className="font-display font-bold text-[6vw] leading-[1.05] tracking-tight mt-[3vh] [text-wrap:balance]">
          Open your workspace and start building.
        </h2>
        <p className="font-body text-[2.4vw] text-muted mt-[4vh] max-w-[60vw] [text-wrap:pretty]">
          Ask questions as they come up. Kody will pause for the good ones —
          demos and share-outs at the end.
        </p>
      </div>
      <div className="absolute bottom-[8vh] left-[6vw] flex items-center gap-[2vw]">
        <img
          src={`${base}replit-logo.svg`}
          crossOrigin="anonymous"
          alt="Replit"
          className="h-[4.5vh] w-auto"
        />
        <div className="h-[3.5vh] w-[0.15vw] bg-muted/40" />
        <span className="font-display font-semibold text-[2vw] tracking-tight">
          EY
        </span>
      </div>
    </div>
  );
}
