import styles from "./disclaimer.module.css";

export const metadata = {
  title: "Endfield Gacha Simulator – Complete & Accurate Gacha System Explanation",
  description:
    "Complete explanation of Arknights: Endfield gacha system, including pity, spark, beginner banner, and probability mechanics.",
};

export default function Disclaimer() {
  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: "24px" }}>
      <h1>Endfield Gacha Simulator – Complete & Accurate Gacha System Explanation</h1>

      <section className={styles.disclaimerSection}>
        <h2>Disclaimer & Legal Notice</h2>

        <p>
          <strong>Endfield Gacha Simulator</strong> is an unofficial simulation application created solely for educational, reference, and entertainment purposes.
        </p>

        <p>
          This website is not affiliated with Hypergryph, Yostar, or the official developers of <em>Arknights: Endfield</em>.
        </p>

        <div className={styles.disclaimerNotice}>
          ⚠️ All simulation results are estimates and do not guarantee the same outcomes in the official game.
        </div>
      </section>
    </main>
  );
}