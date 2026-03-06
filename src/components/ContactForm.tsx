'use client';

import { useState } from 'react';
import styles from './ContactForm.module.css';

const ContactForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Thank you for your interest in our Free Pilot Program! We will contact you shortly to set up a discovery call.');
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <section className="section" id="contact">
            <div className="container">
                <div className={styles.grid}>
                    <div className={styles.info}>
                        <span className={styles.subtitle}>Get In Touch</span>
                        <h2>Ready to Optimize Your <span className="highlight">Revenue Cycle?</span></h2>
                        <p>Our team of CPC-certified experts is ready to assist you. Contact us for a free pilot of 20-30 charts to see our quality first-hand.</p>

                        <div className={styles.contactItems}>
                            <div className={styles.contactItem}>
                                <div className={styles.icon}>📍</div>
                                <div>
                                    <h4>Our Office</h4>
                                    <p>1337 W 43rd St Ste B #2044, Houston, TX 77018</p>
                                </div>
                            </div>
                            <div className={styles.contactItem}>
                                <div className={styles.icon}>📞</div>
                                <div>
                                    <h4>Call Us</h4>
                                    <p>+1 (713) 701-1113</p>
                                </div>
                            </div>
                            <div className={styles.contactItem}>
                                <div className={styles.icon}>✉️</div>
                                <div>
                                    <h4>Email Us</h4>
                                    <p>dison@ferrorhealthcarellc.com</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <form className={styles.form} onSubmit={handleSubmit}>
                        <div className={styles.inputGroup}>
                            <input
                                type="text"
                                name="name"
                                placeholder="Your Name"
                                required
                                value={formData.name}
                                onChange={handleChange}
                            />
                            <input
                                type="email"
                                name="email"
                                placeholder="Your Email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </div>
                        <div className={styles.inputGroup}>
                            <input
                                type="tel"
                                name="phone"
                                placeholder="Phone Number"
                                value={formData.phone}
                                onChange={handleChange}
                            />
                            <select name="subject" value={formData.subject} onChange={handleChange}>
                                <option value="">Select Service Area</option>
                                <option value="pilot">Free Pilot Request</option>
                                <option value="hcc">HCC Risk Adjustment</option>
                                <option value="ed">ED Facility/Pro-Fee</option>
                                <option value="radiology">Radiology Coding</option>
                                <option value="em">E/M Auditing</option>
                                <option value="compliance">Compliance Review</option>
                            </select>
                        </div>
                        <textarea
                            name="message"
                            placeholder="Tell us about your coding needs..."
                            rows={5}
                            required
                            value={formData.message}
                            onChange={handleChange}
                        ></textarea>
                        <button type="submit" className={styles.submitBtn}>
                            Request Free Pilot
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default ContactForm;
