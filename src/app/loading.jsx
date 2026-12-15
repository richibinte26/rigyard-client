export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center" role="status">
      <div className="size-12 animate-spin rounded-full border-4 border-stone-300 border-t-amber-400" />
      <span className="sr-only">Loading</span>
    </div>
  );
}