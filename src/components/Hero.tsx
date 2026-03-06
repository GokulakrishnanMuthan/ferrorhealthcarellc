import Link from 'next/link';
import styles from './Hero.module.css';

const Hero = () => {
    return (
        <section className={styles.hero}>
            <div className={`container ${styles.heroContainer}`}>
                <div className={`${styles.content} fade-in`}>
                    <span className={styles.badge}>HIPAA-Compliant Coding & Auditing</span>
                    <h1>Precise <span className={styles.highlight}>Medical Coding</span> for Maximum Revenue</h1>
                    <p>
                        Your trusted partner for audit-ready, payer-compliant coding.
                        We deliver 98%+ accuracy with a 24-48 hour turnaround,
                        empowering your clinical team to focus on patient care.
                    </p>
                    <div className={styles.actions}>
                        <Link href="/contact" className={styles.primaryBtn}>
                            Get Free Pilot
                        </Link>
                        <Link href="/services" className={styles.secondaryBtn}>
                            Our Services
                        </Link>
                    </div>
                    <div className={styles.stats}>
                        <div className={styles.statItem}>
                            <span className={styles.statNumber}>98%+</span>
                            <span className={styles.statLabel}>Accuracy Rate</span>
                        </div>
                        <div className={styles.statItem}>
                            <span className={styles.statNumber}>13+</span>
                            <span className={styles.statLabel}>Years Expertise</span>
                        </div>
                        <div className={styles.statItem}>
                            <span className={styles.statNumber}>24-48h</span>
                            <span className={styles.statLabel}>Turnaround Time</span>
                        </div>
                    </div>
                </div>
                <div className={styles.imageWrapper}>
                    <div className={styles.imagePlaceholder}>
                        {/* Using a stylized SVG as a placeholder for a premium feel until images are generated */}
                        <svg viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg">
                            <defs>
                                <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" style={{ stopColor: '#0070f3', stopOpacity: 1 }} />
                                    <stop offset="100%" style={{ stopColor: '#e3f2fd', stopOpacity: 1 }} />
                                </linearGradient>
                            </defs>
                            <circle cx="250" cy="250" r="200" fill="url(#grad1)" opacity="0.1" />
                            <rect x="150" y="150" width="200" height="200" rx="20" fill="white" />
                            <path d="M250 200V300M200 250H300" stroke="#0070f3" strokeWidth="20" strokeLinecap="round" />
                        </svg>
                    </div>
                    <div className={styles.floatingCard}>
                        <div className={styles.cardIcon}>✓</div>
                        <div>
                            <h4>Top Rated</h4>
                            <p>2026 Excellence Award</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
