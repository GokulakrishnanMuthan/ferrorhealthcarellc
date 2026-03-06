'use client';

import Hero from "@/components/Hero";

export default function AboutPage() {
    return (
        <div className="fade-in">
            <section className="section" style={{ paddingTop: '120px' }}>
                <div className="container">
                    <span style={{ color: 'var(--primary)', fontWeight: 'bold', textTransform: 'uppercase' }}>Our Expertise & Mission</span>
                    <h1 style={{ fontSize: '3rem', margin: '20px 0' }}>About Ferror Healthcare</h1>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'flex-start' }}>
                        <div>
                            <p style={{ fontSize: '1.1rem', marginBottom: '25px', lineHeight: '1.8' }}>
                                At Ferror Healthcare LLC, we serve as a trusted, HIPAA-compliant coding and audit partner
                                for U.S. hospitals, provider groups, and RCM companies seeking accuracy, speed, and compliance.
                            </p>
                            <p style={{ fontSize: '1.1rem', marginBottom: '25px', lineHeight: '1.8' }}>
                                Registered in the U.S. and based in Houston, Texas, we bring over 13 years of CPC-certified
                                experience across all major specialties — including Radiology, Emergency Department (ED),
                                HCC Risk Adjustment, and E/M coding.
                            </p>
                            <p style={{ fontSize: '1.1rem', marginBottom: '30px', lineHeight: '1.8' }}>
                                We combine the precision of clinical expertise with a quality-first workflow that reduces
                                denials, strengthens documentation integrity, and accelerates reimbursement cycles.
                                Every project is supported by HIPAA-trained coders working in U.S. business hours,
                                connected via secure VPN and BAA-enabled communication systems to protect PHI at every step.
                            </p>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                            <div style={{ background: 'var(--secondary)', borderRadius: '30px', padding: '40px' }}>
                                <h3 style={{ borderBottom: '2px solid var(--primary)', display: 'inline-block', marginBottom: '25px', fontSize: '1.2rem' }}>
                                    We Deliver Measurable Value Through:
                                </h3>
                                <ul style={{ listStyle: 'none', padding: 0 }}>
                                    <li style={{ marginBottom: '15px', display: 'flex', gap: '12px', fontSize: '0.95rem' }}>
                                        <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>✓</span>
                                        <span><strong>98%+ coding accuracy</strong> and 24- to 48-hour turnaround time</span>
                                    </li>
                                    <li style={{ marginBottom: '15px', display: 'flex', gap: '12px', fontSize: '0.95rem' }}>
                                        <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>✓</span>
                                        <span><strong>CPC-certified coders</strong> aligned to U.S. payer policies and CMS updates</span>
                                    </li>
                                    <li style={{ marginBottom: '15px', display: 'flex', gap: '12px', fontSize: '0.95rem' }}>
                                        <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>✓</span>
                                        <span><strong>Scalable engagement models</strong> — direct provider, RCM partnerships, or C2C contracts</span>
                                    </li>
                                    <li style={{ marginBottom: '0', display: 'flex', gap: '12px', fontSize: '0.95rem' }}>
                                        <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>✓</span>
                                        <span><strong>Full audit traceability</strong> with compliance logs and performance metrics</span>
                                    </li>
                                </ul>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                                <div style={{ borderRadius: '20px', overflow: 'hidden', boxShadow: 'var(--shadow)', height: '200px' }}>
                                    <img src="/images/about-1.png" alt="Medical Coding Specialist" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                </div>
                                <div style={{ borderRadius: '20px', overflow: 'hidden', boxShadow: 'var(--shadow)', height: '200px' }}>
                                    <img src="/images/about-2.png" alt="Healthcare Data Analysis" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Free Pilot Program Card */}
                    <div style={{
                        marginTop: '60px',
                        background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)',
                        borderRadius: '30px',
                        padding: '60px',
                        color: 'white',
                        textAlign: 'center',
                        boxShadow: '0 20px 40px rgba(0, 112, 243, 0.2)'
                    }}>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>Free Pilot Program</h2>
                        <p style={{ fontSize: '1.25rem', maxWidth: '800px', margin: '0 auto 40px', lineHeight: '1.6', color: 'rgba(255, 255, 255, 0.9)' }}>
                            To help new partners experience our quality firsthand, we offer a no-cost pilot
                            of 20–30 charts — so you can evaluate our accuracy, turnaround, and
                            workflow alignment before any commitment.
                        </p>
                        <a href="/contact" style={{
                            display: 'inline-block',
                            background: 'white',
                            color: 'var(--primary)',
                            padding: '18px 40px',
                            borderRadius: '50px',
                            fontWeight: 'bold',
                            fontSize: '1.1rem',
                            transition: 'transform 0.3s ease'
                        }}
                            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            Request Your Free Pilot
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
