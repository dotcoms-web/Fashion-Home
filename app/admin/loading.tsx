// Shown instantly when you tap a link in the admin, while the next page loads.
export default function AdminLoading() {
  return (
    <div aria-busy="true" aria-label="Loading" className="animate-pulse">
      <div className="h-8 w-44 rounded-lg bg-sand" />
      <div className="mt-8 space-y-4">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center gap-3">
            <div className="h-14 w-14 rounded-lg bg-sand" />
            <div className="flex-1 space-y-2"><div className="h-4 w-1/2 rounded bg-sand" /><div className="h-3 w-1/3 rounded bg-sand" /></div>
          </div>
        ))}
      </div>
    </div>
  );
}
