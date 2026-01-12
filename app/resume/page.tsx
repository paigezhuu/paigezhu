import styles from './page.module.css';

export default function Resume() {
    return (
        <div className="container section">
            <h1 className={styles.header}>Resume</h1>

            <div className={styles.resumeSection}>
                <h2>Education</h2>
                <div className={styles.item}>
                    <h3>Example High School</h3>
                    <p className={styles.date}>September 2022 - Present</p>
                    <p>GPA: 4.0/4.0</p>
                    <p>Relevant Coursework: AP Computer Science A, AP Calculus BC, physics C.</p>
                </div>
            </div>

            <div className={styles.resumeSection}>
                <h2>Experience</h2>
                <div className={styles.item}>
                    <h3>Software Engineering Intern</h3>
                    <p className={styles.subHeader}>Tech Company Inc.</p>
                    <p className={styles.date}>June 2024 - August 2024</p>
                    <ul className={styles.list}>
                        <li>Developed a new feature for the intern dashboard using React.</li>
                        <li>Collaborated with senior engineers to debug backend issues.</li>
                    </ul>
                </div>
            </div>

            <div className={styles.resumeSection}>
                <h2>Skills</h2>
                <div className={styles.skillsGrid}>
                    <div>
                        <h3>Languages</h3>
                        <p>JavaScript, Python, Java, C++</p>
                    </div>
                    <div>
                        <h3>Technologies</h3>
                        <p>React, Next.js, Node.js, Git, Firebase</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
