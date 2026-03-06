import styles from './ServiceGrid.module.css';

const services = [
    {
        title: 'HCC Risk Adjustment',
        description: 'Accurate condition validation, encounter-level gap analysis, and capture of high-complexity chronic conditions.',
        icon: '📊'
    },
    {
        title: 'ED Facility & Pro-Fee',
        description: 'Expert coding for emergency departments with focus on critical care, observation, and bedside procedures.',
        icon: '🚑'
    },
    {
        title: 'Radiology Coding',
        description: 'Precision coding for diagnostic and interventional radiology, covering global vs. professional components.',
        icon: '🩻'
    },
    {
        title: 'E/M Services',
        description: 'Audit-ready coding for office visits, hospitalists, and consultations based on MDM and time requirements.',
        icon: '📋'
    },
    {
        title: 'Compliance Auditing',
        description: 'Thorough internal audits and education feedback to ensure 100% adherence to CMS and payer guidelines.',
        icon: '⚖️'
    },
    {
        title: 'Denial Management',
        description: 'Root-cause analysis of coding-related denials and rapid appeals to improve your first-pass clean claim rate.',
        icon: '🛡️'
    }
];

const ServiceGrid = () => {
    return (
        <section className="section bg-light" id="services">
            <div className="container">
                <div className={styles.sectionHeader}>
                    <span className={styles.subtitle}>Our Services</span>
                    <h2>Specialized <span className="highlight">Medical Coding</span> Solutions</h2>
                    <p>We provide audit-ready, payer-compliant coding services that strengthen your revenue cycle and reduce denials.</p>
                </div>
                <div className={styles.grid}>
                    {services.map((service, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.iconWrapper}>{service.icon}</div>
                            <h3>{service.title}</h3>
                            <p>{service.description}</p>
                            <button className={styles.learnMore}>
                                Get Details <span>→</span>
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServiceGrid;
