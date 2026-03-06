import styles from './Testimonials.module.css';

const testimonials = [
    {
        name: 'Medical Practice Administrator',
        role: 'Healthcare Provider',
        text: 'Ferror Healthcare LLC has been an exceptional partner in our medical coding and auditing operations. Their team consistently delivers accurate, timely, and compliance-focused results that strengthen our revenue cycle and reduce denials.',
        rating: 5
    }
];

const Testimonials = () => {
    return (
        <section className="section bg-light">
            <div className="container">
                <div className={styles.sectionHeader}>
                    <span className={styles.subtitle}>Testimonials</span>
                    <h2>What Our <span className="highlight">Patients Say</span></h2>
                </div>
                <div className={styles.grid}>
                    {testimonials.map((t, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.rating}>
                                {'★'.repeat(t.rating)}{'☆'.repeat(5 - t.rating)}
                            </div>
                            <p className={styles.text}>"{t.text}"</p>
                            <div className={styles.author}>
                                <div className={styles.avatar}>{t.name.charAt(0)}</div>
                                <div>
                                    <h4 className={styles.name}>{t.name}</h4>
                                    <p className={styles.role}>{t.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
