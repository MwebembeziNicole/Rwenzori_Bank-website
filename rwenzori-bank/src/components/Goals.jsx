import { Link } from 'react-router-dom';
import './Goals.css';

const goals = [
  {
    id: 1,
    title: 'Save for tomorrow',
    description:
      'Build your savings and prepare for the things that matter most.',
    linkText: 'Learn more about savings',
    link: '/personal-banking',
    image: '/images/goal-save.jpg',
    imageAlt: 'Person putting money aside for future savings.',
    color: 'gold',
  },
  {
    id: 2,
    title: 'Pay school fees',
    description:
      'Plan ahead for school fees and keep your children’s education on track.',
    linkText: 'Learn more about school fees',
    link: '/personal-banking',
    image: '/images/goal-fees.jpg',
    imageAlt: 'Parent preparing to pay school fees.',
    color: 'green',
  },
  {
    id: 3,
    title: 'Grow my business',
    description:
      'Get the financial support you need to manage stock and grow your business.',
    linkText: 'Learn more about business loans',
    link: '/loans',
    image: '/images/goal-business.jpg',
    imageAlt: 'Small business owner serving a customer.',
    color: 'navy',
  },
  {
    id: 4,
    title: 'Farm through every season',
    description:
      'Get support for farm inputs, workers and the next planting season.',
    linkText: 'Learn more about Mavuno Agri Loan',
    link: '/loans',
    image: '/images/goal-farm.jpg',
    imageAlt: 'Ugandan farmer working in a green agricultural field.',
    color: 'gold',
  },
];

function GoalCard({ goal }) {
  return (
    <article className={`goal-card goal-card--${goal.color}`}>
      <div className="goal-card__image-wrapper">
        <img
          className="goal-card__image"
          src={goal.image}
          alt={goal.imageAlt}
          loading="lazy"
        />
      </div>

      <div className="goal-card__content">
        <h3>{goal.title}</h3>

        <p>{goal.description}</p>

        <Link to={goal.link} className="goal-card__link">
          {goal.linkText}
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}

function Goals() {
  return (
    <section
      className="goals"
      id="goals"
      aria-labelledby="goals-heading"
    >
      <div className="goals__container">
        <div className="goals__header">
          <span className="goals__eyebrow">
            BANKING AROUND YOUR NEEDS
          </span>

          <h2 id="goals-heading">Your goals, our priority</h2>

          <div className="goals__underline"></div>
        </div>

        <div className="goals__grid">
          {goals.map((goal) => (
            <GoalCard key={goal.id} goal={goal} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Goals;