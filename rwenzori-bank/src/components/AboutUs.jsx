import { Link } from 'react-router-dom';
import './AboutUs.css';

function AboutUs() {
  return (
    <section className="about-us" id="about">

      <div className="about-us__container">

        {/* Left: Bank Story */}
        <div className="about-us__content">

          <p className="about-us__eyebrow">
            OUR STORY
          </p>

          <h2>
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

          <Link to="/about" className="about-us__link">
            Discover Our Story
            <span aria-hidden="true">→</span>
          </Link>

          <div className="about-us__signature">
            <span className="about-us__signature-line"></span>
            <span>Reach higher. Bank closer.</span>
          </div>

        </div>

        {/* Right: Image */}
        <div className="about-us__visual">

          <img
            src="/images/coffe.jpg"
            alt="A Ugandan farmer standing in a green agricultural field."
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

            <span className="about-us__panel-arrow">
              ↗
            </span>

          </div>

        </div>

      </div>

    </section>
  );
}

export default AboutUs;