export default function SectionDivider() {
  return (
    <div className="flex items-center justify-center py-4">
      <div className="flex items-center gap-3">
        <div className="w-8 h-px bg-gold-300/40" />
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-gold-300/50">
          <path d="M6 0L7.5 4.5L12 6L7.5 7.5L6 12L4.5 7.5L0 6L4.5 4.5L6 0Z" fill="currentColor" />
        </svg>
        <div className="w-8 h-px bg-gold-300/40" />
      </div>
    </div>
  );
}
