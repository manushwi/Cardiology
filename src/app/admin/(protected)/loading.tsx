export default function AdminProtectedLoading() {
  return (
    <div className="animate-pulse">
      <div className="mb-5 grid grid-cols-2 gap-3.5 lg:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="rounded-12 h-[120px] bg-white/[0.04]" />
        ))}
      </div>
      <div className="mb-3 h-9 w-16 rounded bg-white/5" />
      <div className="mb-6 flex flex-wrap gap-2">
        {[1, 2, 3, 4, 5, 6, 7].map((i) => (
          <div key={i} className="h-8 w-20 rounded-full bg-white/5" />
        ))}
      </div>
      <div className="grid gap-3.5">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="rounded-12 flex items-center gap-5 p-5">
            <div className="h-10 w-10 shrink-0 rounded-full bg-white/5" />
            <div className="flex-1 space-y-2">
              <div className="h-4 w-40 rounded bg-white/5" />
              <div className="h-3 w-28 rounded bg-white/5" />
            </div>
            <div className="h-6 w-20 rounded-full bg-white/5" />
          </div>
        ))}
      </div>
    </div>
  );
}
