import { Link } from 'react-router-dom';
import './DigitalBanking.css';

const digitalFeatures = [
  {
    number: '01',
    title: 'Mobile Banking App',
    description:
      'Manage your accounts, check balances and make transactions using your smartphone.',
  },
  {
    number: '02',
    title: 'Internet Banking',
    description:
      'Access your banking services online and manage your finances wherever you are.',
  },
  {
    number: '03',
    title: 'USSD Banking',
    description:
      'Use *270# to access selected banking services, even without an internet connection.',
  },
];

function DigitalBanking() {
  return (
    <section className="digital-banking" id="digital-banking">
      <div className="digital-banking__container">

        {/* Text Content */}
        <div className="digital-banking__content">

          <p className="digital-banking__eyebrow">
            BANKING AT YOUR FINGERTIPS
          </p>

          <h2>
            Your bank.
            <br />
            Your phone.
            <br />
            Your time.
          </h2>

          <p className="digital-banking__intro">
            Banking should fit into your life. Access your money,
            make payments and manage your finances through convenient
            digital banking channels.
          </p>

          {/* Digital Banking Features */}
          <div className="digital-banking__features">

            {digitalFeatures.map((feature) => (
              <article
                className="digital-banking__feature"
                key={feature.number}
              >
                <span className="digital-banking__number">
                  {feature.number}
                </span>

                <div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              </article>
            ))}

          </div>

          <Link
            to="/digital-banking"
            className="digital-banking__button"
          >
            Explore Digital Banking
            <span aria-hidden="true">→</span>
          </Link>

        </div>

        {/* Image */}
        <div className="digital-banking__visual">
          <img
            src="/images/manphone.jpg"
            alt="Customer using a mobile phone to access digital banking services."
          />

          <div className="digital-banking__image-label">
            <span className="digital-banking__image-dot"></span>
            Banking that moves with you
          </div>
        </div>

      </div>
    </section>
  );
}

export default DigitalBanking;