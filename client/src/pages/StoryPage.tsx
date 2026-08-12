/* LensStories visual system: 黑曜石放映室／故事詳情頁是電影感滾動閱讀；左側影像像固定鏡頭，右側文字像字幕，暖色只作章節與引導。 */

import { ArrowLeft, ArrowUpRight, ChevronDown } from "lucide-react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Link, useRoute } from "wouter";
import { useEffect } from "react";
import { stories, type Story } from "./Home";

const mark = "/manus-storage/lensstories-mark_15ffc3ee.png";

export default function StoryPage() {
  const [, params] = useRoute<{ slug: string }>("/story/:slug");
  const story: Story = stories.find((item: Story) => item.slug === params?.slug) ?? stories[0];
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    document.title = `${story.title} — LensStories`;
    window.scrollTo(0, 0);
  }, [story.title]);

  return (
    <div className="story-page">
      <motion.div className="reading-progress" style={{ scaleX: progress }} />
      <header className="story-header">
        <Link href="/" className="story-back"><ArrowLeft size={17} strokeWidth={1.2} /> <span>Back to archive</span></Link>
        <Link href="/" className="story-wordmark"><img src={mark} alt="" aria-hidden="true" /><span><strong>Lens</strong>Stories</span></Link>
        <span className="story-edition">LS / {story.index} — 03</span>
      </header>

      <main>
        <section className="story-opening">
          <div className="story-opening-image"><img src={story.image} alt="" /></div>
          <div className="story-opening-overlay" />
          <div className="story-opening-copy">
            <div className="story-kicker"><span>{story.tag}</span><span>{story.meta}</span></div>
            <h1>{story.title}</h1>
            <p>{story.excerpt}</p>
          </div>
          <div className="story-opening-rail"><span>{story.index}</span><span className="hero-chapter-rule" /><span>SCROLL TO READ</span><ChevronDown size={15} strokeWidth={1.1} /></div>
        </section>

        <section className="story-reading content-section">
          <div className="story-reading-aside">
            <div className="story-sticky-note"><span className="mono">A STORY IN THREE MOVEMENTS</span><span className="aside-rule" /><span>01 — ARRIVAL</span><span>02 — LISTENING</span><span>03 — LEAVING</span></div>
          </div>
          <article className="story-article">
            <div className="article-lede">有些地方不需要被解釋。只要在那裡待久一點，光線、手勢與沉默會自己開始說話。</div>
            {story.body.slice(0, 2).map((paragraph: string, index: number) => (
              <motion.p key={paragraph} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.6, delay: index * 0.05 }}>{paragraph}</motion.p>
            ))}
            <figure className="story-inline-frame">
              <div className="story-inline-image"><img src={story.image} alt="" /></div>
              <figcaption><span className="mono">FRAME {story.index} / 02</span><span>在沉默變得清晰之前，我們先讓鏡頭保持安靜。</span></figcaption>
            </figure>
            {story.body.slice(2).map((paragraph: string, index: number) => (
              <motion.p key={paragraph} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.6, delay: index * 0.05 }}>{paragraph}</motion.p>
            ))}
            <blockquote>“{story.quote}”</blockquote>
            <div className="article-credit"><span className="mono">WORDS / LENSSTORIES EDITORIAL</span><span className="mono">PHOTOGRAPHS / FIELD UNIT 01</span></div>
          </article>
        </section>

        <section className="story-afterword content-section">
          <div className="afterword-index"><span>{story.index}</span><span className="aside-rule" /><span>END OF FRAME</span></div>
          <div className="afterword-copy"><p>每一個鏡頭都會離開，但觀看的方式可以留下來。</p><Link href="/" className="text-link">Continue through the archive <ArrowUpRight size={16} strokeWidth={1.3} /></Link></div>
        </section>
      </main>

      <footer className="story-footer"><Link href="/" className="story-wordmark"><img src={mark} alt="" aria-hidden="true" /><span><strong>Lens</strong>Stories</span></Link><a href="mailto:press@lensstories.co">Media inquiries <ArrowUpRight size={16} strokeWidth={1.2} /></a><span>© 2026 LensStories Studio</span></footer>
    </div>
  );
}
