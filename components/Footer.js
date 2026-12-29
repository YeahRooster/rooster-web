import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.content}>
                <div className={styles.section}>
                    <h3 className={styles.heading}>Rooster</h3>
                    <p>Espacio de Arte</p>
                </div>
                <div className={styles.section}>
                    <h4 className={styles.subheading}>Ubicación</h4>
                    <p>Pedro de Vega 2275</p>
                    <p>Santa Fe, Argentina</p>
                </div>
                <div className={styles.section}>
                    <h4 className={styles.subheading}>Contacto</h4>
                    <p>Tel: (0342) 155-263036</p>
                    <div className={styles.socials}>
                        <a
                            href="https://www.instagram.com/roosterespacio"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.socialLink}
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFD500" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                            </svg>
                            <span>Instagram: @roosterespacio</span>
                        </a>
                        <a
                            href="https://www.youtube.com/@roosterespacio"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.socialLink}
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                                <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="#ef4444"></polygon>
                            </svg>
                            <span>YouTube: @roosterespacio</span>
                        </a>
                    </div>
                </div>
            </div>
            <div className={styles.copyright}>
                &copy; {new Date().getFullYear()} Rooster Espacio de Arte. Todos los derechos reservados.
            </div>
        </footer>
    );
}
