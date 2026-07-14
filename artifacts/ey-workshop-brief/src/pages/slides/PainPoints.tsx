export default function PainPoints() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg font-body text-text">
      <div className="absolute top-0 right-0 h-full w-[1.2vw] bg-accent" />
      <div className="absolute top-[8vh] left-[6vw]">
        <span className="inline-block font-body font-semibold text-[2.2vw] tracking-[0.2em] uppercase text-accent border border-accent rounded-full px-[1.6vw] py-[0.8vh]">
          02 · The client brief
        </span>
        <h2 className="font-display font-bold text-[4.8vw] tracking-tight mt-[3vh]">
          Two problems the client wants solved
        </h2>
      </div>
      <div className="absolute left-[6vw] right-[8vw] top-[38vh] grid grid-cols-2 gap-[3vw]">
        <div className="bg-white rounded-[1vw] shadow-[0_0.8vh_3vh_rgba(47,48,52,0.08)] p-[2.8vw]">
          <p className="font-display font-bold text-[5vw] text-accent leading-none">
            01
          </p>
          <p className="font-display font-bold text-[2.6vw] mt-[2vh] leading-snug">
            Massive bounce rates
          </p>
          <p className="font-body text-[2.4vw] text-muted mt-[1.5vh] leading-relaxed [text-wrap:pretty]">
            Prospects and existing members land on pages and leave without
            interacting. The sites give visitors nothing to do.
          </p>
        </div>
        <div className="bg-white rounded-[1vw] shadow-[0_0.8vh_3vh_rgba(47,48,52,0.08)] p-[2.8vw]">
          <p className="font-display font-bold text-[5vw] text-accent leading-none">
            02
          </p>
          <p className="font-display font-bold text-[2.6vw] mt-[2vh] leading-snug">
            A rented mobile app
          </p>
          <p className="font-body text-[2.4vw] text-muted mt-[1.5vh] leading-relaxed [text-wrap:pretty]">
            Members use Fit by Wix today. The client wants a mobile property
            they own — usable and customizable across all studios.
          </p>
        </div>
      </div>
    </div>
  );
}
