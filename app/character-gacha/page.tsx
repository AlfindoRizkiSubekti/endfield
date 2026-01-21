import type { Metadata } from "next";
import CharacterGacha from "./CharacterGacha";
import styles from "./character-gacha.module.css";

export const metadata: Metadata = {
  title: "Endfield Character Gacha Simulator | Pity, Spark & Probability",
  description:
    "Endfield Character Gacha Simulator with pity system, spark mechanics, and probability analysis. Educational gacha tool, no real money involved.",
};

export default function CharacterGachaPage() {
  return (
    <div className={styles.page}>
      {/* === INTERACTIVE PART (CLIENT) === */}
      <CharacterGacha />

      {/* === SEO CONTENT (SERVER, INDEXED GOOGLE) === */}
      <section className={styles.seoSection}>
        <h1>Endfield Character Gacha Simulator</h1>

        <p>
          Endfield Character Gacha Simulator is an educational tool designed to
          simulate the headhunting system found in gacha-style games. This
          simulator helps players understand probability, pity mechanics, and
          spark systems without using real currency.
        </p>

        <h2>How the Character Gacha System Works</h2>
        <p>
          The gacha system includes 4★, 5★, and 6★ characters. A pity counter
          increases with each pull and guarantees a higher rarity character
          after a specific number of draws.
        </p>

        <p>
          Featured banners provide a higher chance to obtain specific 6★
          characters, while a spark system guarantees the featured character
          after a fixed number of pulls.
        </p>

        <h2>Available Character Rarities</h2>
        <ul>
          <li>6★ Characters – Highest rarity with unique abilities</li>
          <li>5★ Characters – Strong units with reliable performance</li>
          <li>4★ Characters – Common units for early progression</li>
        </ul>

        <h2>Disclaimer</h2>
        <p>
          This website is a fan-made simulator for educational and entertainment
          purposes only. It is not affiliated with any official game publisher
          and does not involve real money or real gacha results.
        </p>
      </section>
    </div>
  );
}
