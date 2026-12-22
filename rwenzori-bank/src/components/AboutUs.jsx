import { Link } from 'react-router-dom';
import './AboutUs.css';

function AboutUs() {
  return (
    <section
      className="about-us"
      id="about"
      aria-labelledby="about-us-heading"
    >
      <div className="about-us__container">

        {/* Left: Bank Story */}
        <div className="about-us__content">

          <p className="about-us__eyebrow">
            OUR STORY
          </p>

          <h2 id="about-us-heading">
            Rooted in Uganda.
            <br />
            Growing with you.
          </h2>

          <p className="about-us__intro">
            At Rwenzori Commercial Bank, we believe that access
            to the right financial services can transform lives,
            strengthen businesses and create opportunities for
            communities.
          </p>

          <p className="about-us__story">
            Inspired by the strength and beauty of the Rwenzori
            Mountains, our vision is to bring dependable,
            accessible and innovative banking closer to the
            people and businesses that drive Uganda forward.
          </p>

          <Link
            to="/about"
            className="about-us__link"
            aria-label="Discover the story of Rwenzori Commercial Bank"
          >
            Discover our story
            <span aria-hidden="true">→</span>
          </Link>

          <div className="about-us__signature">
            <span className="about-us__signature-line" />
            <span>Reach higher. Bank closer.</span>
          </div>

        </div>

        {/* Right: Image */}
        <div className="about-us__visual">

          <img
            src="/images/coffe.jpg"
            alt="A Ugandan farmer standing in a green agricultural field."
            loading="lazy"
          />

          {/* Image Information Panel */}
          <div className="about-us__image-panel">

            <span className="about-us__panel-label">
              OUR COMMITMENT
            </span>

            <h3>
              Banking closer
              to the people
              who matter.
            </h3>

            <span
              className="about-us__panel-arrow"
              aria-hidden="true"
            >
              ↗
            </span>

          </div>

        </div>

      </div>
    </section>
  );
}

export default AboutUs;