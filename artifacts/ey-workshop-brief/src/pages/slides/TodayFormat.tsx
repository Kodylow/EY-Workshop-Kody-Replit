export default function TodayFormat() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg font-body text-text">
      <div className="absolute top-0 right-0 h-full w-[1.2vw] bg-accent" />
      <div className="absolute top-[8vh] left-[6vw]">
        <span className="inline-block font-body font-semibold text-[2.2vw] tracking-[0.2em] uppercase text-accent border border-accent rounded-full px-[1.6vw] py-[0.8vh]">
          01 · How today works
        </span>
        <h2 className="font-display font-bold text-[4.8vw] tracking-tight mt-[3vh]">
          This is a learning exercise about Replit
        </h2>
      </div>
      <div className="absolute left-[6vw] right-[8vw] top-[38vh] grid grid-cols-3 gap-[3vw]">
        <div className="border-t-[0.6vh] border-accent pt-[3vh]">
          <p className="font-display font-bold text-[2.6vw]">Self-guided</p>
          <p className="font-body text-[2.4vw] text-muted mt-[1.5vh] leading-relaxed [text-wrap:pretty]">
            Most of the session is you and your team building. No lectures, no
            step-by-step tutorial.
          </p>
        </div>
        <div className="border-t-[0.6vh] border-accent pt-[3vh]">
          <p className="font-display font-bold text-[2.6vw]">Pause points</p>
          <p className="font-body text-[2.4vw] text-muted mt-[1.5vh] leading-relaxed [text-wrap:pretty]">
            When you get stuck or ask a good question, Kody pauses the room for
            a short spiel on the relevant Replit feature.
          </p>
        </div>
        <div className="border-t-[0.6vh] border-accent pt-[3vh]">
          <p className="font-display font-bold text-[2.6vw]">Explore freely</p>
          <p className="font-body text-[2.4vw] text-muted mt-[1.5vh] leading-relaxed [text-wrap:pretty]">
            The goal is to see what Replit can do, not to follow a script.
            Detours are encouraged.
          </p>
        </div>
      </div>
      <p className="absolute bottom-[8vh] left-[6vw] font-body text-[2.2vw] text-muted">
        Questions are welcome at any point — they make the session better.
      </p>
    </div>
  );
}
