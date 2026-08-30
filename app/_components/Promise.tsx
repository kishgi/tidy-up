export default function Promise() {
  return (
    <section
      className="promise-section section"
      aria-labelledby="promise-heading"
    >
      <div className="container">
        <div className="max-w-2xl">
          <p
            className="label-sm mb-6"
            style={{ color: "rgba(127,166,154,0.9)" }}
          >
            The Tidy Up promise
          </p>

          <h2
            id="promise-heading"
            className="heading-xl mb-6"
            style={{ color: "var(--color-warm-white)" }}
          >
            Your home is personal.
            <br />
            We treat it that way.
          </h2>

          <p
            className="body-lg mb-8"
            style={{ color: "rgba(248,247,242,0.75)", maxWidth: "38rem" }}
          >
            Tidy Up was created to make professional home cleaning simpler,
            clearer and more trustworthy. We're a new company, and our
            reputation starts with how we treat every home from day one.
          </p>

          <div
            className="w-16 h-px"
            style={{ backgroundColor: "rgba(127,166,154,0.5)" }}
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}
