export default function ComingSoonPage() {
  return (
    <main className="min-h-screen bg-[#0c0c0f] text-zinc-100 flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Subtle gradient orbs */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[480px] h-[320px] rounded-full bg-amber-500/10 blur-[120px] pointer-events-none"
        aria-hidden
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-[320px] h-[320px] rounded-full bg-violet-500/10 blur-[100px] pointer-events-none"
        aria-hidden
      />

      <div className="relative z-10 text-center max-w-lg">
        <p className="text-sm font-medium tracking-[0.35em] uppercase text-amber-400/90 mb-6">
          We&apos;re building something new
        </p>
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-white mb-4">
          Coming Soon
        </h1>
        <p className="text-zinc-400 text-lg leading-relaxed">
          Stay tuned. We&apos;ll be here before you know it.
        </p>
      </div>
    </main>
  );
}
