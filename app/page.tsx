import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.homeContainer}>
      <section className={styles.hero}>
        <h1 className={styles.title}>
          Hi, I&apos;m <span className={styles.name}>Paige</span>.
          <br />
          I build the future.
        </h1>
        <p className={styles.subtitle}>
          High School Student &bull; Developer &bull; Innovator
        </p>
        <div className={styles.ctaGroup}>
          <Link href="/projects" className="btn">
            View My Work
          </Link>
          <Link href="/resume" className="btn btn-secondary">
            See My Resume
          </Link>
        </div>
      </section>

      <section className={`section ${styles.about}`}>
        <div className="container">
          <h2>About Me</h2>
          <p>
            I&apos;m a passionate high school student with a love for technology and coding.
            I enjoy building web applications, exploring new tools, and solving real-world problems.
            When I&apos;m not coding, you can find me learning about AI, participating in hackathons,
            or planning my next big project.
          </p>
          <p>
            Welcome to my digital garden. Feel free to look around!
          </p>
        </div>
      </section>
    </div>
  );
}
