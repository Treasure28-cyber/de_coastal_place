export function SectionTitle({ eyebrow, children }: { eyebrow: string; children: React.ReactNode }) {
  return <div className="section-title"><p className="eyebrow">{eyebrow}</p><h2>{children}</h2></div>;
}
