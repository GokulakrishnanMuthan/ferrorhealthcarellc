import ProductShowcase from "@/components/ProductShowcase";

export default function SpecialtiesPage() {
    return (
        <div className="fade-in" style={{ paddingTop: '80px' }}>
            <ProductShowcase />
            <section className="section">
                <div className="container">
                    <div style={{ background: 'var(--primary)', color: 'white', padding: '60px', borderRadius: '30px', textAlign: 'center' }}>
                        <h2>Ready to Evaluate Our Accuracy?</h2>
                        <p style={{ color: 'white', opacity: 0.9, marginBottom: '30px' }}>We offer a free pilot of 20-30 charts to demonstrate our quality before you commit.</p>
                        <button style={{ background: 'white', color: 'var(--primary)', padding: '15px 40px', borderRadius: '12px', fontWeight: '800' }}>
                            Start Your Free Pilot
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}
