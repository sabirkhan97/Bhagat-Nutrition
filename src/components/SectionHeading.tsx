interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export function SectionHeading({ eyebrow, title, description, align = 'left', light = false }: SectionHeadingProps) {
  return (
    <div className={`section-heading ${align === 'center' ? 'text-center' : ''} ${light ? 'section-heading-light' : ''}`}>
      {eyebrow && <p className="eyebrow"><span />{eyebrow}</p>}
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}
