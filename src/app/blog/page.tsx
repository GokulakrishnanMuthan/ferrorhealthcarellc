import styles from './Blog.module.css';

const posts = [
    {
        title: '2026 ICD-10-CM Update Overview',
        excerpt: 'Stay ahead of the curve with the latest changes in diagnostic coding for the upcoming year.',
        date: 'March 15, 2026',
        category: 'Industry Updates'
    },
    {
        title: 'HCC Model V28 vs V24: Key Differences',
        excerpt: 'Understanding the impact of the V28 transition on your risk adjustment scores.',
        date: 'March 10, 2026',
        category: 'HCC Coding'
    },
    {
        title: 'Top 5 Audit Triggers in Radiology',
        excerpt: 'How to avoid common pitfalls that lead to payer audits and denials in imaging services.',
        date: 'March 5, 2026',
        category: 'Auditing'
    }
];

export default function BlogPage() {
    return (
        <div className="fade-in" style={{ paddingTop: '120px' }}>
            <section className="section">
                <div className="container">
                    <div style={{ marginBottom: '60px' }}>
                        <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>Health Resources</span>
                        <h1 style={{ fontSize: '3rem', margin: '15px 0' }}>Latest News & Articles</h1>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '40px' }}>
                        {posts.map((post, index) => (
                            <article key={index} style={{ borderBottom: '1px solid var(--border)', paddingBottom: '30px' }}>
                                <span style={{ color: 'var(--primary)', fontSize: '0.85rem', fontWeight: 'bold' }}>{post.category}</span>
                                <h3 style={{ fontSize: '1.5rem', margin: '10px 0 20px' }}>{post.title}</h3>
                                <p style={{ marginBottom: '20px' }}>{post.excerpt}</p>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{post.date}</span>
                                    <button style={{ color: 'var(--primary)', fontWeight: 'bold' }}>Read More →</button>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
