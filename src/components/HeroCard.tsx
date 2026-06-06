export default function InfographikaCard() {
  return (
    <div
      className="relative w-full max-w-sm mx-auto rounded-3xl overflow-hidden shadow-2xl"
      style={{
        background: "linear-gradient(135deg, #0f0f1a 0%, #1a0a2e 40%, #2d1b4e 70%, #1a0a2e 100%)",
        border: "1px solid rgba(139, 92, 246, 0.3)",
      }}
    >
      <div
        className="absolute inset-0 opacity-20"
        style={{
          background: "radial-gradient(ellipse at 30% 20%, rgba(139,92,246,0.4) 0%, transparent 60%)",
        }}
      />
      <div className="relative z-10 p-6 flex flex-col items-center gap-4">
        <div className="self-start">
          <span
            className="px-3 py-1 rounded-full text-xs font-bold"
            style={{
              background: "linear-gradient(90deg, #ff6a00, #ff8c00)",
              color: "#fff",
              letterSpacing: "0.08em",
            }}
          >
            UZUM MARKET
          </span>
        </div>
        <div
          className="text-8xl select-none"
          style={{ filter: "drop-shadow(0 0 24px rgba(139,92,246,0.6))" }}
        >
          📱
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          {["MagSafe", "iPhone 15 Pro", "Shock-proof", "Ultra Slim"].map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full text-xs font-semibold"
              style={{
                background: "rgba(139, 92, 246, 0.18)",
                border: "1px solid rgba(139, 92, 246, 0.45)",
                color: "#c4b5fd",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="w-full h-px" style={{ background: "rgba(139,92,246,0.2)" }} />
        <div className="w-full flex items-center justify-between">
          <div>
            <p className="text-white font-bold text-base leading-tight">iPhone 15 Pro Chexol</p>
            <p className="text-purple-300 text-xs mt-0.5 opacity-70">Premium Series</p>
          </div>
          <div className="text-right">
            <p className="font-extrabold text-xl" style={{ color: "#ff8c00" }}>89 000</p>
            <p className="text-purple-300 text-xs opacity-70">so&apos;m</p>
          </div>
        </div>
        <button
          className="w-full py-2.5 rounded-xl text-sm font-bold text-white transition-all"
          style={{
            background: "linear-gradient(90deg, #7c3aed, #a855f7)",
            boxShadow: "0 4px 20px rgba(124,58,237,0.4)",
          }}
        >
          Uzumda ko&apos;rish →
        </button>
      </div>
    </div>
  );
}
