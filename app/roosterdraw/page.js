'use client';
import Image from 'next/image';
import { ExternalLink, Palette, Layers, Sparkles, Download } from 'lucide-react';

export default function RoosterDrawPage() {
    return (
        <div className="section-padding container" style={{ minHeight: '75vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{
                maxWidth: '880px',
                width: '100%',
                background: 'linear-gradient(145deg, rgba(19, 34, 56, 0.95), rgba(10, 20, 36, 0.98))',
                border: '1px solid rgba(255, 213, 0, 0.25)',
                borderRadius: '20px',
                padding: '3rem 2rem',
                textAlign: 'center',
                boxShadow: '0 20px 50px rgba(0, 0, 0, 0.45)'
            }}>
                {/* Logo */}
                <div style={{
                    display: 'inline-flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginBottom: '1.5rem',
                    borderRadius: '24px',
                    overflow: 'hidden',
                    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.4)',
                    border: '2px solid rgba(255, 213, 0, 0.35)'
                }}>
                    <Image
                        src="/images/roosterdraw-logo.png"
                        alt="RoosterDraw Logo"
                        width={180}
                        height={180}
                        style={{ objectFit: 'cover', display: 'block' }}
                        priority
                    />
                </div>

                {/* Badge */}
                <div style={{ marginBottom: '1rem' }}>
                    <span style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        background: 'rgba(255, 213, 0, 0.12)',
                        color: 'var(--rooster-yellow)',
                        border: '1px solid rgba(255, 213, 0, 0.35)',
                        padding: '5px 14px',
                        borderRadius: '999px',
                        fontSize: '0.82rem',
                        fontWeight: 'bold',
                        letterSpacing: '0.5px'
                    }}>
                        <Sparkles size={14} /> APP OFICIAL DE DIBUJO DIGITAL
                    </span>
                </div>

                <h1 className="section-title text-center text-yellow" style={{ marginBottom: '1rem', fontSize: '2.5rem' }}>
                    RoosterDraw
                </h1>

                <p style={{
                    color: '#e5e7eb',
                    fontSize: '1.1rem',
                    lineHeight: '1.65',
                    maxWidth: '640px',
                    margin: '0 auto 2.2rem auto'
                }}>
                    Nuestra propia aplicación de dibujo digital pensada para alumnos y artistas de Rooster.
                    Creá ilustraciones, bocetos, cómics y manga con una interfaz rápida, intuitiva y lista para llevar tu trazo al siguiente nivel.
                </p>

                {/* Feature Cards */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                    gap: '1rem',
                    marginBottom: '2.5rem',
                    textAlign: 'left'
                }}>
                    <div style={{ background: 'rgba(255,255,255,0.04)', padding: '1.2rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)' }}>
                        <Palette size={22} color="#ffd500" style={{ marginBottom: '0.5rem' }} />
                        <h3 style={{ color: 'white', fontSize: '1rem', marginBottom: '0.35rem' }}>Pinceles y Trazos</h3>
                        <p style={{ color: '#9ca3af', fontSize: '0.85rem', margin: 0 }}>
                            Herramientas de entintado, lápices, acuarela y estabilizador de línea para dibujar con precisión.
                        </p>
                    </div>
                    <div style={{ background: 'rgba(255,255,255,0.04)', padding: '1.2rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)' }}>
                        <Layers size={22} color="#ffd500" style={{ marginBottom: '0.5rem' }} />
                        <h3 style={{ color: 'white', fontSize: '1rem', marginBottom: '0.35rem' }}>Capas y Flujo Ágil</h3>
                        <p style={{ color: '#9ca3af', fontSize: '0.85rem', margin: 0 }}>
                            Trabajá cómodamente con capas, modos de fusión, reglas de perspectiva y exportación rápida.
                        </p>
                    </div>
                    <div style={{ background: 'rgba(255,255,255,0.04)', padding: '1.2rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)' }}>
                        <Download size={22} color="#ffd500" style={{ marginBottom: '0.5rem' }} />
                        <h3 style={{ color: 'white', fontSize: '1rem', marginBottom: '0.35rem' }}>Descarga Directa</h3>
                        <p style={{ color: '#9ca3af', fontSize: '0.85rem', margin: 0 }}>
                            Accedé al sitio oficial de RoosterDraw para conocer novedades y descargar la aplicación.
                        </p>
                    </div>
                </div>

                {/* CTA Button */}
                <a
                    href="https://roosterdraw.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '1rem 2.2rem',
                        fontSize: '1.1rem',
                        fontWeight: '800',
                        borderRadius: '12px',
                        textDecoration: 'none',
                        boxShadow: '0 8px 25px rgba(255, 213, 0, 0.3)'
                    }}
                >
                    Visitar RoosterDraw.com <ExternalLink size={20} />
                </a>
            </div>
        </div>
    );
}
