import styles from './page.module.css';

const books = [
    {
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        rating: 5,
        thoughts: "A hauntingly beautiful critique of the American Dream."
    },
    {
        title: "Project Hail Mary",
        author: "Andy Weir",
        rating: 5,
        thoughts: "Incredible science fiction with a surprisingly heartwarming friendship."
    },
    {
        title: "1984",
        author: "George Orwell",
        rating: 4,
        thoughts: "Terrifyingly relevant, though a bit dry in the middle."
    },
    {
        title: "Dune",
        author: "Frank Herbert",
        rating: 4.5,
        thoughts: "Epic world-building. Can't wait to read the next one."
    }
];

export default function Hobbies() {
    return (
        <div className="container section">
            <h1 style={{ marginBottom: '2rem' }}>Hobbies & Interests</h1>

            <section className={styles.section}>
                <h2>📚 Book Log</h2>
                <p style={{ marginBottom: '2rem' }}>
                    I love reading! Here are some of the books I&apos;ve read recently and my ratings.
                </p>

                <div className={styles.bookGrid}>
                    {books.map((book, index) => (
                        <div key={index} className={styles.bookCard}>
                            <div className={styles.bookHeader}>
                                <h3 className={styles.bookTitle}>{book.title}</h3>
                                <span className={styles.rating}>{'★'.repeat(Math.round(book.rating))}</span>
                            </div>
                            <p className={styles.author}>by {book.author}</p>
                            <p className={styles.thoughts}>&quot;{book.thoughts}&quot;</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className={styles.section}>
                <h2>🎸 Other Interests</h2>
                <ul className={styles.hobbyList}>
                    <li>
                        <strong>Photography:</strong> I enjoy capturing nature and urban landscapes.
                    </li>
                    <li>
                        <strong>Gaming:</strong> Big fan of strategy games and RPGs.
                    </li>
                    <li>
                        <strong>Hiking:</strong> Exploring local trails on weekends.
                    </li>
                </ul>
            </section>
        </div>
    );
}
