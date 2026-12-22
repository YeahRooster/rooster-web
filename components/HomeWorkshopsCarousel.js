'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

export default function HomeWorkshopsCarousel() {
    const [workshops, setWorkshops] = useState([]);
    const [loading, setLoading] = useState(true);
    const scrollRef = useRef(null);

    useEffect(() => {
        const fetchWorkshops = async () => {
            try {
                const res = await fetch('/api/v2/workshops');
                if (!res.ok) {
                    setWorkshops([
                        { id: 'dibujo', titulo: 'TALLER DE DIBUJO', descripcion: 'Anatomía, perspectiva, entintado y técnicas profesionales.', imagen: '/images/poster-dibujo-final.png' },
                        { id: 'manga', titulo: 'TALLER DE MANGA', descripcion: 'Creación de personajes, narrativa y estilo manga.', imagen: '/images/poster-manga-final.png' },
                        { id: 'guion', titulo: 'TALLER DE GUION DE HISTORIETAS', descripcion: 'El arte de la aventura: estructurar historias y escribir guiones.', imagen: '/images/poster-guion-final.png' }
                    ]);
                    return;
                }
                const data = await res.json();
                const list = Array.isArray(data) ? data : (data.workshops || data.data || []);

                // Agrupar por título base para no repetir turnos del mismo taller
                const uniqueMap = new Map();
                list.forEach((w) => {
                    if (w.activo === false) return;
                    const rawTitle = w.title || w.titulo || w.nombre || '';
                    const baseTitle = rawTitle.split('-')[0].trim();
                    if (!baseTitle) return;
                    if (!uniqueMap.has(baseTitle)) {
                        uniqueMap.set(baseTitle, {
                            id: w.id,
                            titulo: baseTitle,
                            descripcion: w.description || w.descripcion || '',
                            imagen: w.image || w.imagen_url || w.imagen || '/images/poster-dibujo-final.png'
                        });
                    }
                });

                setWorkshops(Array.from(uniqueMap.values()));
            } catch (err) {
                console.error('Error en HomeWorkshopsCarousel:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchWorkshops();
    }, []);

    const scroll = (direction) => {
        if (!scrollRef.current) return;
        const amount = direction === 'left' ? -320 : 320;
        scrollRef.current.scrollBy({ left: amount, behavior: 'smooth' });
    };

    if (loading) {
        return (
            <div style={{ textAlign: 'center', color: '#cbd5e1', padding: '2rem 0' }}>
                Cargando talleres...
            </div>
        );
    }

    if (workshops.length === 0) {
        return null;
    }

    return (
        <div style={{ position: 'relative', maxWidth: '1120px', margin: '0 auto 2.5rem auto' }}>
            {/* Botón Izquierda */}
            <button
                type="button"
                onClick={() => scroll('left')}
                aria-label="Anterior"
                style={{
                    position: 'absolute',
                    left: '-12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    zIndex: 10,
                    background: 'rgba(13, 24, 41, 0.9)',
                    color: 'var(--rooster-yellow)',
                    border: '1px solid rgba(255, 213, 0, 0.45)',
                    borderRadius: '50%',
                    width: '40px',
                    height: '40px',
                    fontSize: '1.5rem',
                    lineHeight: 1,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.4)'
                }}
            >
                ‹
            </button>

            {/* Contenedor deslizable */}
            <div
                ref={scrollRef}
                style={{
                    display: 'flex',
                    gap: '1.25rem',
                    overflowX: 'auto',
                    scrollSnapType: 'x mandatory',
                    padding: '0.5rem 0.75rem 1rem 0.75rem',
                    scrollbarWidth: 'thin',
                    scrollbarColor: 'var(--rooster-yellow) rgba(255,255,255,0.08)',
                    WebkitOverflowScrolling: 'touch'
                }}
            >
                {workshops.map((w) => (
                    <Link
                        key={w.id || w.titulo}
                        href="/talleres"
                        style={{
                            flex: '0 0 265px',
                            scrollSnapAlign: 'start',
                            background: 'linear-gradient(145deg, rgba(22, 38, 62, 0.95), rgba(13, 24, 41, 0.98))',
                            border: '1px solid rgba(255, 213, 0, 0.22)',
                            borderRadius: '16px',
                            overflow: 'hidden',
                            textDecoration: 'none',
                            display: 'flex',
                            flexDirection: 'column',
                            transition: 'transform 0.2s ease, border-color 0.2s ease',
                            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.3)'
                        }}
                    >
                        <div style={{ position: 'relative', width: '100%', height: '190px', backgroundColor: '#0b1626' }}>
                            <img
                                src={w.imagen}
                                alt={w.titulo}
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                    display: 'block'
                                }}
                            />
                        </div>
                        <div style={{ padding: '1.1rem', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between', gap: '0.6rem' }}>
                            <div>
                                <h3 style={{ color: 'var(--rooster-yellow)', fontSize: '1.05rem', margin: '0 0 0.4rem 0', lineHeight: 1.3 }}>
                                    {w.titulo}
                                </h3>
                                {w.descripcion && (
                                    <p style={{
                                        color: '#d1d5db',
                                        fontSize: '0.84rem',
                                        lineHeight: 1.45,
                                        margin: 0,
                                        display: '-webkit-box',
                                        WebkitLineClamp: 2,
                                        WebkitBoxOrient: 'vertical',
                                        overflow: 'hidden'
                                    }}>
                                        {w.descripcion}
                                    </p>
                                )}
                            </div>
                            <span style={{ color: 'var(--rooster-yellow)', fontSize: '0.82rem', fontWeight: 'bold' }}>
                                Ver taller →
                            </span>
                        </div>
                    </Link>
                ))}
            </div>

            {/* Botón Derecha */}
            <button
                type="button"
                onClick={() => scroll('right')}
                aria-label="Siguiente"
                style={{
                    position: 'absolute',
                    right: '-12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    zIndex: 10,
                    background: 'rgba(13, 24, 41, 0.9)',
                    color: 'var(--rooster-yellow)',
                    border: '1px solid rgba(255, 213, 0, 0.45)',
                    borderRadius: '50%',
                    width: '40px',
                    height: '40px',
                    fontSize: '1.5rem',
                    lineHeight: 1,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.4)'
                }}
            >
                ›
            </button>
        </div>
    );
}
