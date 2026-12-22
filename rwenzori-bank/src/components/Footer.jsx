import './Footer.css';

const columns = [
  {
    title: 'Products',
    links: [
      { label: 'Personal banking', href: '#personal' },
      { label: 'Business banking', href: '#business' },
      { label: 'Loans', href: '#loans' },
      { label: 'Ways to bank', href: '#digital' },
    ],
  },
  {
    title: 'About the bank',
    links: [
      { label: 'Who we are', href: '#about' },
      { label: 'Opening an account', href: '#open-account' },
      { label: 'Customer stories', href: '#testimonials' },
    ],
  },
];

const branches = ['Fort Portal', 'Kasese', 'Kampala', 'Mbarara', 'Hoima', 'Gulu'];

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer__container">
        <div className="footer__main">
          <div>
            <p className="footer__name">Rwenzori Commercial Bank</p>
            <address>
              Head office: Fort Portal, Uganda
              <br />
              <a href="mailto:hello@rwenzoribank.example">
                hello@rwenzoribank.example
              </a>
            </address>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3>{column.title}</h3>
              <ul>
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3>Main branches</h3>
            <ul className="footer__branches">
              {branches.map((branch) => (
                <li key={branch}>{branch}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© 2026 Rwenzori Commercial Bank</p>
          <p>A fictional bank created for a portfolio project.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;