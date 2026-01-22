"use client";

import { useState } from "react";
import styles from "./character-gacha.module.css";

// ================= TYPES =================
type Rarity = 4 | 5 | 6;
type Tier = "T0" | "T0.5" | "T1" | "T1.5" | "T2";

type Character = {
  name: string;
  rarity: Rarity;
  tier: Tier;
  featured?: boolean;
  image: string;
};

type Banner = {
  id: string;
  name: string;
  featured: string;
  characters: Character[];
  bgImage: string;
};

type SixStarHistory = {
  name: string;
  pity: number;
  tier: Tier;
  featured: boolean;
  image?: string;
};

type BannerState = {
  currency: number;
  results: Character[];
  history: Character[];
  sixStarHistory: SixStarHistory[];
  pity6: number;
  pity5: number;
  sparkUsed: boolean;
  totalPulls: number;
  featuredToken: number;
};

// ================= DATA =================
const beginnerCharacters: Character[] = [
  { name: "Ardelia", rarity: 6, tier: "T0", image: "Ardelia.png" },
  { name: "Last Rite", rarity: 6, tier: "T0.5", image: "last-rite.png" },
  { name: "Pogranichnik", rarity: 6, tier: "T0.5", image: "pogranichnik.png" },
  { name: "Gilberta", rarity: 6, tier: "T1", image: "/gilberta.png" },
  { name: "Yvonne", rarity: 6, tier: "T1", image: "/yvonne.png" },
  { name: "Lifeng", rarity: 6, tier: "T1", image: "lifeng.png" },
  { name: "Ember", rarity: 6, tier: "T1", image: "laevatain.png" },

  { name: "Arclight", rarity: 5, tier: "T1", image: "/arclight.png" },
  { name: "Avywenna", rarity: 5, tier: "T1", image: "/avywenna.png" },
  { name: "Perlica", rarity: 5, tier: "T1", image: "/perlica.png" },
  { name: "Da Pan", rarity: 5, tier: "T1", image: "/da-pan.png" },
  { name: "Chen Qianyu", rarity: 5, tier: "T1", image: "/Chen-Qianyu.png" },
  { name: "Wulfgard", rarity: 5, tier: "T1", image: "/wulfgard.png" },
  { name: "Xaihi", rarity: 5, tier: "T1", image: "/xaihi.png" },
  { name: "Snowshine", rarity: 5, tier: "T1", image: "/snowshine.png" },
  { name: "Alesh", rarity: 5, tier: "T1.5", image: "/alesh.png" },

  { name: "Akekuri", rarity: 4, tier: "T1", image: "/akekuri.png" },
  { name: "Catcher", rarity: 4, tier: "T2", image: "/catcher.png" },
  { name: "Estella", rarity: 4, tier: "T1.5", image: "/estella.png" },
  { name: "Fluorite", rarity: 4, tier: "T2", image: "/fluorite.png" },
  { name: "Antal", rarity: 4, tier: "T0.5", image: "/antal.png" },
];

const charteredCharacters: Character[] = [
  { name: "Laevatain", rarity: 6, tier: "T0", featured: true, image: "/laevatain.png" },

  { name: "Ardelia", rarity: 6, tier: "T0", image: "Ardelia.png" },
  { name: "Last Rite", rarity: 6, tier: "T0.5", image: "last-rite.png" },
  { name: "Pogranichnik", rarity: 6, tier: "T0.5", image: "pogranichnik.png" },
  { name: "Gilberta", rarity: 6, tier: "T1", image: "/gilberta.png" },
  { name: "Yvonne", rarity: 6, tier: "T1", image: "/yvonne.png" },
  { name: "Lifeng", rarity: 6, tier: "T1", image: "lifeng.png" },
  { name: "Ember", rarity: 6, tier: "T1", image: "laevatain.png" },

  { name: "Arclight", rarity: 5, tier: "T1", image: "/arclight.png" },
  { name: "Avywenna", rarity: 5, tier: "T1", image: "/avywenna.png" },
  { name: "Perlica", rarity: 5, tier: "T1", image: "/perlica.png" },
  { name: "Da Pan", rarity: 5, tier: "T1", image: "/da-pan.png" },
  { name: "Chen Qianyu", rarity: 5, tier: "T1", image: "/Chen-Qianyu.png" },
  { name: "Wulfgard", rarity: 5, tier: "T1", image: "/wulfgard.png" },
  { name: "Xaihi", rarity: 5, tier: "T1", image: "/xaihi.png" },
  { name: "Snowshine", rarity: 5, tier: "T1", image: "/snowshine.png" },
  { name: "Alesh", rarity: 5, tier: "T1.5", image: "/alesh.png" },

  { name: "Akekuri", rarity: 4, tier: "T1", image: "/akekuri.png" },
  { name: "Catcher", rarity: 4, tier: "T2", image: "/catcher.png" },
  { name: "Estella", rarity: 4, tier: "T1.5", image: "/estella.png" },
  { name: "Fluorite", rarity: 4, tier: "T2", image: "/fluorite.png" },
  { name: "Antal", rarity: 4, tier: "T0.5", image: "/antal.png" },
];

const banners: Banner[] = [
  {
    id: "chartered",
    name: "Chartered Headhunting — Laevatain",
    featured: "Laevatain",
    characters: charteredCharacters,
    bgImage: "/banner2.png",
  },
  {
    id: "beginner",
    name: "New Horizons Headhunting",
    featured: "",
    characters: beginnerCharacters,
    bgImage: "/banner1.png",
  },
];

const COST_PER_PULL_USD = 2;

// ================= UTILITIES =================
function randomFrom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function calculateFeaturedToken(totalPulls: number) {
  return Math.floor(totalPulls / 240);
}

function getRandomByRarity(chars: Character[], rarity: Rarity): Character {
  const pool = chars.filter((c) => c.rarity === rarity);
  return randomFrom(pool);
}

// ================= COMPONENT =================
export default function CharacterGachaPage() {
  const [drawId, setDrawId] = useState(0);
  const [activeBanner, setActiveBanner] = useState<Banner>(banners[0]);
  const [isDrawing, setIsDrawing] = useState(false);

  const [bannerStates, setBannerStates] = useState<Record<string, BannerState>>(
    () =>
      banners.reduce((acc, banner) => {
        acc[banner.id] = {
          currency: 0,
          results: [],
          history: [],
          sixStarHistory: [],
          pity6: 0,
          pity5: 0,
          sparkUsed: false,
          totalPulls: 0,
          featuredToken: 0
        };
        return acc;
      }, {} as Record<string, BannerState>)
  );

  const currentState = bannerStates[activeBanner.id];
  const totalCostUSD = currentState.totalPulls * COST_PER_PULL_USD;

  // ================= STATISTICS =================
  const characterStats = Object.values(
    currentState.history.reduce<Record<string, {
      name: string;
      count: number;
      rarity: Rarity;
    }>>((acc, char) => {
      if (!acc[char.name]) {
        acc[char.name] = {
          name: char.name,
          count: 0,
          rarity: char.rarity,
        };
      }
      acc[char.name].count += 1;
      return acc;
    }, {})
  ).sort((a, b) => b.count - a.count);

  const maxCount =
    characterStats.length > 0
      ? Math.max(...characterStats.map((c) => c.count))
      : 1;

  // ================= LUCK ANALYSIS (HARSH MODE, AI-STYLE) =================
  const sixStarHistory = currentState.sixStarHistory;
  const totalSixStars = sixStarHistory.length;
  const featuredSixStars = sixStarHistory.filter((s) => s.featured).length;
  const normalSixStars = totalSixStars - featuredSixStars;
  const fiveStarCount = currentState.history.filter((c) => c.rarity === 5).length;
  const totalPulls = currentState.totalPulls;

  // ================= AVERAGE PITY =================
  const avgSixStarPity =
    totalSixStars > 0
      ? Math.round(
          sixStarHistory.reduce((sum, s) => sum + s.pity, 0) / totalSixStars
        )
      : 0;

  // ================= BASE SCORE =================
  let luckScore = 0;

  // ================= BONUS =================
  // Featured not immediately full, increases gradually
  luckScore += featuredSixStars * 28;
  luckScore += normalSixStars * 8;
  luckScore += Math.min(fiveStarCount * 0.5, 8);

  // Small bonus if many 6★
  if (totalSixStars >= 2) luckScore += 6;
  if (totalSixStars >= 3) luckScore += 10;

  // ================= PENALTY (VERY HARSH) =================

  // ❌ Failed to get featured (exponentially harsh)
  const failedFeaturedCount = sixStarHistory.filter(
    (s) => !s.featured
  ).length;

  if (failedFeaturedCount >= 1) luckScore -= 25;
  if (failedFeaturedCount >= 2) luckScore -= 55;
  if (failedFeaturedCount >= 3) luckScore -= 90;
  if (failedFeaturedCount >= 4) luckScore -= 140;
  if (failedFeaturedCount >= 5) luckScore -= 200;

  // ❌ High pity = unlucky
  if (avgSixStarPity >= 90) luckScore -= 80;
  else if (avgSixStarPity >= 80) luckScore -= 55;
  else if (avgSixStarPity >= 70) luckScore -= 30;
  else if (avgSixStarPity >= 60) luckScore -= 15;

  // ❌ Long time without 6★
  if (totalSixStars === 0 && totalPulls >= 50) luckScore -= 40;
  if (totalSixStars === 0 && totalPulls >= 80) luckScore -= 80;
  if (totalSixStars === 0 && totalPulls >= 120) luckScore -= 140;

  // ================= NORMALIZE TO 0–100 =================
  const MAX_SCORE = 120;
  const MIN_SCORE = -260;

  let normalizedLuck =
    totalPulls < 10
      ? 0
      : Math.round(((luckScore - MIN_SCORE) / (MAX_SCORE - MIN_SCORE)) * 100);

  // Clamp 0–100
  normalizedLuck = Math.max(0, Math.min(100, normalizedLuck));

  // ================= LUCK ZONE =================
  let luckZone: "SAFE" | "LOW" | "NORMAL" | "HIGH" | "GOD" = "NORMAL";

  if (normalizedLuck >= 90) luckZone = "GOD";
  else if (normalizedLuck >= 70) luckZone = "HIGH";
  else if (normalizedLuck >= 40) luckZone = "NORMAL";
  else if (normalizedLuck >= 20) luckZone = "LOW";
  else luckZone = "SAFE";

  // ================= HARD FLOOR (ANTI UNCONTROLLED DROP) =================
  if (luckZone === "SAFE" && normalizedLuck < 8) {
    normalizedLuck = 8;
  }

  // ================= RECOVERY (VERY SLOW) =================
  if (featuredSixStars > 0 && luckZone === "SAFE") {
    normalizedLuck = Math.min(100, normalizedLuck + 6);
  } else if (featuredSixStars > 0 && luckZone === "LOW") {
    normalizedLuck = Math.min(100, normalizedLuck + 4);
  } else if (featuredSixStars > 0 && luckZone === "NORMAL") {
    normalizedLuck = Math.min(100, normalizedLuck + 2);
  }

  // ================= LABEL & RANK =================
  let luckLabel = "No data yet";
  let luckEmoji = "🎲";
  let luckRank: "SSS" | "SS" | "S" | "A" | "B" | "C" | "D" | "E" | "F" = "F";

  if (totalPulls >= 10) {
    if (normalizedLuck >= 95) {
      luckLabel = "Absolute Gacha Deity";
      luckEmoji = "👑🔥";
      luckRank = "SSS";
    } else if (normalizedLuck >= 85) {
      luckLabel = "Very Lucky";
      luckEmoji = "🍀✨";
      luckRank = "SS";
    } else if (normalizedLuck >= 70) {
      luckLabel = "Lucky";
      luckEmoji = "✨";
      luckRank = "S";
    } else if (normalizedLuck >= 55) {
      luckLabel = "Quite Lucky";
      luckEmoji = "🙂";
      luckRank = "A";
    } else if (normalizedLuck >= 40) {
      luckLabel = "Normal";
      luckEmoji = "😐";
      luckRank = "B";
    } else if (normalizedLuck >= 25) {
      luckLabel = "Less Lucky";
      luckEmoji = "😓";
      luckRank = "C";
    } else if (normalizedLuck >= 15) {
      luckLabel = "Unlucky";
      luckEmoji = "💀";
      luckRank = "D";
    } else {
      luckLabel = "Gacha Hell Zone";
      luckEmoji = "🔥☠️";
      luckRank = "F";
    }
  }

  // ================= AI FEEDBACK SYSTEM =================
  let aiMessage = "";

  if (totalPulls < 10) {
    aiMessage =
      "Not enough data. Do a few more pulls to analyze your luck.";
  } else if (luckZone === "GOD") {
    aiMessage =
      "🔥 You are at the peak of luck. This is the best moment to chase your target characters.";
  } else if (luckZone === "HIGH") {
    aiMessage =
      "✨ Your luck is good. There is still risk, but your chances are high.";
  } else if (luckZone === "NORMAL") {
    aiMessage =
      "⚖️ Your luck is stable. Gacha is still normal, but don't over-expect.";
  } else if (luckZone === "LOW") {
    aiMessage =
      "😓 Your luck is declining. It is recommended to hold back on pulling for now.";
  } else if (luckZone === "SAFE") {
    aiMessage =
      "🛡️ You are at the lowest point of luck. The system prevents further drop, but chances remain very low.";
  }

  // ================= GACHA LOGIC =================
  function simulateRoll(
    localPity6: number,
    localPity5: number,
    localSparkUsed: boolean,
    localTotalPulls: number
  ) {
    let rarity: Rarity;
    const isBeginner = activeBanner.id === "beginner";
    const isChartered = activeBanner.id === "chartered";

    const BASE_6 = 0.008;
    const BASE_5 = 0.08;

    const nextPullCount = localTotalPulls + 1;

    // 🔥 SPARK FORCE: if 120 pulls and spark not used → guaranteed featured 6★
    if (isChartered && !localSparkUsed && nextPullCount >= 120) {
      const featuredChar = activeBanner.characters.find(
        (c) => c.rarity === 6 && c.featured
      )!;

      return {
        result: featuredChar,
        localPity6: 0,
        localPity5: 0,
        localSparkUsed: true,
        sixStarEntry: {
          name: featuredChar.name,
          pity: localPity6 + 1,
          tier: featuredChar.tier,
          featured: true,
          image: featuredChar.image,
        },
      };
    }

    // ================= NORMAL ROLL =================
    let sixStarChance = BASE_6;
    if (isChartered && localPity6 >= 65) {
      const extra = (localPity6 - 64) * 0.05;
      sixStarChance = Math.min(1, BASE_6 + extra);
    }

    if (localPity6 >= (isBeginner ? 39 : 79)) {
      rarity = 6;
    } else if (localPity5 >= 9) {
      rarity = Math.random() < sixStarChance ? 6 : 5;
    } else {
      const r = Math.random();
      if (r < sixStarChance) rarity = 6;
      else if (r < sixStarChance + BASE_5) rarity = 5;
      else rarity = 4;
    }

    let result: Character;
    let sixStarEntry: SixStarHistory | null = null;

    if (rarity === 6) {
      let featured = false;

      if (isBeginner) {
        result = randomFrom(
          activeBanner.characters.filter((c) => c.rarity === 6)
        );
      } else {
        const featuredChar = activeBanner.characters.find(
  (c) => c.rarity === 6 && c.featured
)!;

featured = Math.random() < 0.5;

result = featured
  ? featuredChar
  : randomFrom(
      activeBanner.characters.filter(
        (c) => c.rarity === 6 && !c.featured
      )
    );


        if (featured) {
          localSparkUsed = true;
        }
      }

      sixStarEntry = {
        name: result.name,
        pity: localPity6 + 1,
        tier: result.tier,
        featured,
        image: result.image,
      };

      localPity6 = 0;
      localPity5 = 0;
    } else {
      result = getRandomByRarity(activeBanner.characters, rarity);
      localPity6 += 1;
      localPity5 = rarity === 5 ? 0 : localPity5 + 1;
    }

    return {
      result,
      localPity6,
      localPity5,
      localSparkUsed,
      sixStarEntry,
    };
  }

  async function handleDraw(times: number) {
  if (isDrawing) return; // ⛔ cegah spam
  setIsDrawing(true);

  setDrawId((prev) => prev + 1);

  const newResults: Character[] = [];
  const newSixStarHistory: SixStarHistory[] = [];

  let {
    pity6,
    pity5,
    sparkUsed,
    totalPulls,
    currency,
    history,
    sixStarHistory,
  } = currentState;

  for (let i = 0; i < times; i++) {
    const roll = simulateRoll(
      pity6,
      pity5,
      sparkUsed,
      totalPulls
    );

    newResults.push(roll.result);

    if (roll.sixStarEntry) {
      newSixStarHistory.push(roll.sixStarEntry);
    }

    pity6 = roll.localPity6;
    pity5 = roll.localPity5;
    sparkUsed = roll.localSparkUsed;
    totalPulls += 1;
  }

  setBannerStates((prev) => ({
    ...prev,
    [activeBanner.id]: {
      ...prev[activeBanner.id],
      pity6,
      pity5,
      sparkUsed,
      totalPulls,
      featuredToken: calculateFeaturedToken(totalPulls),
      currency: currency + times * 500,
      results: newResults,
      history: [...newResults, ...history],
      sixStarHistory: [...newSixStarHistory, ...sixStarHistory],
    },
  }));

  // ⏱️ TUNGGU SEMUA ANIMASI SELESAI
  const animationDuration =
    times === 10 ? 1200 : 600; // sesuaikan animasi kamu

  setTimeout(() => {
    setIsDrawing(false);
  }, animationDuration);
}


  function resetBanner(bannerId: string) {
    setBannerStates((prev) => ({
      ...prev,
      [bannerId]: {
        currency: 0,
        results: [],
        history: [],
        sixStarHistory: [],
        pity6: 0,
        pity5: 0,
        sparkUsed: false,
        totalPulls: 0,
        featuredToken: 0,
      },
    }));
  }

  // ================= CALCULATOR =================
  const drawsToSoftPity = Math.max(0, 66 - currentState.pity6);
  const drawsToHardPity = Math.max(0, 80 - currentState.pity6);
  const estimatedOroberyl = drawsToHardPity * 500;
  const remainingSpark = Math.max(0, 120 - currentState.totalPulls);

  // ================= RENDER =================
  return (
    <div className={styles.page}>
      {/* PAGE HEADER */}
      <section className={styles.pageHeader}>
        <h1>Character Gacha (Headhunting)</h1>
        <p>
          Endfield system: no 50/50 guarantee. Spark 120 pulls, pity carries up to 80, and 5★+ guaranteed every 10 pulls.
        </p>
      </section>

      {/* MAIN CONTENT */}
      <main className={styles.mainContainer}>
        {/* BANNER LIST */}
        <aside className={styles.bannerList}>
          <h3>Banner List</h3>
          {banners.map((banner) => (
            <div
              key={banner.id}
              className={`${styles.bannerItem} ${
                activeBanner.id === banner.id ? styles.active : ""
              }`}
              style={{
                backgroundImage: `url(${banner.bgImage})`,
              }}
              onClick={() => setActiveBanner(banner)}
            >
              <div className={styles.bannerHeader}>
                <h4>{banner.name}</h4>
                <button
                  className={styles.resetBannerButton}
                  onClick={(e) => {
                    e.stopPropagation();
                    resetBanner(banner.id);
                  }}
                  title="Reset banner progress"
                >
                  Reset
                </button>
              </div>

              <span>Featured: {banner.featured || "None"}</span>
            </div>
          ))}
        </aside>

        {/* GACHA PANEL */}
        <section className={styles.gachaPanel}>
          {/* BANNER INFO */}
          <div
            className={styles.bannerInfo}
            style={{
              backgroundImage: `url(${activeBanner.bgImage})`,
            }}
          >
            <div className={styles.bannerInfoLeft}>
              <h2>{activeBanner.name}</h2>
              <p>
                Featured Operator:{" "}
                {activeBanner.featured || "None"}
              </p>
            </div>
            <div className={styles.bannerInfoRight}>
              <div>Banner Status: Active</div>
              <div>Time Remaining: 20 days</div>
            </div>
          </div>

          {/* CONTROL + RESULT */}
          <div className={styles.controlResult}>
            {/* CONTROL PANEL */}
            <div className={styles.controlPanel}>
              <h3>Control Panel</h3>
              <div className={styles.currencyBox}>
                <span>Total Oroberyl Used</span>
                <strong>{currentState.currency.toLocaleString()}</strong>
              </div>
              <div className={styles.currencyBox}>
                <span>Total Pulls:</span>
                <strong>{currentState.totalPulls}</strong>
              </div>
              <div className={styles.currencyBox}>
                <span>Total Cost (USD)</span>
                <strong>${totalCostUSD.toLocaleString()}</strong>
                <small style={{ opacity: 0.7 }}>
                  ($2/pull)
                </small>
              </div>

              <div className={styles.drawButtons}>
                <button
  className={styles.draw1x}
  onClick={() => handleDraw(1)}
  disabled={isDrawing}
>
  {isDrawing ? "Drawing..." : "Draw x1"}
</button>

<button
  className={styles.draw10x}
  onClick={() => handleDraw(10)}
  disabled={isDrawing}
>
  {isDrawing ? "Drawing..." : "Draw x10"}
</button>

              </div>
            </div>

            {/* RESULT PANEL */}
            <div className={styles.resultPanel}>
              <h3>Draw Results</h3>
              <div className="resultGridWrapper">
              <div className={styles.resultGrid}>
                {currentState.results.map((res, idx) => (
                  <div
                    key={`${drawId}-${idx}`}
                    style={{
                      animationDelay: `${Math.random() * 400}ms`,
                      "--blink-count": Math.floor(Math.random() * 3) + 2,
                    } as React.CSSProperties}
                    className={`${styles.resultCard} ${
                      res.rarity === 6
                        ? styles.sixStarBlink
                        : styles.blink
                    } ${
                      res.rarity === 6
                        ? styles.r6
                        : res.rarity === 5
                        ? styles.r5
                        : styles.r4
                    }`}
                  >
                    <div
                      className={`${styles.cardGlow} ${
                        res.rarity === 6
                          ? styles.glow6
                          : res.rarity === 5
                          ? styles.glow5
                          : styles.glow4
                      }`}
                    />

                    {/* CHARACTER IMAGE */}
                    <div className={styles.cardArt}>
                      <img
                        src={res.image}
                        alt={res.name}
                        className={styles.cardCharacter}
                        draggable={false}
                      />
                    </div>

                    {/* ✨ NEON GLOW (NEW) */}
                    <div className={styles.cardGlow}></div>

                    {/* SILHOUETTE */}
                    <div
                      className={`${styles.cardSilhouette} ${
                        res.rarity === 6
                          ? styles.silhouetteB6
                          : res.rarity === 5
                          ? styles.silhouetteB5
                          : styles.silhouetteB4
                      }`}
                    />

                    {/* RARITY */}
                    <div className={styles.cardRarity}>{res.rarity}★</div>

                    {/* NAME */}
                    <div className={styles.cardName}>{res.name}</div>
                  </div>
                ))}
              </div>
              </div>
            </div>
          </div>

          {/* PITY + HISTORY */}
          <div className={styles.pityHistory}>
            {/* PITY PANEL */}
            <div className={styles.pityPanel}>
              <h3>Pity Status</h3>
              <div className={styles.pityItem}>
                <span>6★ Pity (0–80)</span>
                <div className={styles.progressBar}>
                  <div
                    className={styles.progressFill}
                    style={{ width: `${(currentState.pity6 / 80) * 100}%` }}
                  ></div>
                </div>
                <strong>{currentState.pity6} / 80</strong>
              </div>
              <div className={styles.pityItem}>
                <span>5★ Pity (0–10)</span>
                <div className={styles.progressBar}>
                  <div
                    className={styles.progressFill}
                    style={{ width: `${(currentState.pity5 / 10) * 100}%` }}
                  ></div>
                </div>
                <strong>{currentState.pity5} / 10</strong>
              </div>
              <div className={styles.pityStatus}>
                120 Pull Spark:{" "}
                <strong>
                  {currentState.sparkUsed
                    ? "Already Used"
                    : `${remainingSpark} pulls left`}
                </strong>
              </div>
              <div className={styles.pityStatus}>
                Featured Character Token (240 Pulls):
                <strong> {currentState.featuredToken} Token</strong>
              </div>
            </div>

            {/* HISTORY PANEL */}
            <div className={styles.historyPanel}>
              <h3>Obtained Character Statistics</h3>

              {characterStats.length === 0 ? (
                <p style={{ fontSize: 13, color: "#aab0d6" }}>
                  No draw data yet
                </p>
              ) : (
                <div className={styles.miniChartWrapper}>
                  <div className={styles.miniChartBars}>
                    {characterStats.map((char) => (
                      <div key={char.name} className={styles.miniChartItem}>
                        {/* OBTAINED COUNT */}
                        <span className={styles.miniChartCount}>
                          {char.count}
                        </span>

                        {/* BAR */}
                        <div
                          className={`${styles.miniChartBar} ${
                            char.rarity === 6
                              ? styles.bar6
                              : char.rarity === 5
                              ? styles.bar5
                              : styles.bar4
                          }`}
                          style={{
                            height: `${20 + (char.count / maxCount) * 80}px`,
                          }}
                          title={`${char.name} | ${char.rarity}★ × ${char.count}`}
                        />

                        {/* NAME */}
                        <span className={styles.miniChartLabel}>
                          {char.name.length > 7
                            ? char.name.slice(0, 7) + "…"
                            : char.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className={styles.luckBox}>
              <span>Luck Level</span>
              <strong>
                {luckEmoji} {luckLabel}
              </strong>

              <div className={styles.luckProgress}>
                <div
                  className={styles.luckProgressFill}
                  style={{ width: `${normalizedLuck}%` }}
                />
              </div>

              <small>{normalizedLuck}% Luck Score</small>

              {avgSixStarPity > 0 && (
                <small>Average 6★ pity: {avgSixStarPity}</small>
              )}

              {/* 🧠 AI MESSAGE */}
              <div className={styles.luckAiMessage}>
                {aiMessage}
              </div>
            </div>

            {/* ⭐ SIX STAR HISTORY */}
            <div className={styles.sixStarHistoryPanel}>
              <h3>6★ History</h3>
              <div className={styles.sixStarScroll}>
                {currentState.sixStarHistory.slice(0, 20).map((item, idx) => (
                  <div key={idx} className={styles.sixStarCardWrapper}>
                    <div
                      className={`${styles.sixStarCircle} ${
                        item.featured ? styles.winRateUp : styles.loseRateOff
                      }`}
                    >
                      {/* BACKGROUND IMAGE */}
                      <div className={styles.sixStarImageMask}>
                        {item.image && (
                          <img
                            src={item.image}
                            alt={item.name}
                            className={styles.sixStarBg}
                            draggable={false}
                          />
                        )}
                      </div>

                      <span className={styles.pityBadge}>{item.pity}</span>
                      <span
                        className={`${styles.floatingTier} ${
                          item.tier === "T0" ? styles.t0 : styles.t1
                        }`}
                      >
                        {item.tier}
                      </span>
                    </div>

                    <div
                      className={`${styles.sixStarName} ${
                        item.featured ? styles.winText : styles.loseText
                      }`}
                    >
                      {item.name}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CALCULATOR */}
          <div className={styles.calculatorPanel}>
            <h3>Estimation Calculator</h3>
            <p>
              Estimated pulls to soft pity:{" "}
              <strong>{drawsToSoftPity}</strong>
            </p>
            <p>
              Estimated pulls to hard pity:{" "}
              <strong>{drawsToHardPity}</strong>
            </p>
            <p>
              Estimated Oroberyl needed:{" "}
              <strong>{estimatedOroberyl.toLocaleString("en-US")}</strong>
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}