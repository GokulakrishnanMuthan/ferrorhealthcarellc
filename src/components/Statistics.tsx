import styles from './Statistics.module.css';

const Statistics = () => {
    const stats = [
        { label: 'Years of Experience', value: '13+', icon: '🏆' },
        { label: 'Coding Accuracy', value: '98%+', icon: '🎯' },
        { label: 'Turnaround Time', value: '24-48h', icon: '⚡' },
        { label: 'Certified Coders', value: 'CPC', icon: '📜' },
    ];

    return (
        <section className={styles.statsSection}>
            <div className="container">
                <div className={styles.statsGrid}>
                    {stats.map((stat, index) => (
                        <div key={index} className={styles.statCard}>
                            <div className={styles.icon}>{stat.icon}</div>
                            <div className={styles.number}>{stat.value}</div>
                            <div className={styles.label}>{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Statistics;
