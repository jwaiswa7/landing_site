import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ChatWidget from "../components/ChatWidget";
import "./TermsAndConditions.sass";

function TermsAndConditions() {
  return (
    <>
      <Header />

      <main className="legal-page">
        <section className="legal-hero">
          <div className="legal-hero__inner">
            <Link to="/" className="legal-hero__back">
              ← Back to Schedulze
            </Link>
            <h1>Terms and Conditions</h1>
            <p className="legal-hero__meta">Last updated: January 29, 2026</p>
          </div>
        </section>

        <section className="legal-content" aria-label="Terms and conditions">
          <div className="legal-content__inner">
            <section className="legal-section" aria-labelledby="acceptance">
              <h2 id="acceptance">Acceptance</h2>
              <p>
                By using Schedulze (“the Service”), you agree to these terms. If
                you do not agree, please do not use the Service.
              </p>
            </section>

            <section className="legal-section" aria-labelledby="service">
              <h2 id="service">The Service</h2>
              <p>
                Schedulze is a booking and billing platform for hospitality
                businesses. We provide tools to manage bookings, reservations,
                and invoices. We may update or change the Service over time.
              </p>
            </section>

            <section className="legal-section" aria-labelledby="account">
              <h2 id="account">Your Account</h2>
              <p>
                You are responsible for keeping your account credentials secure
                and for all activity under your account. You must provide
                accurate information and update it when it changes.
              </p>
            </section>

            <section className="legal-section" aria-labelledby="acceptable-use">
              <h2 id="acceptable-use">Acceptable Use</h2>
              <p>You agree to use the Service only for lawful purposes. You must not:</p>
              <ul className="legal-list">
                {[
                  "Use the Service in any way that breaks applicable laws",
                  "Attempt to gain unauthorized access to the Service or others’ accounts",
                  "Interfere with or disrupt the Service or its infrastructure",
                  "Use the Service to send spam or harmful content",
                ].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p>We may suspend or terminate your access if you breach these terms.</p>
            </section>

            <section className="legal-section" aria-labelledby="ip">
              <h2 id="ip">Intellectual Property</h2>
              <p>
                The Service, including its design, branding, and content, is
                owned by Techitenge Limited (or its licensors). You may not copy,
                modify, or use our branding or materials without our written
                permission.
              </p>
            </section>

            <section className="legal-section" aria-labelledby="disclaimer">
              <h2 id="disclaimer">Disclaimer</h2>
              <p>
                The Service is provided “as is.” We do not guarantee that it
                will be error-free, uninterrupted, or fit for every purpose. You
                use it at your own risk.
              </p>
            </section>

            <section className="legal-section" aria-labelledby="liability">
              <h2 id="liability">Limitation of Liability</h2>
              <p>
                To the fullest extent permitted by law, we are not liable for
                any indirect, incidental, or consequential damages arising from
                your use of the Service, including loss of data or business. Our
                total liability is limited to the amount you paid us in the
                twelve months before the claim (or a reasonable amount if no
                fees applied).
              </p>
            </section>

            <section className="legal-section" aria-labelledby="changes">
              <h2 id="changes">Changes</h2>
              <p>
                We may update these terms from time to time. We will post the
                new version on this page and update the “Last updated” date.
                Continued use of the Service after changes means you accept the
                updated terms. We encourage you to review this page periodically.
              </p>
            </section>

            <section className="legal-section" aria-labelledby="law">
              <h2 id="law">Governing Law</h2>
              <p>
                These terms are governed by the laws of Uganda. Any disputes
                will be resolved in the courts of Uganda.
              </p>
            </section>

            <section className="legal-section legal-section--contact" aria-labelledby="contact">
              <h2 id="contact">Contact</h2>
              <p>Questions about these terms? Contact us:</p>
              <ul className="legal-list">
                <li>
                  Email:{" "}
                  <a href="mailto:joshua.waiswa@schedulze.com">
                    joshua.waiswa@schedulze.com
                  </a>
                </li>
                <li>
                  Phone: <a href="tel:+256771806549">+256771806549</a>
                </li>
              </ul>
            </section>
          </div>
        </section>

        <section className="legal-bottom-cta" aria-label="Explore">
          <div className="legal-bottom-cta__inner">
            <p>Want to see what Schedulze can do for your business?</p>
            <a
              href="https://app.schedulze.com"
              target="_blank"
              rel="noopener noreferrer"
              className="legal-bottom-cta__button"
            >
              Try Schedulze
            </a>
          </div>
        </section>
      </main>

      <div className="bg-section-footer"></div>
      <Footer />
      <ChatWidget />
    </>
  );
}

export default TermsAndConditions