export default function SectionHeader({ eyebrow, title, description, action }) {
  return (
    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
      <div>
        {eyebrow && (
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-teal-600 mb-1.5">{eyebrow}</p>
        )}
        <h1 className="font-display text-2xl md:text-[28px] font-semibold text-ink">{title}</h1>
        {description && <p className="text-slate-500 mt-1.5 max-w-xl text-[15px]">{description}</p>}
      </div>
      {action}
    </div>
  );
}
