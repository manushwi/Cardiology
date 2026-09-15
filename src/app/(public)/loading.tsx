export default function PublicLoading() {
  return (
    <div className="bg-dark-bg relative min-h-screen">
      <div className="animate-pulse">
        {/* Hero skeleton */}
        <section className="relative flex flex-col items-center justify-center overflow-hidden px-6 py-24 md:min-h-[70vh]">
          <div className="w-52 rounded-full bg-white/5 pb-2 font-mono text-[11px] tracking-[0.25em] text-transparent uppercase">
            loading
          </div>
          <div className="mt-6 h-10 w-4/5 max-w-2xl rounded-lg bg-white/5 md:h-14" />
          <div className="mt-3 h-10 w-3/5 max-w-xl rounded-lg bg-white/5 md:h-14" />
          <div className="mt-2 h-10 w-2/5 max-w-md rounded-lg bg-white/5 md:h-14" />
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
            <div className="h-12 w-48 rounded-full bg-white/5" />
            <div className="h-12 w-48 rounded-full bg-white/5" />
          </div>
          <div className="mt-12 flex w-full max-w-2xl flex-col gap-2 rounded-2xl bg-white/[0.04] p-4 sm:flex-row sm:items-center">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex flex-1 items-center gap-3 rounded-full p-2">
                <div className="h-10 w-10 shrink-0 rounded-full bg-white/5" />
                <div className="flex-1 space-y-2">
                  <div className="h-3 w-24 rounded-full bg-white/5" />
                  <div className="h-2.5 w-16 rounded-full bg-white/5" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section skeletons */}
        <section className="mx-auto max-w-7xl px-6 py-20">
          <div className="mx-auto mb-12 h-8 w-64 rounded-lg bg-white/5" />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="rounded-2xl bg-white/[0.04] p-6">
                <div className="mb-4 h-12 w-12 rounded-full bg-white/5" />
                <div className="mb-3 h-4 w-3/4 rounded-lg bg-white/5" />
                <div className="h-3 w-full rounded bg-white/5" />
                <div className="mt-2 h-3 w-2/3 rounded bg-white/5" />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
