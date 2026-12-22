import React from 'react';
import { Link } from 'react-router-dom';
import './News.css';

const newsArticles = [
  {
    id: 1,
    category: 'Branch News',
    date: '2 December 2026',
    title: 'Rwenzori Commercial Bank opens its 15th branch in Hoima',
    excerpt:
      'We are expanding our reach to bring convenient and accessible banking services closer to more communities across Uganda.',
    image: '/images/news-1.jpg',
    link: '/news/hoima-branch',
  },
  {
    id: 2,
    category: 'Agriculture',
    date: '18 November 2026',
    title: 'UGX 2bn input-financing partnership with a Kasese coffee cooperative',
    image: '/images/news-2.jpg',
    link: '/news/coffee-partnership',
  },
  {
    id: 3,
    category: 'Digital Banking',
    date: '5 November 2026',
    title: '*270# now supports school fees payments on any phone',
    image: '/images/news-3.jpg',
    link: '/news/school-fees',
  },
  {
    id: 4,
    category: 'Community',
    date: '28 October 2026',
    title: 'Jenga Youth Savings Challenge: applications now open',
    image: '/images/news-4.jpg',
    link: '/news/youth-savings',
  },
];

function News() {
  const [featuredArticle, ...otherArticles] = newsArticles;

  return (
    <section className="news-section" id="news">
      <div className="news-container">

        <div className="news-header">
          <span className="news-eyebrow">STORIES & UPDATES</span>

          <h2>Latest from Rwenzori</h2>

          <p>
            News, community stories and announcements from across
            the Rwenzori region and beyond.
          </p>
        </div>

        <div className="news-layout">

          {/* Featured story */}
          <article className="featured-news">
            <Link
              to={featuredArticle.link}
              className="featured-news-link"
            >
              <img
                src={featuredArticle.image}
                alt="Rwenzori Commercial Bank branch"
                className="featured-news-image"
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.style.display = 'none';
                }}
              />

              <div className="featured-news-overlay">
                <span className="news-category">
                  {featuredArticle.category}
                </span>

                <span className="news-date">
                  {featuredArticle.date}
                </span>

                <h3>{featuredArticle.title}</h3>

                <p>{featuredArticle.excerpt}</p>

                <span className="news-read-more">
                  Read more <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
          </article>

          {/* Other stories */}
          <div className="news-side-list">
            {otherArticles.map((article) => (
              <article className="news-side-card" key={article.id}>
                <Link
                  to={article.link}
                  className="news-side-image-link"
                  aria-label={`Read ${article.title}`}
                >
                  <img
                    src={article.image}
                    alt=""
                    className="news-side-image"
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.style.display = 'none';
                    }}
                  />
                </Link>

                <div className="news-side-content">
                  <div className="news-side-meta">
                    <span className="news-side-category">
                      {article.category}
                    </span>

                    <span className="news-side-date">
                      {article.date}
                    </span>
                  </div>

                  <h3>
                    <Link to={article.link}>
                      {article.title}
                    </Link>
                  </h3>

                  <Link
                    to={article.link}
                    className="news-side-read-more"
                  >
                    Read more <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>

        </div>

        <p className="news-disclaimer">
          News stories are illustrative content created for this
          portfolio project.
        </p>

      </div>
    </section>
  );
}

export default News;