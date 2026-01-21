"use client";

import Link from "next/link";
import styles from "./privacy-policy.module.css";

export default function PrivacyPolicyPage() {
  return (
    <div className={styles.page}>
      <Link href="/" className={styles.backButton}>
        ← Back to Home
      </Link>

      <h1>Privacy Policy</h1>
      <p>Last updated: January 2026</p>

      <section>
        <h2>1. About This Website</h2>
        <p>
          Endfield Gacha Simulator is a gacha simulation website created solely
          for entertainment and educational purposes. This website is not
          affiliated with any official game publisher, developer, or trademark
          holder.
        </p>
      </section>

      <section>
        <h2>2. Data Collection</h2>
        <p>
          This website does not directly request, store, or process personal
          information such as names, addresses, phone numbers, or payment
          details.
        </p>
        <p>
          In the future, this website may use third-party services such as Google
          AdSense and Google Analytics. These services may automatically collect
          non-personal information, including but not limited to:
        </p>
        <ul>
          <li>IP address</li>
          <li>Browser type and device information</li>
          <li>Pages visited and time spent on the site</li>
        </ul>
      </section>

      <section>
        <h2>3. Use of Cookies</h2>
        <p>
          This website may use cookies to improve user experience and to support
          analytics or advertising services if they are enabled in the future.
        </p>
        <p>
          Users can choose to disable cookies through their individual browser
          settings.
        </p>
      </section>

      <section>
        <h2>4. Third-Party Advertising</h2>
        <p>
          If enabled in the future, this website may use Google AdSense as an
          advertising provider. Google may use cookies, including DoubleClick
          cookies, to display advertisements based on users’ visits to this and
          other websites.
        </p>
        <p>
          Users may manage or opt out of personalized advertising by visiting:
          <br />
          <a
            href="https://adssettings.google.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            https://adssettings.google.com
          </a>
        </p>
      </section>

      <section>
        <h2>5. Tier List Disclaimer</h2>
        <p>
          The tier list information displayed on this website is based on
          community opinions and external references, including data from
          prydwen.gg.
        </p>
        <p>
          All tier rankings, names, and related content belong to their
          respective owners. This website does not claim ownership of any
          third-party tier list data and is not affiliated with prydwen.gg.
        </p>
        <p>
          Tier placements are provided for informational and educational
          purposes only and may change based on game updates, balance changes,
          or different player perspectives.
        </p>
      </section>

      <section>
        <h2>6. Links to External Websites</h2>
        <p>
          This website may contain links to external websites. We are not
          responsible for the content, privacy policies, or practices of any
          third-party websites.
        </p>
      </section>

      <section>
        <h2>7. User Consent</h2>
        <p>
          By using this website, you hereby consent to this Privacy Policy and
          agree to its terms.
        </p>
      </section>

      <section>
        <h2>8. Contact Information</h2>
        <p>
          If you have any questions or concerns regarding this Privacy Policy,
          please contact:
        </p>
        <ul>
          <li>
            Email:{" "}
            <a href="mailto:alfindorizkisubekti@gmail.com">
              alfindorizkisubekti@gmail.com
            </a>
          </li>
        </ul>
      </section>
    </div>
  );
}
