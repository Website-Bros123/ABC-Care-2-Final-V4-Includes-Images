export default function SectionHeading({ eyebrow, title, subtitle, dark = false }) {
  return (
    <div className="section-heading">
      {eyebrow ? <span className={`eyebrow${dark ? " on-dark" : ""}`}>{eyebrow}</span> : null}
      <h2>{title}</h2>
      {subtitle ? <p>{subtitle}</p> : null}
    </div>
  );
}
