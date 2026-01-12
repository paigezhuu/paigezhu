import Link from 'next/link';
import styles from './page.module.css';
import ProjectCard from './components/ProjectCard';
import FadeIn from './components/FadeIn';

const papers = [
  {
    title: "Epidemiological-Inspired Model of Post-Operational Chronic Pain in Scoliosis Patients",
    description: "Modeling post operative chronic pain in scoliosis patients using epidemiological frameworks and machine learning to predict long term recovery outcomes.",
    tags: ["AI", "Research", "Scoliosis"],
    // link: "/papers/optimizing-neural-networks.pdf", // Placeholder
    // image: "https://placehold.co/600x400/png"
  },
  {
    title: "The Image of Vincular Pattern-Avoiding Machines",
    description: "Characterizing the image of stack sorting machines on vincular pattern avoiding permutations through combinatorial structure and recursive enumeration.",
    tags: ["Mathematics", "Research", "Combinatorics"],
    // link: "/papers/sustainable-energy.pdf", // Placeholder
    // image: "https://placehold.co/600x400/png"
  },
  {
    title: "Research Project on Identifying Relevant Genes to Cognitive Function",
    description: "Identifying genes and biological pathways linked to cognitive function through RNA Seq analysis and functional enrichment methods.",
    tags: ["Biomedical", "Research", "Genes"],
    // link: "/papers/quantum-cryptography.pdf", // Placeholder
    // image: "https://placehold.co/600x400/png"
  },
  {
    title: "Machine Learning-Driven Wildfire Risk Analysis and Mitigation in California",
    description: "Predicting and mitigating wildfire risk in California using machine learning models applied to environmental and climate data.",
    tags: ["AI", "Research", "Wildfire"],
    // link: "/papers/quantum-cryptography.pdf", // Placeholder
    // image: "https://placehold.co/600x400/png"
  }
];

export default function Home() {
  return (
    <div className={styles.homeContainer}>
      <section className={styles.hero}>
        <div className={styles.heroNav}>
          <a href="#about">about</a>
          <a href="#projects">projects</a>
          <a href="#contact">contact</a>
          <a href="https://drive.google.com/file/d/1rDjQTfTo6fg1HA-VfVKwQ5H01WrQIA-4/view?usp=sharing" target="_blank" rel="noopener noreferrer">resume</a>
        </div>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>
            hi, i&apos;m <span className={styles.name}>paige</span>.
          </h1>
          <div className={styles.socialIcons}>
            <a href="mailto:paigezhu09@gmail.com" aria-label="Email">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
            </a>
            <a href="https://github.com/paigezhuu" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
            </a>
          </div>
        </div>
        <a href="#about" className={styles.scrollDown} aria-label="Scroll down">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
          </svg>
        </a>
      </section>

      <section id="about" className={styles.section}>
        <div className={styles.splitLayout}>
          <div className={styles.leftPane}>
            <FadeIn>
              <h2>about</h2>
            </FadeIn>
          </div>
          <div className={styles.rightPane}>
            <FadeIn delay={200}>
              <div className={styles.scrollableContent}>
                <p>
                  high school junior at phillips academy andover interested in math and
                  computer science. i love learning new things and working on projects
                  at the intersection of mathematical modeling, ai, and biomedicine,
                  especially when they connect to real world problems.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section id="projects" className={styles.section}>
        <div className={styles.splitLayout}>
          <div className={styles.leftPane}>
            <FadeIn>
              <h2>projects</h2>
            </FadeIn>
          </div>
          <div className={styles.rightPane}>
            <FadeIn delay={200}>
              <div className={styles.scrollableContent}>
                <div className={styles.papersGrid}>
                  {papers.map((paper, index) => (
                    <ProjectCard key={index} {...paper} />
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section id="contact" className={styles.contactSection}>
        <div className={styles.splitLayout}>
          <div className={styles.leftPane}>
            <FadeIn>
              <h2>contact</h2>
            </FadeIn>
          </div>
          <div className={styles.rightPane}>
            <FadeIn delay={200}>
              <div className={styles.scrollableContent}>
                <div className={styles.contactInfo}>
                  <p>
                    <strong>email:</strong> <a href="mailto:paigezhu09@gmail.com">paigezhu09@gmail.com</a>
                  </p>
                  <p>
                    <strong>phone:</strong> <a href="tel:5712248154">571-224-8154</a>
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </div>
  );
}
