import ServiceGrid from "@/components/ServiceGrid";

export default function ServicesPage() {
    return (
        <div className="fade-in" style={{ paddingTop: '80px' }}>
            <ServiceGrid />
            <section className="section bg-light">
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                        <h2>Revenue Cycle Optimization</h2>
                        <p>Specialized programs to strengthen your practice's financial health.</p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px' }}>
                        {[
                            { name: 'Provider Education', desc: 'Feedback loops to align clinical documentation with coding requirements.' },
                            { name: 'Compliance Reviews', desc: 'Internal audits focusing on NCCI edits and LCD/NCD guidelines.' },
                            { name: 'Denial Management', desc: 'Root-cause analysis and rapid appeals to improve clean claim rates.' },
                            { name: 'Clean-Claim Auditing', desc: 'Pre-submission audits to ensure audit-ready and payer-compliant files.' }
                        ].map((item) => (
                            <div key={item.name} style={{ background: 'white', padding: '30px', borderRadius: '20px', border: '1px solid var(--border)' }}>
                                <h3>{item.name}</h3>
                                <p>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
