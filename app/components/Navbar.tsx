import Link from 'next/link';
import styles from './Navbar.module.css';

const Navbar = () => {
    return (
        <nav className={styles.navbar}>
            <div className={`container ${styles.navContainer}`}>
                <Link href="/" className={styles.logo}>
                    MyPortfolio
                </Link>
                <ul className={styles.navLinks}>
                    <li><Link href="/">Home</Link></li>
                    <li><Link href="/projects">Projects</Link></li>
                    <li><Link href="/resume">Resume</Link></li>
                    <li><Link href="/hobbies">Hobbies</Link></li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
