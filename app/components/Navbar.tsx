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
                    <li><a href="https://drive.google.com/file/d/1xqqFGLi8CiEhyfyKhaWb_Cv-BY6_GxrA/view?usp=sharing" target="_blank" rel="noopener noreferrer">Resume</a></li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
