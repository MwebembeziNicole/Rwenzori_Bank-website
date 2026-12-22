import { Link } from 'react-router-dom';
import './Services.css';

function Services() {
  return (
    <section
      className="services"
      id="services"
      aria-labelledby="services-heading"
    >
      <div className="services__container">

        {/* Section Header */}
        <div className="services__header">
          <h2 id="services-heading">
            What can we help you with?
          </h2>

          <Link to="/services" className="services__all-link">
            See all services <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* Services Grid */}
        <div className="services__grid">

          {/* Personal Banking */}
          <Link
            to="/personal-banking"
            className="service-card service-card--personal"
            aria-label="Explore Personal Banking"
          >
            <div className="service-card__image personal__image">
              <img
                src="/images/credit.jpg"
                alt="Customer using banking services to manage personal finances."
                loading="lazy"
              />
            </div>

            <div className="personal__content">
              <span className="service-card__arrow" aria-hidden="true">
                →
              </span>

              <h3>Personal Banking</h3>

              <p>
                Savings, current and school-fees accounts you can open
                with just your National ID.
              </p>

              <span className="personal__fact">
                Open from UGX 10,000
              </span>
            </div>
          </Link>

          {/* Loans */}
          <Link
            to="/loans"
            className="service-card service-card--loans"
            aria-label="Explore our loan options"
          >
            <span className="service-card__arrow" aria-hidden="true">
              →
            </span>

            <div className="loans__content">
              <span className="loans__highlight">48 hrs</span>

              <span className="loans__label">
                From application to loan decision
              </span>

              <h3>Loans</h3>

              <p>
                Personal, school-fees and farm loans with repayments
                that follow your harvest season.
              </p>
            </div>

            <div className="loans__image">
              <img
                src="/images/loans.jpg"
                alt="Customer accessing financial support through banking services."
                loading="lazy"
              />
            </div>
          </Link>

          {/* Business Banking */}
          <Link
            to="/business-banking"
            className="service-card service-card--business"
            aria-label="Explore Business Banking"
          >
            <span className="service-card__arrow" aria-hidden="true">
              →
            </span>

            <div className="business__content">
              <h3>Business Banking</h3>

              <p>
                Merchant codes, bulk payments and mobile money
                collections for shops, traders and SACCOs.
              </p>
            </div>

            <div className="business__image">
              <img
                src="/images/credit-card.jpg"
                alt="Bank card representing convenient business payment services."
                loading="lazy"
              />
            </div>
          </Link>

          {/* Digital Banking */}
          <Link
            to="/digital-banking"
            className="service-card service-card--digital"
            aria-label="Explore Digital Banking"
          >
            <div className="digital__content">
              <span className="digital__highlight">*270#</span>

              <span className="digital__label">
                Bank without data — on any phone
              </span>

              <h3>Digital Banking</h3>

              <p>
                Check your balance, pay bills and send money by app,
                internet banking or USSD.
              </p>
            </div>

            <div className="digital__image">
              <img
                src="/images/manphone.jpg"
                alt="Customer using a mobile phone to access digital banking."
                loading="lazy"
              />
            </div>

            <span className="service-card__arrow" aria-hidden="true">
              →
            </span>
          </Link>

        </div>
      </div>
    </section>
  );
}

export default Services;