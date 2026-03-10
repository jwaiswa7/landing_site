import Header from "../components/Header";
import Footer from "../components/Footer";
import ChatWidget from "../components/ChatWidget";
import "./Pricing.sass";

const CheckIcon = () => (
  <svg
    viewBox="0 0 20 20"
    fill="currentColor"
    aria-hidden="true"
    className="pricing-card__check"
  >
    <path
      d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
      clipRule="evenodd"
      fillRule="evenodd"
    />
  </svg>
);

export default function Pricing() {
  return (
    <>
      <Header />

      <main className="pricing-page">
        <div className="pricing-page__content">
          <section className="pricing-hero">
            <h2 className="pricing-hero__label">Pricing</h2>
            <h1 className="pricing-hero__title">
              Choose the right plan for you
            </h1>
            <p className="pricing-hero__subtitle">
              Choose an affordable plan that’s packed with the best features for
              engaging your audience, creating customer loyalty, and driving
              sales.
            </p>
          </section>

          <div className="pricing-grid" role="list" aria-label="Pricing plans">
            <article
              className="pricing-card pricing-card--standard"
              aria-label="Individual plan"
            >
              <h3 id="tier-individual" className="pricing-card__tier">
                Individual
              </h3>
              <p className="pricing-card__price">
                <span className="pricing-card__amount">$10</span>
                <span className="pricing-card__period">/month</span>
              </p>
              <p className="pricing-card__desc">
                The perfect plan if you’re planning trips as an individual.
              </p>
              <ul className="pricing-card__features" role="list">
                <li>
                  <CheckIcon />
                  Access tour suggestions
                </li>
                <li>
                  <CheckIcon />
                  Plan itineraries
                </li>
                <li>
                  <CheckIcon />
                  Save and revisit your plans
                </li>
              </ul>
              <a
                href="https://app.schedulze.com"
                target="_blank"
                rel="noopener noreferrer"
                className="pricing-card__cta pricing-card__cta--outline"
                aria-describedby="tier-individual"
              >
                Get started today
              </a>
            </article>

            <article
              className="pricing-card pricing-card--featured"
              aria-label="Operators plan"
            >
              <h3 id="tier-operators" className="pricing-card__tier">
                Operators
              </h3>
              <p className="pricing-card__price">
                <span className="pricing-card__amount">$15</span>
                <span className="pricing-card__period">/month</span>
              </p>
              <p className="pricing-card__desc">
                For tour operators: an intuitive dashboard and everything in
                Individual.
              </p>
              <ul className="pricing-card__features" role="list">
                <li>
                  <CheckIcon />
                  Everything in Individual
                </li>
                <li>
                  <CheckIcon />
                  Intuitive operator dashboard
                </li>
                <li>
                  <CheckIcon />
                  Tools to manage customers and operations
                </li>
              </ul>
              <a
                href="https://app.schedulze.com"
                target="_blank"
                rel="noopener noreferrer"
                className="pricing-card__cta pricing-card__cta--primary"
                aria-describedby="tier-operators"
              >
                Get started today
              </a>
            </article>
          </div>
        </div>

        <section className="pricing-faq" aria-label="Notes">
          <div className="pricing-faq__inner">
            <h2>Questions?</h2>
            <p>
              Need help picking a plan? Email{" "}
              <a href="mailto:joshua.waiswa@schedulze.com">
                joshua.waiswa@schedulze.com
              </a>
              .
            </p>
          </div>
        </section>
      </main>

      <div className="bg-section-footer"></div>
      <Footer />
      <ChatWidget />
    </>
  );
}
