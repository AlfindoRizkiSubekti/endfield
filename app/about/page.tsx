"use client";

import Link from "next/link";
import styles from "./about.module.css";

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <Link href="/" className={styles.backButton}>
        ← Back to Home
      </Link>

      <h1>About & Contact</h1>

      {/* IMAGE DIVIDER */}
      <img
        src="/istriadmin2.png"
        alt="Endfield Gacha Simulator Divider"
        className={styles.divider}
      />

      <section>
        <h2>About This Website</h2>
        <p>
          Endfield Gacha Simulator is a gacha simulation website created to help
          players understand pity systems, probabilities, and gacha mechanics
          without spending real money.
        </p>
        <p>
          This website is non-commercial and intended solely for entertainment,
          education, and UI/UX experimentation purposes.
        </p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          If you have questions, suggestions, or would like to collaborate,
          please contact me through:
        </p>
        <ul>
          <li>
            📧 Email:{" "}
            <a href="mailto:alfindorizkisubekti@gmail.com">
              alfindorizkisubekti@gmail.com
            </a>
          </li>
          <li>
            📘 Facebook:{" "}
            <a
              href="https://web.facebook.com/rizki.subekti.98"
              target="_blank"
              rel="noopener noreferrer"
            >
              facebook.com/rizki.subekti.98
            </a>
          </li>
        </ul>
      </section>
    </div>
  );
}
