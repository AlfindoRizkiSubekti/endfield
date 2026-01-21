import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>© 2026 Endfield Gacha Simulator</p>

      <p>
        This simulator does NOT involve real money.<br />
        Educational & entertainment purposes only.
      </p>

      <p>
        <a href="/about">About</a> ·{" "}
        <a href="/disclaimer">Disclaimer</a> ·{" "}
        <a href="/privacy-policy">Privacy Policy</a>
      </p>
    </footer>
  );
}
