import { testimonials } from '../data/testimonials';
import './Testimonials.css';

function TestimonialCard({ testimonial }) {
  return (
    <article className="testimonial-card">
      <div className="testimonial-card__header">
        <div className="testimonial-card__avatar" aria-hidden="true">
          {testimonial.initials}
        </div>

        <div className="testimonial-card__identity">
          <h3>{testimonial.name}</h3>
          <p>
            {testimonial.role} · {testimonial.town}
          </p>
        </div>
      </div>

      <blockquote className="testimonial-card__quote">
        “{testimonial.quote}”
      </blockquote>

      <div className="testimonial-card__footer">
        <div
          className="testimonial-card__rating"
          role="img"
          aria-label={`${testimonial.rating} out of 5 stars`}
        >
          {Array.from({ length: 5 }, (_, index) => (
            <span
              key={index}
              className={
                index < testimonial.rating
                  ? 'star star--filled'
                  : 'star star--empty'
              }
              aria-hidden="true"
            >
              ★
            </span>
          ))}
        </div>

        <span className="testimonial-card__product">
          {testimonial.product}
        </span>
      </div>
    </article>
  );
}

function Testimonials() {
  return (
    <section
      className="testimonials"
      id="testimonials"
      aria-labelledby="testimonials-heading"
    >
      <div className="testimonials__container">

        {/* Section Header */}
        <div className="testimonials__header">
          <div>
            <span className="testimonials__eyebrow">
              COMMUNITY VOICES
            </span>

            <h2 id="testimonials-heading">
              Banking that makes
              <br />
              a difference.
            </h2>
          </div>

          <p>
            From the farm to the family home, we believe banking
            should work around the everyday needs of our customers.
          </p>
        </div>

        {/* Three Testimonials */}
        <div className="testimonials__grid">
          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.name}
              testimonial={testimonial}
            />
          ))}
        </div>

        {/* Portfolio Disclaimer */}
        <p className="testimonials__disclaimer">
          Testimonials are illustrative content created for this
          portfolio project.
        </p>

      </div>
    </section>
  );
}

export default Testimonials;