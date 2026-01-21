"use client";

import Link from "next/link";
import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <header className={styles.navbar}>
      <div className={styles.logo}>Endfield Gacha Simulator</div>

      <nav>
        <Link href="/">Home</Link>
        <Link href="/character-gacha">Gacha Simulator</Link>
        <Link href="/about">About</Link>
      </nav>
    </header>
  );
}
