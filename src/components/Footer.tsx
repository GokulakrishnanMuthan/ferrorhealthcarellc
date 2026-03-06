import Link from 'next/link';
import styles from './Footer.module.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.footerGrid}>
                    <div className={styles.footerInfo}>
                        <Link href="/" className={styles.logo}>
                            <img src="/logo.png" alt="Ferror Healthcare Logo" className={styles.logoImage} />
                        </Link>
                        <p className={styles.description}>
                            U.S.-registered medical coding and auditing services.
                            Providing audit-ready, payer-compliant coding for clinical teams
                            nationwide.
                        </p>
                    </div>

                    <div className={styles.footerLinks}>
                        <h3>Company</h3>
                        <Link href="/about">About Us</Link>
                        <Link href="/services">Our Services</Link>
                        <Link href="/specialties">Specialties</Link>
                        <Link href="/blog">Resources</Link>
                    </div>

                    <div className={styles.footerLinks}>
                        <h3>Services</h3>
                        <Link href="/services#hcc">HCC Coding</Link>
                        <Link href="/services#ed">ED Coding</Link>
                        <Link href="/services#radiology">Radiology</Link>
                        <Link href="/services#auditing">Auditing</Link>
                    </div>

                    <div className={styles.footerContact}>
                        <h3>Contact Us</h3>
                        <p>1337 W 43rd St Ste B #2044, Houston, TX 77018</p>
                        <p>Phone: +1 (713) 701-1113</p>
                        <p>Email: dison@ferrorhealthcarellc.com</p>
                    </div>
                </div>

                <div className={styles.bottomBar}>
                    <p>&copy; {currentYear} Ferror Healthcare LLC. All rights reserved.</p>
                    <div className={styles.legalLinks}>
                        <Link href="/privacy">Privacy Policy</Link>
                        <Link href="/terms">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
