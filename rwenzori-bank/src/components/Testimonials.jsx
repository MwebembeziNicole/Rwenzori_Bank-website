import { testimonials } from '../data/Testimonials';
import './Testimonials.css';

function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="testimonials__container">
        <h2>What our customers say</h2>

        <div className="testimonials__grid">
          {testimonials.map((testimonial) => (
            <figure className="testimonials__item" key={testimonial.name}>
              <p className="testimonials__product">{testimonial.product}</p>
              <blockquote>“{testimonial.quote}”</blockquote>
              <figcaption>
                <strong>{testimonial.name}</strong>
                <span>{testimonial.role}, {testimonial.town}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="testimonials__note">
          Testimonials are illustrative content created for this portfolio project.
        </p>
      </div>
    </section>
  );
}

export default Testimonials;