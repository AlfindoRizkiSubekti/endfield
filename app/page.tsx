import styles from "./home.module.css";

export const metadata = {
  title: "Endfield Gacha Simulator — Sistem, Pity, Spark & Probabilitas",
  description:
    "Simulator gacha Endfield dengan penjelasan lengkap sistem pity, spark 120 pull, probabilitas 4★–6★, dan analisis keberuntungan. Tidak menggunakan uang asli.",
};

export default function HomePage() {
  return (
    <div className={styles.page}>
      <header className={styles.hero}>
      <h1>Endfield Gacha Simulator</h1>
<p>
  An <strong>educational gacha simulator</strong> built to explain the real
  headhunting system of <strong>Arknights: Endfield</strong>. Learn about
  probabilities, pity mechanics, spark guarantees, and banner rules —
  all without spending real money.
</p>
<a href="/character-gacha" className={styles.ctaButton}>
  Start Simulation
</a>

</header>
      <section className={styles.bannerSection}>
  <h2>Available Game & Banners</h2>
<p>
  This simulator currently supports <strong>Arknights: Endfield</strong>,
  faithfully recreating its official character banners and pull systems.
  Choose a banner below to begin your simulation.
</p>


  <div className={styles.bannerGrid}>
    {/* BEGINNER */}
    <a
      href="/character-gacha?banner=beginner"
      className={styles.bannerCard}
      style={{ backgroundImage: "url(/banner1.png)" }}
    >
      <div className={styles.bannerOverlay} />

      <div className={styles.bannerContent}>
        <h3>New Horizons Headhunting</h3>
<p>Beginner Banner • Guaranteed 6★ Operator within 40 pulls</p>
<span>▶ Start Simulation</span>

      </div>
    </a>

    {/* CHARTERED */}
    <a
      href="/character-gacha?banner=chartered"
      className={styles.bannerCard}
      style={{ backgroundImage: "url(/banner2.png)" }}
    >
      <div className={styles.bannerOverlay} />

      <div className={styles.bannerContent}>
        <h3>Chartered Headhunting</h3>
<p>Featured Banner • Spark system at 120 pulls</p>
<span>▶ Start Simulation</span>

      </div>
    </a>
  </div>
</section>

      {/* CONTENT */}
      <main className={styles.content}>
        {/* SECTION 1 */}
        <section className={styles.card}>
          <h2>What Is a Gacha Simulator?</h2>
<p>
  A gacha simulator is a tool that replicates the character summoning
  mechanics found in gacha-based games. This simulator is
  <strong>not connected</strong> to official Endfield servers and does not
  interact with real player accounts.
</p>
<p>
  Its purpose is to provide a realistic and transparent overview of pull
  probabilities, helping players understand how systems like pity,
  rate-up, and spark actually work over time.
</p>

        </section>

        {/* SECTION 2 */}
        <section className={styles.card}>
          <h2>Character Rarity System</h2>
<ul>
  <li><strong>6★ Operators</strong> — Highest rarity with very low base odds</li>
  <li><strong>5★ Operators</strong> — Mid-to-high rarity units</li>
  <li><strong>4★ Operators</strong> — Common units</li>
</ul>
<p>
  All pull rates and rarity distributions are modeled after the official
  Arknights: Endfield systems, ensuring accurate long-term simulation
  results rather than misleading single-pull outcomes.
</p>

        </section>

        {/* SECTION 3 */}
        <section className={styles.card}>
          <h2>Pity, Spark & Banner Mechanics</h2>
<p>
  Unlike many modern gacha games, Arknights: Endfield does not use a
  traditional 50/50 guarantee system. While featured Operators have a
  50% appearance rate when pulling a 6★, failing to obtain them does not
  guarantee success on the next 6★.
</p>
<ul>
  <li><strong>5★ Guarantee</strong> — At least one 5★ or higher every 10 pulls</li>
  <li><strong>6★ Pity</strong> — A 6★ Operator is guaranteed within 80 pulls</li>
  <li><strong>Soft Pity</strong> — After 65 pulls, 6★ probability increases by 5% per pull</li>
  <li><strong>Spark System</strong> — Featured 6★ guaranteed at 120 pulls (once per banner)</li>
</ul>
<p>
  Pity only carries over up to 80 pulls. Progress beyond that will not
  transfer to future banners. Spark counters are banner-specific and do
  not carry over.
</p>

<h2>Beginner Banner: New Horizons Headhunting</h2>
<p>
  The Beginner Banner is designed to help new players build their first
  roster. Pulls can only be done in multi-pulls using
  <strong>New Horizons Headhunting x10 Permits</strong>, obtained through
  main story progression.
</p>
<ul>
  <li>Only multi-pulls (10x) are allowed</li>
  <li>A 6★ Operator is guaranteed within 40 pulls</li>
  <li>Only a fixed pool of 6★ Operators is available</li>
  <li>Pulling a 6★ early does not reset or re-trigger the guarantee</li>
</ul>

        </section>

        {/* SECTION 4 */}
        <section className={styles.card}>
          <h2>Pull Analysis & Luck Evaluation</h2>
<p>
  Each simulation includes a statistical breakdown of your results,
  helping you evaluate whether your pulls are above or below expected
  averages.
</p>
<ul>
  <li>Average 6★ pity count</li>
  <li>Featured vs non-featured 6★ ratio</li>
  <li>Overall rarity distribution</li>
</ul>
<p>
  The analysis is purely informational and does not predict future pulls.
  It is designed to promote realistic expectations and responsible
  understanding of gacha systems.
</p>

        </section>

        {/* DISCLAIMER */}
        <section className={styles.disclaimer}>
          <h3>Disclaimer</h3>
<p>
  This website is an <strong>unofficial fan-made simulator</strong> created
  for educational and entertainment purposes only. No real-money
  transactions are involved, no in-game items are generated, and all
  results are purely simulated.
</p>

        </section>
      </main>
    </div>
  );
}
