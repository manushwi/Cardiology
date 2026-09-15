export default function AdminLoading() {
  return (
    <div
      className="flex min-h-screen items-center justify-center px-4"
      style={{ backgroundColor: '#0C0D0B' }}
    >
      <div className="w-full max-w-md animate-pulse">
        <div className="mb-10 flex flex-col items-center">
          <div className="mb-6 h-12 w-12 rounded-lg bg-white/5" />
          <div className="h-6 w-44 rounded bg-white/5" />
          <div className="mt-4 h-9 w-56 rounded-lg bg-white/5" />
        </div>
        <div
          className="rounded-2xl p-8"
          style={{ backgroundColor: '#161714', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          <div className="space-y-5">
            <div>
              <div className="mb-2 h-3 w-24 rounded bg-white/5" />
              <div className="h-11 w-full rounded-lg bg-white/5" />
            </div>
            <div>
              <div className="mb-2 h-3 w-24 rounded bg-white/5" />
              <div className="h-11 w-full rounded-lg bg-white/5" />
            </div>
            <div className="h-12 w-full rounded-full bg-white/5" />
          </div>
        </div>
      </div>
    </div>
  );
}
