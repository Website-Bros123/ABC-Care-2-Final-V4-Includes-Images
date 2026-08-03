export default function PageHero({ eyebrow, title, subtitle }) {
  return (
    <section className="page-hero">
      <div className="container">
        <span className="eyebrow on-dark fade-up">{eyebrow}</span>
        <h1 className="fade-up delay-1">{title}</h1>
        {subtitle ? <p className="fade-up delay-2">{subtitle}</p> : null}
      </div>
    </section>
  );
}
