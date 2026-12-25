export default function Loading() {
  return (
    <div
      className="editorial-container-narrow flex min-h-[60vh] items-center justify-center py-20"
      role="status"
      aria-live="polite"
    >
      <div className="flex flex-col items-center gap-4">
        <div className="relative h-8 w-8">
          <div className="absolute inset-0 rounded-full border-2 border-border-subtle" />
          <div className="absolute inset-0 rounded-full border-2 border-accent border-t-transparent animate-spin" />
        </div>
        <p className="editorial-eyebrow">Loading</p>
      </div>
    </div>
  )
}
