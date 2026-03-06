import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
    return (
        <div className="fade-in" style={{ paddingTop: '80px' }}>
            <ContactForm />
            <section className="section bg-light">
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '30px', textAlign: 'center' }}>
                        <div>
                            <h3>Office Houston</h3>
                            <p>+1 (713) 701-1113</p>
                        </div>
                        <div>
                            <h3>Business Hours</h3>
                            <p>Mon - Fri: 9AM - 5PM CST</p>
                        </div>
                        <div>
                            <h3>Support</h3>
                            <p>support@ferrorhealthcarellc.com</p>
                        </div>
                        <div>
                            <h3>General Inquiry</h3>
                            <p>dison@ferrorhealthcarellc.com</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
