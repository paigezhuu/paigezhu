import Link from 'next/link';
import styles from './Navbar.module.css';

const Navbar = () => {
    return (
        <nav className={styles.navbar}>
            <div className={`container ${styles.navContainer}`}>
                <Link href="/" className={styles.logo}>
                    Paige Zhu
                </Link>
                <ul className={styles.navLinks}>
                    <li><Link href="/">Home</Link></li>
                    <li><Link href="#projects">Projects</Link></li>
                    <li><a href="https://docs.google.com/document/d/1H9Y3saiHo2hNt4Pu0a9lY4JmMTR4gUapVKGa6yjPWA4/edit?usp=sharing" target="_blank" rel="noopener noreferrer">Resume</a></li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
