/* LensStories visual system: 黑曜石放映室／當代電影編輯設計。影像先行、展廳動線、近黑畫布、象牙白與暗房赭橙；所有動畫保持克制並尊重 reduced motion。 */

import { ArrowDownRight, ArrowUpRight, CirclePlay, Instagram, Menu, MoveDown, X } from "lucide-react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Link } from "wouter";
import { useEffect, useMemo, useRef, useState } from "react";

const mark = "/manus-storage/lensstories-mark_15ffc3ee.png";

export type Story = {
  slug: string;
  index: string;
  tag: string;
  title: string;
  excerpt: string;
  meta: string;
  year: number;
  themes: string[];
  image: string;
  aspect: string;
  featured?: boolean;
  body: string[];
  quote: string;
};

export const stories: Story[] = [
  {
    slug: "the-hands-that-keep-the-city-moving",
    index: "01",
    tag: "Craft / Taipei",
    title: "The Hands That Keep the City Moving",
    excerpt: "在一座不停更新的城市裡，仍有人用手記住時間的重量。",
    meta: "APR 2026 · 08 MIN READ",
    year: 2026,
    themes: ["Craft", "People"],
    image: "/manus-storage/lensstories-story-hands_924908ee.jpg",
    aspect: "story-card-tall",
    featured: true,
    body: [
      "早晨六點，街上的鐵門還沒有完全升起。工作室裡只亮著一盞偏黃的燈，木屑停在空氣裡，像一場沒有落完的雪。她把一只磨損的木盒放回桌面，先聽，再開始修。",
      "這不是一種懷舊。每一道刮痕都在說明物件曾經被誰帶走、放下、再次使用。城市真正的連續性，往往不在地標裡，而在那些願意把東西留得久一點的人手上。",
      "我們在午後離開時，桌面還留著一小撮暖色木屑。它沒有被掃掉，像是一個新的鏡頭記號，等著下一個人接手。",
    ],
    quote: "留下來，不代表停在原地。",
  },
  {
    slug: "after-the-last-lantern",
    index: "02",
    tag: "Ritual / Keelung",
    title: "After the Last Lantern",
    excerpt: "當市場安靜下來，留下的是一座城市最柔軟的呼吸。",
    meta: "MAR 2025 · 06 MIN READ",
    year: 2025,
    themes: ["Ritual", "Place"],
    image: "/manus-storage/lensstories-story-night_b4a8d80a.jpg",
    aspect: "story-card-wide",
    body: [
      "最後一盞燈沒有熄滅，只是被布簾折成一小塊溫暖的形狀。攤販們把一天的聲音折好，收進紙箱、籃子與自己的口袋裡。",
      "這裡的夜不是終點，而是交換的另一種形式。有人留下清洗地面，有人把剩下的食物分給鄰居，也有人在空無一人的攤位前停留片刻。",
      "我們想記住的，正是這個沒有觀眾的時刻：文化不是被展示時才存在，它在散場之後仍然持續。",
    ],
    quote: "散場之後，故事還在工作。",
  },
  {
    slug: "a-thread-between-seasons",
    index: "03",
    tag: "People / Tainan",
    title: "A Thread Between Seasons",
    excerpt: "一段布料的顏色，如何替一個家記住季節。",
    meta: "FEB 2024 · 10 MIN READ",
    year: 2024,
    themes: ["People", "Craft"],
    image: "/manus-storage/lensstories-story-portrait_cec4ea38.jpg",
    aspect: "story-card-portrait",
    body: [
      "窗邊的光每週都會改變位置。她知道哪一種藍適合雨季，哪一種赭色會在夏天看起來太重，也知道布料要如何被一個人抱過，才會真正柔軟。",
      "她不把自己的工作稱作保存。對她而言，手藝一直在向前，只是每一次前進都帶著前一個人的節奏。",
      "離開前，她把一小段未完成的線頭交給我們。不是紀念品，而是一個提醒：故事永遠不會在鏡頭關掉時完成。",
    ],
    quote: "有些記憶，是用觸感留下來的。",
  },
];

function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className={`brand-mark ${compact ? "brand-mark-compact" : ""}`} aria-label="回到 LensStories 首頁">
      <img src={mark} alt="" aria-hidden="true" />
      <span>
        <strong>Lens</strong>Stories
      </span>
    </Link>
  );
}

function SectionLabel({ number, children }: { number: string; children: string }) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <span className="section-label-line" />
      <span>{children}</span>
    </div>
  );
}

function StoryCard({ story }: { story: Story }) {
  return (
    <motion.article
      className={`story-card ${story.aspect}`}
      layout
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
    >
      <Link href={`/story/${story.slug}`} className="story-card-link" aria-label={`閱讀故事：${story.title}`}>
        <div className="story-card-image-wrap">
          <img src={story.image} alt="" className="story-card-image" />
          <div className="story-card-wash" />
          <span className="story-card-cursor">VIEW STORY <ArrowUpRight size={14} strokeWidth={1.5} /></span>
          <span className="story-card-index">{story.index}</span>
        </div>
        <div className="story-card-copy">
          <div className="story-card-meta"><span>{story.tag}</span><span>{story.meta}</span></div>
          <h3>{story.title}</h3>
          <p>{story.excerpt}</p>
          <span className="story-card-arrow"><ArrowDownRight size={17} strokeWidth={1.3} /></span>
        </div>
      </Link>
    </motion.article>
  );
}

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const heroY = useTransform(scrollYProgress, [0, 0.24], [0, 150]);
  const heroScale = useTransform(scrollYProgress, [0, 0.24], [1.04, 1]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [themeFilter, setThemeFilter] = useState("ALL");
  const [yearFilter, setYearFilter] = useState("ALL");
  const themeOptions = useMemo(() => ["ALL", ...Array.from(new Set(stories.flatMap((story) => story.themes)))], []);
  const yearOptions = useMemo(() => ["ALL", ...Array.from(new Set(stories.map((story) => String(story.year))).values()).sort((a, b) => Number(b) - Number(a))], []);
  const filteredStories = useMemo(() => stories.filter((story) => {
    const matchesTheme = themeFilter === "ALL" || story.themes.includes(themeFilter);
    const matchesYear = yearFilter === "ALL" || String(story.year) === yearFilter;
    return matchesTheme && matchesYear;
  }), [themeFilter, yearFilter]);

  useEffect(() => {
    document.title = "LensStories — Stories worth staying for";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <motion.div className="reading-progress" style={{ scaleX: progress }} />
      <header className={`site-header ${menuOpen ? "site-header-open" : ""}`}>
        <BrandMark />
        <nav className="desktop-nav" aria-label="主要導覽">
          <a href="#stories">Stories</a>
          <a href="#behind-the-scenes">Behind the scenes</a>
          <a href="#about">About us</a>
        </nav>
        <div className="header-actions">
          <a className="header-contact" href="mailto:press@lensstories.co">Press / Media</a>
          <button className="menu-trigger" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-label={menuOpen ? "關閉選單" : "開啟選單"}>
            {menuOpen ? <X size={22} strokeWidth={1.2} /> : <Menu size={22} strokeWidth={1.2} />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <motion.div className="mobile-menu" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
          <a href="#stories" onClick={closeMenu}>Stories <ArrowUpRight size={16} /></a>
          <a href="#behind-the-scenes" onClick={closeMenu}>Behind the scenes <ArrowUpRight size={16} /></a>
          <a href="#about" onClick={closeMenu}>About us <ArrowUpRight size={16} /></a>
          <a href="mailto:press@lensstories.co">Press / Media <ArrowUpRight size={16} /></a>
        </motion.div>
      )}

      <main>
        <section ref={heroRef} className="hero-section" aria-labelledby="hero-title">
          <motion.div className="hero-image-layer" style={{ y: heroY, scale: heroScale }}>
            <img src="/manus-storage/lensstories-hero_92cc453d.jpg" alt="雨後工業庭院裡被暖光照亮的身影" />
          </motion.div>
          <div className="hero-scrim" />
          <div className="hero-noise" />
          <div className="hero-content">
            <div className="hero-kicker"><span className="live-dot" /> A VISUAL STORY ARCHIVE · VOL. 01</div>
            <h1 id="hero-title">Stories<br /><em>worth</em> staying for.</h1>
            <div className="hero-bottomline">
              <p>我們相信影響力不是一個數字，<br />而是留在日常裡的光。</p>
              <Link href={`/story/${stories[0].slug}`} className="hero-cta">Enter the frame <ArrowUpRight size={17} strokeWidth={1.3} /></Link>
            </div>
          </div>
          <div className="hero-side-rail"><span>SCROLL TO EXPLORE</span><MoveDown size={16} strokeWidth={1.1} /></div>
          <div className="hero-chapter"><span>01</span><span className="hero-chapter-rule" /><span>THE EDITION</span></div>
        </section>

        <section id="stories" className="stories-section content-section">
          <div className="stories-intro">
            <SectionLabel number="01" children="The stories" />
            <div className="stories-intro-copy">
              <h2>Look closer.<br /><em>Stay longer.</em></h2>
              <p>每一個故事都是一段進入他人世界的路徑。慢慢看，讓影像先抵達。</p>
            </div>
            <div className="stories-count"><span>{String(filteredStories.length).padStart(2, "0")}</span><span>stories in this cut</span></div>
          </div>
          <div className="story-filters" aria-label="故事分類篩選">
            <div className="filter-group"><span className="filter-label">THEME</span><div className="filter-options">{themeOptions.map((option) => <button key={option} className={`filter-button ${themeFilter === option ? "is-active" : ""}`} onClick={() => setThemeFilter(option)} aria-pressed={themeFilter === option}>{option === "ALL" ? "All themes" : option}</button>)}</div></div>
            <div className="filter-group"><span className="filter-label">YEAR</span><div className="filter-options">{yearOptions.map((option) => <button key={option} className={`filter-button ${yearFilter === option ? "is-active" : ""}`} onClick={() => setYearFilter(option)} aria-pressed={yearFilter === option}>{option === "ALL" ? "All years" : option}</button>)}</div></div>
          </div>
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredStories.length > 0 ? (
              <motion.div layout className="stories-grid" key={`${themeFilter}-${yearFilter}`}>
                {filteredStories.map((story) => <StoryCard key={story.slug} story={story} />)}
              </motion.div>
            ) : (
              <motion.div className="stories-empty" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <span className="mono">NO MATCHING FRAMES</span>
                <p>這個剪輯沒有符合條件的故事。</p>
                <button onClick={() => { setThemeFilter("ALL"); setYearFilter("ALL"); }}>Clear filters <ArrowUpRight size={15} /></button>
              </motion.div>
            )}
          </AnimatePresence>
          <div className="stories-endnote"><span>More stories are developing.</span><span className="endnote-line" /><span>Next release · Summer 2026</span></div>
        </section>

        <section id="behind-the-scenes" className="behind-section content-section">
          <div className="behind-heading">
            <SectionLabel number="02" children="Behind the scenes" />
            <h2>The part<br /><em>between</em><br />the frames.</h2>
          </div>
          <div className="behind-collage" aria-label="拍攝現場工作筆記">
            <div className="behind-note behind-note-top"><span className="mono">FIELD NOTE / 014</span><p>把相機放低一點，讓對話先發生。</p></div>
            <div className="behind-frame behind-frame-large"><CirclePlay size={28} strokeWidth={1.1} /><span>LISTEN TO THE ROOM</span></div>
            <div className="behind-note behind-note-bottom"><span className="mono">LIGHT / 17:42</span><p>傍晚的光不會重複，這也是我們等待的理由。</p></div>
            <div className="behind-stamp">LS<br /><span>ARCHIVE</span></div>
          </div>
          <div className="behind-copy">
            <p>真正的故事從來不只發生在快門按下的那一刻。它在抵達前的等待、人物沉默的空白，以及我們決定不拍的那一秒裡慢慢成形。</p>
            <a href="mailto:hello@lensstories.co" className="text-link">Read our field notes <ArrowUpRight size={16} strokeWidth={1.3} /></a>
          </div>
        </section>

        <section id="about" className="manifesto-section content-section">
          <div className="manifesto-mark"><img src={mark} alt="" aria-hidden="true" /></div>
          <div className="manifesto-copy">
            <SectionLabel number="03" children="About LensStories" />
            <p className="manifesto-lede">A lens for the quiet work of making culture.</p>
            <p className="manifesto-body">LensStories 是一個關於品牌、地方與人的視覺故事檔案。我們不只記錄已經發生的事，也練習看見那些正要發生的改變。</p>
            <div className="manifesto-signature">— LensStories editorial team</div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-top"><BrandMark compact /><span className="footer-tagline">Stories with a pulse.</span><a href="mailto:press@lensstories.co" className="footer-press">Media inquiries <ArrowUpRight size={18} strokeWidth={1.2} /></a></div>
        <div className="footer-rule" />
        <div className="footer-bottom"><span>© 2026 LensStories Studio</span><div className="footer-links"><a href="mailto:hello@lensstories.co">Contact</a><a href="#about">About</a><a href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="LensStories Instagram"><Instagram size={16} strokeWidth={1.3} /></a></div><span className="footer-credit">Made for the curious.</span></div>
      </footer>
    </div>
  );
}
