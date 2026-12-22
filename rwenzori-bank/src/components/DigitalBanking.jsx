import { useState } from 'react';
import { Link } from 'react-router-dom';
import './DigitalBanking.css';

function Icon({ name, size = 20 }) {
  const icons = {
    eye: (
      <>
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
        <path d="M10 21h4" />
      </>
    ),
    send: <path d="m22 2-7 20-4-9-9-4Z M22 2 11 13" />,
    wallet: (
      <>
        <rect x="2" y="5" width="20" height="15" rx="3" />
        <path d="M2 9h20M16 14h2" />
      </>
    ),
    phone: (
      <>
        <rect x="6" y="2" width="12" height="20" rx="2" />
        <path d="M11 18h2" />
      </>
    ),
    card: (
      <>
        <rect x="2" y="4" width="20" height="16" rx="3" />
        <path d="M2 9h20M6 15h4" />
      </>
    ),
    shield: (
      <>
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    wifi: (
      <>
        <path d="M5 9a11 11 0 0 1 14 0" />
        <path d="M8 12a7 7 0 0 1 8 0" />
        <path d="M11 15a2 2 0 0 1 2 0" />
        <path d="M12 19h.01" />
      </>
    ),
    signal: (
      <>
        <path d="M3 20h2V15H3zM8 20h2V11H8zM13 20h2V7h-2zM18 20h2V3h-2z" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name] || <circle cx="12" cy="12" r="9" />}
    </svg>
  );
}

const transactions = [
  {
    icon: '↓',
    name: 'MTN MoMo top-up',
    date: 'Today, 10:24 AM',
    amount: '+UGX 150,000',
    type: 'income',
  },
  {
    icon: '↗',
    name: 'UMEME Yaka',
    date: 'Today, 9:15 AM',
    amount: '-UGX 50,000',
    type: 'expense',
  },
  {
    icon: '▣',
    name: "School fees – St. Mary's",
    date: 'Yesterday',
    amount: '-UGX 820,000',
    type: 'expense',
  },
  {
    icon: '↓',
    name: 'Salary',
    date: 'Yesterday',
    amount: '+UGX 1,200,000',
    type: 'income',
  },
];

const quickActions = [
  { icon: 'wallet', label: 'View balances' },
  { icon: 'send', label: 'Send money' },
  { icon: 'phone', label: 'Pay bills' },
  { icon: 'card', label: 'Manage cards' },
];

function PhoneStatusBar() {
  return (
    <div className="phone-status">
      <span>9:41</span>

      <div className="phone-status__icons">
        <Icon name="signal" size={14} />
        <Icon name="wifi" size={14} />

        <span className="phone-battery">
          <span />
        </span>
      </div>
    </div>
  );
}

function MainPhone() {
  const [showBalance, setShowBalance] = useState(true);

  return (
    <div
      className="phone phone--main"
      role="img"
      aria-label="Illustration of the RCB Mobile home screen"
    >
      <div className="phone__side-button phone__side-button--left" />

      <div className="phone__screen">
        <div className="phone__island" />

        <PhoneStatusBar />

        <div className="phone-app">
          <div className="phone-app__header">
            <div className="phone-app__welcome">
              <div className="phone-app__logo">R</div>

              <div>
                <span>Good morning,</span>
                <strong>Sarah</strong>
              </div>
            </div>

            <button
              className="phone-app__bell"
              type="button"
              aria-label="Notifications"
              tabIndex={-1}
            >
              <Icon name="bell" size={19} />
              <span />
            </button>
          </div>

          <div className="phone-balance">
            <div className="phone-balance__top">
              <span>Jenga Savings · ****4417</span>

              <button
                type="button"
                onClick={() => setShowBalance((previous) => !previous)}
                aria-label={showBalance ? 'Hide balance' : 'Show balance'}
                aria-pressed={!showBalance}
              >
                <Icon name="eye" size={18} />
              </button>
            </div>

            <span className="phone-balance__label">Total balance</span>

            <strong className="phone-balance__amount">
              {showBalance ? 'UGX 2,450,300' : 'UGX ••••••'}
            </strong>

            <div className="phone-balance__bottom">
              <span>Account balance</span>
              <span>UGX</span>
            </div>
          </div>

          <div className="phone-quick">
            {[
              { icon: '↗', label: 'Send' },
              { icon: '▣', label: 'Pay bills' },
              { icon: 'M', label: 'MoMo' },
              { icon: '◉', label: 'Airtime' },
            ].map((item) => (
              <button key={item.label} type="button" tabIndex={-1}>
                <span>{item.icon}</span>
                <small>{item.label}</small>
              </button>
            ))}
          </div>

          <div className="phone-activity">
            <div className="phone-activity__heading">
              <strong>Recent activity</strong>
              <span>See all</span>
            </div>

            {transactions.map((transaction) => (
              <div className="phone-transaction" key={transaction.name}>
                <div className="phone-transaction__icon">
                  {transaction.icon}
                </div>

                <div className="phone-transaction__details">
                  <strong>{transaction.name}</strong>
                  <small>{transaction.date}</small>
                </div>

                <strong
                  className={`phone-transaction__amount phone-transaction__amount--${transaction.type}`}
                >
                  {transaction.amount}
                </strong>
              </div>
            ))}
          </div>

          <div className="phone-tabs">
            {['Home', 'Accounts', 'Transfer', 'Cards', 'More'].map(
              (tab, index) => (
                <div
                  className={
                    index === 0
                      ? 'phone-tabs__item active'
                      : 'phone-tabs__item'
                  }
                  key={tab}
                >
                  <span>{['⌂', '▣', '↗', '▤', '•••'][index]}</span>
                  <small>{tab}</small>
                </div>
              )
            )}
          </div>
        </div>
      </div>

      <div className="phone__side-button phone__side-button--right" />
    </div>
  );
}

function TransactionPhone() {
  const chartHeights = [35, 55, 42, 75, 52, 90, 68];

  return (
    <div
      className="phone phone--back"
      role="img"
      aria-label="Illustration of the RCB transaction screen"
    >
      <div className="phone__screen">
        <div className="phone__island" />

        <PhoneStatusBar />

        <div className="phone-app phone-app--transactions">
          <div className="phone-transactions__header">
            <span>‹</span>
            <strong>Transactions</strong>
            <span>•••</span>
          </div>

          <p className="phone-transactions__subtitle">
            Your spending overview
          </p>

          <div className="phone-chart">
            <div className="phone-chart__title">
              <span>This week</span>
              <strong>UGX 1,850,000</strong>
            </div>

            <div className="phone-chart__bars">
              {chartHeights.map((height, index) => (
                <div className="phone-chart__column" key={index}>
                  <div style={{ height: `${height}%` }} />
                  <small>{['M', 'T', 'W', 'T', 'F', 'S', 'S'][index]}</small>
                </div>
              ))}
            </div>
          </div>

          <strong className="phone-transactions__title">
            Recent transactions
          </strong>

          {[
            ['↓', 'Salary', '+1,200,000'],
            ['↗', 'Shopping', '-85,000'],
            ['↓', 'MTN MoMo', '+150,000'],
            ['↗', 'UMEME', '-50,000'],
            ['↗', 'School fees', '-820,000'],
          ].map((item) => (
            <div className="phone-transactions__row" key={item[1]}>
              <span>{item[0]}</span>
              <strong>{item[1]}</strong>
              <small>{item[2]}</small>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function DigitalBanking() {
  return (
    <section
      className="digital-banking"
      id="digital-banking"
      aria-labelledby="digital-banking-heading"
    >
      <div className="digital-banking__container">
        <div className="digital-banking__panel">
          <div className="digital-banking__content">
            <span className="digital-banking__eyebrow">RCB MOBILE</span>

            <h2 id="digital-banking-heading">
              Your bank, in your pocket.
            </h2>

            <p className="digital-banking__intro">
              Check your balance, send money to MTN MoMo and Airtel Money,
              pay bills and school fees, anytime.
            </p>

            <div className="digital-banking__actions">
              {quickActions.map((action) => (
                <div className="digital-action" key={action.label}>
                  <span className="digital-action__icon">
                    <Icon name={action.icon} size={20} />
                  </span>

                  <span>{action.label}</span>
                </div>
              ))}
            </div>

            <ul className="digital-banking__features">
              {[
                'Log in with fingerprint or PIN',
                'Works on 2G with *270# USSD',
                'Instant MoMo & Airtel Money transfers',
                'Free mini-statements',
              ].map((feature) => (
                <li key={feature}>
                  <span className="digital-banking__check">
                    <Icon name="check" size={13} />
                  </span>

                  {feature}
                </li>
              ))}
            </ul>

            <div className="digital-banking__stores">
              <div className="store-pill">
                <Icon name="phone" size={20} />

                <span>
                  <small>ANDROID</small>
                  <strong>Coming soon</strong>
                </span>
              </div>

              <div className="store-pill">
                <Icon name="phone" size={20} />

                <span>
                  <small>iOS</small>
                  <strong>Coming soon</strong>
                </span>
              </div>
            </div>

            <div className="digital-banking__security">
              <Icon name="shield" size={19} />
              <span>Secure. Simple. Yours.</span>
            </div>

            <Link
              to="/digital-banking"
              className="digital-banking__link"
              aria-label="Explore RCB digital banking"
            >
              Explore digital banking <span>→</span>
            </Link>
          </div>

          <div className="digital-banking__phones">
            <TransactionPhone />
            <MainPhone />
          </div>
        </div>
      </div>
    </section>
  );
}

export default DigitalBanking;