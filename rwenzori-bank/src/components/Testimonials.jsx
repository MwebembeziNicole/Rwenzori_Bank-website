import { testimonials } from '../data/Testimonials';
import './Testimonials.css';

function TestimonialCard({ testimonial }) {
  return (
    <article className="testimonial-card">
      <div className="testimonial-card__header">
        <div className="testimonial-card__avatar">
          {testimonial.initials}
        </div>

        <div className="testimonial-card__identity">
          <h3>{testimonial.name}</h3>
          <p>{testimonial.role} · {testimonial.town}</p>
        </div>
      </div>

      <blockquote className="testimonial-card__quote">
        “{testimonial.quote}”
      </blockquote>

      <div className="testimonial-card__footer">
        <div
          className="testimonial-card__rating"
          aria-label={`${testimonial.rating} out of 5 stars`}
        >
          {Array.from({ length: 5 }, (_, index) => (
            <span
              key={index}
              className={index < testimonial.rating ? 'star star--filled' : 'star star--empty'}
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
    <section className="testimonials" id="testimonials">
      <div className="testimonials__container">

        <div className="testimonials__header">
          <div>
            <span className="testimonials__eyebrow">
              COMMUNITY VOICES
            </span>

            <h2>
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

        <div className="testimonials__grid">
          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.name}
              testimonial={testimonial}
            />
          ))}
        </div>

       

      </div>
    </section>
  );
}

export default Testimonials;