export default function About() {
  return (
    <section className="folio-shell about-section" id="about" aria-labelledby="about-title">
      <figure className="about-portrait">
        <img
          src={import.meta.env.BASE_URL + "avatar.png"}
          alt="Illustrated portrait of Sohom Mondal"
          width={800}
          height={800}
          loading="lazy"
        />
      </figure>
      <div className="about-copy">
        <p className="folio-kicker">About me</p>
        <h2 id="about-title" className="folio-heading">Hi, I’m <em>Sohom.</em></h2>
        <p className="about-lead">I work across frontend development and UI/UX design.</p>
        <p>
          I use React and Tailwind CSS to turn interface ideas into responsive websites.
          My projects span restaurant, retail, publishing, and education concepts.
        </p>
        <dl className="about-details">
          <div>
            <dt className="folio-label">Based in</dt>
            <dd>India</dd>
          </div>
          <div>
            <dt className="folio-label">Focus</dt>
            <dd>Frontend &amp; UI/UX</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
