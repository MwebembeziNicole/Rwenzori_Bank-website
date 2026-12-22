import './Goals.css';

const goals = [
  {
    title: 'Save for tomorrow',
    description: 'Put a little aside each month in a Jenga Savings account.',
    link: '#personal',
    image: '/images/goal-save.jpg',
  },
  {
    title: 'Pay school fees',
    description: 'Save for each term, or spread the cost with a school fees loan.',
    link: '#personal',
    image: '/images/goal-fees.jpg',
  },
  {
    title: 'Grow my business',
    description: 'Borrow for stock and take payments from your customers.',
    link: '#business',
    image: '/images/goal-business.jpg',
  },
  {
    title: 'Farm through every season',
    description: 'Pay for inputs and workers before the next planting season.',
    link: '#loans',
    image: '/images/goal-farm.jpg',
  },
];

function Goals() {
  return (
    <section className="goals" id="goals">
      <div className="goals__container">
        <h2>What would you like to do?</h2>

        <div className="goals__grid">
          {goals.map((goal) => (
            <a href={goal.link} className="goal-card" key={goal.title}>
              <img src={goal.image} alt="" loading="lazy" />
              <div>
                <h3>{goal.title}</h3>
                <p>{goal.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Goals;