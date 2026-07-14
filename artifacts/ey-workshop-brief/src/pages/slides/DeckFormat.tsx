export default function DeckFormat() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg font-body text-text">
      <div className="absolute top-0 right-0 h-full w-[1.2vw] bg-accent" />
      <div className="absolute top-[8vh] left-[6vw]">
        <span className="inline-block font-body font-semibold text-[2.2vw] tracking-[0.2em] uppercase text-accent border border-accent rounded-full px-[1.6vw] py-[0.8vh]">
          03 · What you deliver
        </span>
        <h2 className="font-display font-bold text-[4.8vw] tracking-tight mt-[3vh]">
          The 4-slide deck, slide by slide
        </h2>
      </div>
      <div className="absolute left-[6vw] right-[8vw] top-[38vh] grid grid-cols-4 gap-[2vw]">
        <div className="bg-white rounded-[1vw] shadow-[0_0.8vh_3vh_rgba(47,48,52,0.08)] p-[2vw] aspect-video flex flex-col justify-between">
          <p className="font-body font-semibold text-[2.2vw] text-accent">1</p>
          <div>
            <p className="font-display font-bold text-[2.4vw]">Problem</p>
            <p className="font-body text-[2.2vw] text-muted mt-[0.8vh]">
              What's broken for the client
            </p>
          </div>
        </div>
        <div className="bg-white rounded-[1vw] shadow-[0_0.8vh_3vh_rgba(47,48,52,0.08)] p-[2vw] aspect-video flex flex-col justify-between">
          <p className="font-body font-semibold text-[2.2vw] text-accent">2</p>
          <div>
            <p className="font-display font-bold text-[2.4vw]">Solution</p>
            <p className="font-body text-[2.2vw] text-muted mt-[0.8vh]">
              What you built and why
            </p>
          </div>
        </div>
        <div className="bg-white rounded-[1vw] shadow-[0_0.8vh_3vh_rgba(47,48,52,0.08)] p-[2vw] aspect-video flex flex-col justify-between">
          <p className="font-body font-semibold text-[2.2vw] text-accent">3</p>
          <div>
            <p className="font-display font-bold text-[2.4vw]">Demo</p>
            <p className="font-body text-[2.2vw] text-muted mt-[0.8vh]">
              Show it working, live
            </p>
          </div>
        </div>
        <div className="bg-white rounded-[1vw] shadow-[0_0.8vh_3vh_rgba(47,48,52,0.08)] p-[2vw] aspect-video flex flex-col justify-between">
          <p className="font-body font-semibold text-[2.2vw] text-accent">4</p>
          <div>
            <p className="font-display font-bold text-[2.4vw]">What I learned</p>
            <p className="font-body text-[2.2vw] text-muted mt-[0.8vh]">
              Your takeaways from building
            </p>
          </div>
        </div>
      </div>
      <p className="absolute bottom-[8vh] left-[6vw] font-body text-[2.2vw] text-muted">
        Standard EY format — keep it tight, lead with the demo.
      </p>
    </div>
  );
}
