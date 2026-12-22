import './Services.css';

const services = [
  {
    id: 'personal',
    title: 'Personal banking',
    text: 'Everyday accounts for salaries, savings and family expenses.',
    items: ['Jenga Savings', 'Current account', 'School fees account', 'Fixed deposit'],
  },
  {
    id: 'business',
    title: 'Business banking',
    text: 'For shops, traders, SACCOs and growing companies.',
    items: ['Biashara Business Account', 'Merchant payments', 'Bulk salary payments', 'SACCO accounts'],
  },
  {
    id: 'loans',
    title: 'Loans',
    text: 'Borrow for school, the farm, a home or your stock.',
    items: ['Mavuno Agri Loan', 'School fees loan', 'Salary loan', 'Business loan'],
  },
  {
    id: 'digital',
    title: 'Ways to bank',
    text: 'Use whichever is closest to you.',
    items: ['RCB Mobile app', 'Internet banking', 'Bank agents', 'Branches and ATMs'],
  },
];

function Services() {
  return (
    <section className="services" id="services">
      <div className="services__container">
        <h2>Products and services</h2>

        <div className="services__grid">
          {services.map((service) => (
            <div className="services__column" id={service.id} key={service.id}>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <ul>
                {service.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;