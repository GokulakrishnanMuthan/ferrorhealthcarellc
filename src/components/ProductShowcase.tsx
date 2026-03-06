import styles from './ProductShowcase.module.css';

const specializations = [
    {
        name: 'Facility Coding',
        category: 'Acute Care',
        description: 'Expertise in DRG, PCS, and facility-level emergency department coding.',
        icon: '🏥'
    },
    {
        name: 'Pro-Fee Coding',
        category: 'Physician Services',
        description: 'Specialized professional fee coding for all medical and surgical specialties.',
        icon: '🩺'
    },
    {
        name: 'HCC Risk Adjustment',
        category: 'Payer Compliance',
        description: 'Optimizing RAF scores through precise condition capture and validation.',
        icon: '📊'
    },
    {
        name: 'NCD/LCD Compliance',
        category: 'Audit Prevention',
        description: 'Ensuring medical necessity requirements are met for clean claim submission.',
        icon: '✅'
    }
];

const ProductShowcase = () => {
    return (
        <section className="section" id="specialties">
            <div className="container">
                <div className={styles.sectionHeader}>
                    <span className={styles.subtitle}>Our Specialties</span>
                    <h2>Focused <span className="highlight">Expertise Areas</span></h2>
                    <p>We provide deep domain knowledge across multiple complex coding landscapes.</p>
                </div>
                <div className={styles.productGrid}>
                    {specializations.map((spec, index) => (
                        <div key={index} className={styles.productCard}>
                            <div className={styles.imagePlaceholder}>
                                <span className={styles.emojiIcon}>{spec.icon}</span>
                            </div>
                            <div className={styles.productInfo}>
                                <span className={styles.category}>{spec.category}</span>
                                <h3>{spec.name}</h3>
                                <p style={{ fontSize: '0.9rem', marginBottom: '20px' }}>{spec.description}</p>
                                <div className={styles.footer}>
                                    <button className={styles.cartBtn}>Learn More</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProductShowcase;
