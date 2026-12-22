import './WhyChooseUs.css';

const requirements = [
  { item: 'Identification', detail: 'National ID, or passport' },
  { item: 'Photo', detail: 'One recent passport-size photo' },
  { item: 'Phone number', detail: 'Registered in your own name' },
  { item: 'First deposit', detail: 'UGX 20,000' },
  { item: 'Monthly fee', detail: 'None on Jenga Savings' },
];

function WhyChooseUs() {
  return (
    <section className="open-account" id="open-account">
      <div className="open-account__container">
        <div>
          <h2>Opening an account</h2>
          <p>
            Bring these to any branch or bank agent. It takes about 20 minutes,
            and you leave with your account number.
          </p>
          <p>
            Opening a business account? You will also need your certificate of
            registration and TIN.
          </p>
        </div>

        <div>
          <table>
            <tbody>
              {requirements.map((row) => (
                <tr key={row.item}>
                  <th scope="row">{row.item}</th>
                  <td>{row.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="open-account__note">
            Rwenzori Commercial Bank is a fictional bank created for a
            portfolio project. No real accounts are offered.
          </p>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;