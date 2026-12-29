export default function ContactoPage() {
    return (
        <div className="section-padding container">
            <h1 className="section-title text-center text-yellow" style={{ marginBottom: '3rem' }}>
                Contacto
            </h1>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '3rem',
                alignItems: 'start'
            }}>
                <div style={{ color: 'var(--white)' }}>
                    <h2 style={{ color: 'var(--rooster-yellow)', marginBottom: '1rem' }}>Visítanos</h2>
                    <p style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>
                        <strong>Dirección:</strong><br />
                        Pedro de Vega 2275<br />
                        Santa Fe, Argentina
                    </p>

                    <h2 style={{ color: 'var(--rooster-yellow)', marginTop: '2rem', marginBottom: '1rem' }}>Llámanos o Escribinos</h2>
                    <p style={{ fontSize: '1.2rem' }}>
                        <strong>Teléfono / WhatsApp:</strong><br />
                        (0342) 155-263036
                    </p>
                    <div style={{ marginTop: '1.5rem' }}>
                        <strong style={{ fontSize: '1.2rem', display: 'block', marginBottom: '0.75rem' }}>Redes Sociales:</strong>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxWidth: '320px' }}>
                            <a
                                href="https://www.instagram.com/roosterespacio"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '12px',
                                    padding: '10px 16px',
                                    borderRadius: '10px',
                                    background: 'rgba(255, 255, 255, 0.05)',
                                    border: '1px solid rgba(255, 213, 0, 0.3)',
                                    color: 'var(--white)',
                                    textDecoration: 'none',
                                    transition: 'all 0.2s ease'
                                }}
                            >
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFD500" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                                </svg>
                                <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.25 }}>
                                    <span style={{ fontSize: '0.78rem', color: '#9ca3af' }}>Instagram</span>
                                    <strong style={{ fontSize: '1rem', color: 'var(--rooster-yellow)' }}>@roosterespacio</strong>
                                </div>
                            </a>

                            <a
                                href="https://www.youtube.com/@roosterespacio"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '12px',
                                    padding: '10px 16px',
                                    borderRadius: '10px',
                                    background: 'rgba(255, 255, 255, 0.05)',
                                    border: '1px solid rgba(255, 213, 0, 0.3)',
                                    color: 'var(--white)',
                                    textDecoration: 'none',
                                    transition: 'all 0.2s ease'
                                }}
                            >
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                                    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="#ef4444"></polygon>
                                </svg>
                                <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.25 }}>
                                    <span style={{ fontSize: '0.78rem', color: '#9ca3af' }}>YouTube</span>
                                    <strong style={{ fontSize: '1rem', color: 'var(--rooster-yellow)' }}>@roosterespacio</strong>
                                </div>
                            </a>
                        </div>
                    </div>
                </div>

                <div style={{
                    height: '400px',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    border: '1px solid #374151'
                }}>
                    <iframe
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        loading="lazy"
                        allowFullScreen
                        referrerPolicy="no-referrer-when-downgrade"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3406.2719280145217!2d-60.69420792348398!3d-31.603310306260718!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x959754160a0f5d91%3A0xc6c421711776596e!2sPedro%20de%20Vega%202275%2C%20S3004EML%20Santa%20Fe!5e0!3m2!1ses-419!2sar!4v1705008544000!5m2!1ses-419!2sar"
                    ></iframe>
                </div>
            </div>
        </div>
    );
}
