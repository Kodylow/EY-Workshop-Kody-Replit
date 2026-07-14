export default function KickTheTires() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-accent font-body text-white">
      <div className="absolute inset-0 flex flex-col justify-center px-[8vw]">
        <p className="font-body font-semibold text-[2.2vw] tracking-[0.25em] uppercase text-white/70">
          The one rule
        </p>
        <h2 className="font-display font-bold text-[6.6vw] leading-[1.05] tracking-tight mt-[3vh] max-w-[80vw] [text-wrap:balance]">
          The best way to learn is to kick the tires and build.
        </h2>
        <p className="font-body text-[2.4vw] text-white/80 mt-[4vh] max-w-[62vw] [text-wrap:pretty]">
          Try things. Break things. Ask the agent for something ambitious and
          see what happens.
        </p>
      </div>
      <div className="absolute bottom-[7vh] left-[8vw] w-[8vw] h-[0.6vh] bg-white/60" />
    </div>
  );
}
