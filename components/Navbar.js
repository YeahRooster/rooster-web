'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@/context/AuthContext';
import styles from './Navbar.module.css';
import UserAvatar from '@/components/UserAvatar';

function getNotificationLink(n) {
    if (!n) return null;
    const tipo = (n.tipo || '').toUpperCase().trim();
    if (tipo === 'RECURSO') {
        return n.post_id ? `/recursos?recurso=${n.post_id}` : '/recursos';
    }
    if (tipo === 'LIKE' || tipo === 'COMENTARIO' || tipo === 'LIKE_COMENTARIO') {
        return n.post_id ? `/galeria?post=${n.post_id}` : '/galeria';
    }
    if (tipo === 'DESAFIO') {
        return '/desafios';
    }
    if (tipo === 'COMUNIDAD') {
        return '/comunidad';
    }
    if (tipo === 'GALLERY_PROMO') {
        return '/galeria';
    }
    return null;
}

export default function Navbar() {
    const { user, logout } = useAuth();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [pendingStudentsCount, setPendingStudentsCount] = useState(0);
    const [showNotifications, setShowNotifications] = useState(false);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
    const closeMenu = () => setIsMenuOpen(false);

    useEffect(() => {
        if (user) {
            loadNotifications();
            const interval = setInterval(loadNotifications, 30000); // Poll cada 30s
            return () => clearInterval(interval);
        }
    }, [user]);

    const loadNotifications = async () => {
        try {
            const res = await fetch(`/api/social/notifications?dni=${user.dni}`);
            const result = await res.json();
            if (result.status === 'success') {
                setNotifications(result.data);
                setUnreadCount(result.data.filter(n => !n.leida).length);
            }

            // Si es admin, cargar también solicitudes pendientes de alumnos
            if (user.role === 'admin') {
                const resP = await fetch('/api/v2/admin/students/pending-count');
                const resultP = await resP.json();
                if (resultP.status === 'success') {
                    setPendingStudentsCount(resultP.count);
                }
            }
        } catch { /* ignorar error de red en polling */ }
    };

    const toggleNotifications = async () => {
        if (!showNotifications && unreadCount > 0) {
            markAsRead();
        }
        setShowNotifications(!showNotifications);
    };

    const markAsRead = async () => {
        try {
            await fetch('/api/social/notifications', {
                method: 'PUT',
                body: JSON.stringify({ dni: user.dni })
            });
            setUnreadCount(0);
        } catch (e) { console.error(e); }
    };

    return (
        <nav className={styles.navbar}>
            <div className={styles.logoContainer}>
                <Link href="/" className={styles.logoLink} onClick={closeMenu}>
                    <Image
                        src="/images/logo.png"
                        alt="Rooster Espacio de Arte"
                        width={140}
                        height={60}
                        className={styles.logo}
                        priority
                    />
                </Link>
            </div>

            <button className={styles.mobileMenuBtn} onClick={toggleMenu} aria-label="Menu">
                {isMenuOpen ? '✕' : '☰'}
            </button>

            <ul className={`${styles.navLinks} ${isMenuOpen ? styles.navActive : ''}`}>
                <li><Link href="/" className={styles.navLink} onClick={closeMenu}>Inicio</Link></li>
                <li><Link href="/talleres" className={styles.navLink} onClick={closeMenu}>Talleres</Link></li>
                <li><Link href="/galeria" className={styles.navLink} onClick={closeMenu}>Galería</Link></li>
                <li><Link href="/comunidad" className={styles.navLink} onClick={closeMenu}>Comunidad</Link></li>
                <li><Link href="/desafios" className={styles.navLink} onClick={closeMenu}>Desafíos</Link></li>
                <li><Link href="/herramientas" className={styles.navLink} onClick={closeMenu}>Herramientas</Link></li>
                <li><Link href="/roosterdraw" className={styles.navLink} onClick={closeMenu} style={{ color: 'var(--rooster-yellow)', fontWeight: '600' }}>RoosterDraw</Link></li>
                <li><Link href="/recursos" className={styles.navLink} onClick={closeMenu}>Recursos</Link></li>
                <li><Link href="/contacto" className={styles.navLink} onClick={closeMenu}>Contacto</Link></li>
                {user?.role === 'admin' && (
                    <li style={{ position: 'relative' }}>
                        <Link href="/admin" className={styles.navLink} onClick={closeMenu} style={{ color: 'var(--rooster-yellow)', fontWeight: 'bold' }}>
                            Dashboard
                            {pendingStudentsCount > 0 && <span className={styles.badgeAdmin}>{pendingStudentsCount}</span>}
                        </Link>
                    </li>
                )}

                {user ? (
                    <div className={styles.userProfile}>
                        {/* Notificaciones */}
                        <div className={styles.notificationWrapper}>
                            <button className={styles.bellBtn} onClick={toggleNotifications}>
                                🔔
                                {unreadCount > 0 && <span className={styles.badge}>{unreadCount}</span>}
                            </button>

                            {showNotifications && (
                                <div className={styles.notificationDropdown}>
                                    <h3>Notificaciones</h3>
                                    <div className={styles.notificationList}>
                                        {notifications.length === 0 ? (
                                            <p className={styles.emptyNotif}>No tienes notificaciones aún.</p>
                                        ) : (
                                            notifications.map((n) => {
                                                const dest = getNotificationLink(n);
                                                const tipo = (n.tipo || '').toUpperCase().trim();
                                                return (
                                                    <Link
                                                        key={n.id}
                                                        href={dest || '#'}
                                                        onClick={() => {
                                                            setShowNotifications(false);
                                                            closeMenu();
                                                        }}
                                                        className={`${styles.notificationItem} ${!n.leida ? styles.unreadLine : ''}`}
                                                    >
                                                        {tipo === 'GALLERY_PROMO' && (
                                                            <p>🎨 {n.mensaje || '¡No te olvides de compartir tu obra en la galería!'}</p>
                                                        )}
                                                        {tipo === 'BROADCAST' && (
                                                            <p>📢 {n.mensaje}</p>
                                                        )}
                                                        {tipo === 'RECURSO' && (
                                                            <p>📚 {n.mensaje}</p>
                                                        )}
                                                        {tipo === 'DESAFIO' && (
                                                            <p>🏆 {n.mensaje}</p>
                                                        )}
                                                        {tipo === 'COMUNIDAD' && (
                                                            <p>💬 {n.mensaje}</p>
                                                        )}
                                                        {tipo === 'COMENTARIO' && (
                                                            <p>💬 <strong>{n.actor_nombre}</strong> ha comentado tu dibujo.</p>
                                                        )}
                                                        {tipo === 'LIKE_COMENTARIO' && (
                                                            <p>❤️ <strong>{n.actor_nombre}</strong> le dio me gusta a tu comentario.</p>
                                                        )}
                                                        {tipo === 'LIKE' && (
                                                            <p>❤️ <strong>{n.actor_nombre}</strong> le dio me gusta a tu obra.</p>
                                                        )}
                                                        {!['GALLERY_PROMO', 'BROADCAST', 'RECURSO', 'DESAFIO', 'COMUNIDAD', 'COMENTARIO', 'LIKE_COMENTARIO', 'LIKE'].includes(tipo) && (
                                                            <p>🔔 {n.actor_nombre && <strong>{n.actor_nombre} </strong>}{n.mensaje || 'tiene una nueva notificación.'}</p>
                                                        )}

                                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '6px' }}>
                                                            <span>{n.fecha ? new Date(n.fecha).toLocaleDateString() : ''}</span>
                                                            {dest && (
                                                                <span style={{ color: 'var(--rooster-yellow)', fontSize: '0.72rem', fontWeight: 'bold' }}>
                                                                    {tipo === 'RECURSO' ? 'Ver material →' : (tipo === 'DESAFIO' ? 'Ver desafío →' : (tipo === 'COMUNIDAD' ? 'Ir a comunidad →' : 'Ver obra →'))}
                                                                </span>
                                                            )}
                                                        </div>
                                                    </Link>
                                                );
                                            })
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className={styles.userInfo} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <Link href="/mi-cuenta/perfil" onClick={closeMenu}>
                                <UserAvatar avatarId={user.avatar_id} avatarUrl={user.avatar_url} size={40} />
                            </Link>
                            <div style={{ display: 'flex', flexDirection: 'column' }}>
                                <Link href="/mi-cuenta" className={styles.userName} onClick={closeMenu}>{user.nombre}</Link>
                                <span className={styles.userEmail}>{user.email}</span>
                            </div>
                        </div>
                        <button onClick={() => { logout(); closeMenu(); }} className={styles.logoutBtn} title="Cerrar Sesión">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
                        </button>
                    </div>
                ) : (
                    <li><Link href="/login" className={styles.loginBtn} onClick={closeMenu}>Ingreso Alumnos</Link></li>
                )}
            </ul>
        </nav>
    );
}
