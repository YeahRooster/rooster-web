import Link from 'next/link';
import Image from 'next/image';
import styles from './page.module.css';
import GalleryMarquee from '@/components/GalleryMarquee';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.blob}></div>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>Despierta tu Creatividad</h1>
          <p className={styles.subtitle}>
            Aprende a dibujar desde cero, perfecciona tu técnica o explorá cerámica, manga, animación y más. La escuela de arte con su propia app de dibujo y herramientas interactivas.
          </p>
          <div className={styles.ctaButtons}>
            <Link href="/talleres" className="btn btn-primary">
              Ver Talleres
            </Link>
            <Link href="/contacto" className="btn btn-outline">
              Contactanos
            </Link>
          </div>
        </div>
      </section>

      {/* About / Intro Section */}
      <section className={`${styles.section} ${styles.about}`}>
        <h2 className={styles.sectionTitle} style={{ color: 'var(--rooster-yellow)' }}>SOBRE LA ESCUELA</h2>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center', color: 'var(--white)' }}>
          <p style={{ fontStyle: 'italic', fontSize: '1.2rem', marginBottom: '2rem' }}>
            "Todos tus sueños pueden hacerse realidad si tienes el coraje de perseguirlos."
            <br />
            <span style={{ fontSize: '1rem', fontWeight: 'bold' }}>- Walt Disney</span>
          </p>

          <p style={{ marginBottom: '1.5rem', lineHeight: '1.6' }}>
            Rooster abrió sus puertas en 2016 y desde sus inicios hasta el día de hoy perseguimos el mismo objetivo:
            poder brindar una base solida a quienes quieran iniciarse o perfeccionarse en el arte del dibujo.
          </p>

          <p style={{ marginBottom: '1.5rem', lineHeight: '1.6' }}>
            A través de nociones estéticas, el uso correcto de una variedad de elementos profesionales y
            ejercicios constantes con diferentes técnicas, nuestros alumnos logran dominar el medio para volcar su creatividad sin barreras.
          </p>

          <p style={{ marginBottom: '1.5rem', lineHeight: '1.6' }}>
            De más esta decir la importancia que tiene hoy en día la comunicación y la imagen.
            Desde la escuela buscamos formar futuros profesionales, brindándole las herramientas para poder abrirse camino dentro de este campo.
          </p>

          <p style={{ marginBottom: '1.5rem', lineHeight: '1.6' }}>
            En nuestros inicios comenzamos con clases de dibujo, pero con el tiempo hemos ido creciendo y sumando diferentes talleres de arte,
            como de cerámica, porcelana fría, talleres de guion de comics, etc.
          </p>
        </div>
      </section>

      {/* Tecnología + Arte: RoosterDraw & Herramientas */}
      <section className={styles.section} style={{ backgroundColor: '#0b1626', borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="container">
          <h2 className={styles.sectionTitle} style={{ color: 'var(--rooster-yellow)', textAlign: 'center' }}>
            TECNOLOGÍA + ARTE
          </h2>
          <p style={{ textAlign: 'center', color: '#cbd5e1', maxWidth: '680px', margin: '0 auto 2.5rem auto', fontSize: '1.05rem', lineHeight: '1.6' }}>
            Somos una de las pocas escuelas de arte que desarrolla sus propias herramientas digitales para acompañar tu aprendizaje dentro y fuera del aula.
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: '1.5rem',
            maxWidth: '1000px',
            margin: '0 auto'
          }}>
            {/* Card 1: RoosterDraw */}
            <div style={{
              background: 'linear-gradient(145deg, rgba(22, 38, 62, 0.9), rgba(13, 24, 41, 0.95))',
              border: '1px solid rgba(255, 213, 0, 0.3)',
              borderRadius: '16px',
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1.2rem'
            }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '1rem' }}>
                  <Image
                    src="/images/roosterdraw-logo.png"
                    alt="RoosterDraw"
                    width={54}
                    height={54}
                    style={{ borderRadius: '12px', objectFit: 'cover', border: '1px solid rgba(255, 213, 0, 0.4)' }}
                  />
                  <div>
                    <span style={{ fontSize: '0.72rem', color: 'var(--rooster-yellow)', fontWeight: 'bold', letterSpacing: '0.5px' }}>APP PROPIA</span>
                    <h3 style={{ color: 'white', margin: 0, fontSize: '1.35rem' }}>RoosterDraw</h3>
                  </div>
                </div>
                <p style={{ color: '#d1d5db', lineHeight: '1.6', fontSize: '0.96rem', margin: 0 }}>
                  Nuestra propia aplicación de dibujo digital. Desarrollada especialmente para nuestros alumnos y artistas, te permite practicar, bocetar y crear sin límites desde tu computadora.
                </p>
              </div>
              <div>
                <Link href="/roosterdraw" className="btn btn-primary" style={{ display: 'inline-block', textDecoration: 'none' }}>
                  Conocer RoosterDraw →
                </Link>
              </div>
            </div>

            {/* Card 2: Herramientas Web */}
            <div style={{
              background: 'linear-gradient(145deg, rgba(22, 38, 62, 0.9), rgba(13, 24, 41, 0.95))',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              borderRadius: '16px',
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1.2rem'
            }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '1rem' }}>
                  <div style={{
                    width: '54px',
                    height: '54px',
                    borderRadius: '12px',
                    background: 'rgba(255, 213, 0, 0.12)',
                    border: '1px solid rgba(255, 213, 0, 0.35)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.6rem'
                  }}>
                    🛠️
                  </div>
                  <div>
                    <span style={{ fontSize: '0.72rem', color: 'var(--rooster-yellow)', fontWeight: 'bold', letterSpacing: '0.5px' }}>EN ESTA WEB</span>
                    <h3 style={{ color: 'white', margin: 0, fontSize: '1.35rem' }}>Herramientas de Dibujo</h3>
                  </div>
                </div>
                <p style={{ color: '#d1d5db', lineHeight: '1.6', fontSize: '0.96rem', margin: 0 }}>
                  Nuestra web incluye herramientas interactivas exclusivas para practicar en casa: modelo de cabeza 3D con luz direccional, referencias anatómicas desde múltiples ángulos, extractor de paletas y más.
                </p>
              </div>
              <div>
                <Link href="/herramientas" className="btn btn-outline" style={{ display: 'inline-block', textDecoration: 'none' }}>
                  Probar Herramientas →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nuestros Talleres (Protagonismo a todas las disciplinas) */}
      <section className={styles.section} style={{ backgroundColor: 'var(--rooster-blue)' }}>
        <div className="container">
          <h2 className={styles.sectionTitle} style={{ color: 'var(--rooster-yellow)', textAlign: 'center' }}>
            NUESTROS TALLERES
          </h2>
          <p style={{ textAlign: 'center', color: '#e5e7eb', maxWidth: '660px', margin: '0 auto 2.5rem auto', fontSize: '1.05rem', lineHeight: '1.6' }}>
            El dibujo es nuestro corazón, pero en Rooster podés explorar distintas disciplinas artísticas y creativas para potenciar tu perfil.
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
            gap: '1.25rem',
            maxWidth: '1080px',
            margin: '0 auto 2.5rem auto'
          }}>
            <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,213,0,0.2)', borderRadius: '14px', padding: '1.5rem' }}>
              <div style={{ fontSize: '1.8rem', marginBottom: '0.6rem' }}>✏️</div>
              <h3 style={{ color: 'var(--rooster-yellow)', fontSize: '1.1rem', marginBottom: '0.5rem' }}>Dibujo, Manga y Cómic</h3>
              <p style={{ color: '#d1d5db', fontSize: '0.9rem', lineHeight: '1.5', margin: 0 }}>
                La base de todo. Anatomía, perspectiva, entintado, narrativa gráfica y creación de personajes.
              </p>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '14px', padding: '1.5rem' }}>
              <div style={{ fontSize: '1.8rem', marginBottom: '0.6rem' }}>🎬</div>
              <h3 style={{ color: 'var(--rooster-yellow)', fontSize: '1.1rem', marginBottom: '0.5rem' }}>Animación 2D y Guion</h3>
              <p style={{ color: '#d1d5db', fontSize: '0.9rem', lineHeight: '1.5', margin: 0 }}>
                Dale vida a tus historias. Desde la escritura de guiones de historieta hasta el movimiento cuadro a cuadro.
              </p>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '14px', padding: '1.5rem' }}>
              <div style={{ fontSize: '1.8rem', marginBottom: '0.6rem' }}>🏺</div>
              <h3 style={{ color: 'var(--rooster-yellow)', fontSize: '1.1rem', marginBottom: '0.5rem' }}>Cerámica</h3>
              <p style={{ color: '#d1d5db', fontSize: '0.9rem', lineHeight: '1.5', margin: 0 }}>
                Modelado, escultura y trabajo manual para llevar tu creatividad del papel al volumen real.
              </p>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '14px', padding: '1.5rem' }}>
              <div style={{ fontSize: '1.8rem', marginBottom: '0.6rem' }}>🌍</div>
              <h3 style={{ color: 'var(--rooster-yellow)', fontSize: '1.1rem', marginBottom: '0.5rem' }}>Idiomas (Inglés e Italiano)</h3>
              <p style={{ color: '#d1d5db', fontSize: '0.9rem', lineHeight: '1.5', margin: 0 }}>
                Talleres iniciales y prácticos pensados para complementar tu formación artística y profesional.
              </p>
            </div>
          </div>

          <div style={{ textAlign: 'center' }}>
            <Link href="/talleres" className="btn btn-primary" style={{ textDecoration: 'none' }}>
              Ver Todos los Talleres y Horarios →
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery Marquee */}
      <GalleryMarquee />

      {/* Benefits Section */}
      <section className={styles.benefits}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className={styles.sectionTitle} style={{ color: 'var(--rooster-yellow)' }}>BENEFICIOS PARA ALUMNOS</h2>
          <p className={styles.benefitsSubtitle}>
            Al ser parte de Rooster, nuestros alumnos tienen descuentos exclusivos en las mejores librerías de la ciudad. ✨🎨
          </p>
          <div className={styles.logoGrid}>
            <div className={styles.logoItem}>
              <Image src="/images/logos/logo-sarmiento.png" alt="Librería Sarmiento" width={220} height={100} style={{ objectFit: 'contain' }} />
            </div>
            <div className={styles.logoItem}>
              <Image src="/images/logos/logo-lirolay.png" alt="Lirolay Librería" width={180} height={100} style={{ objectFit: 'contain' }} />
            </div>
            <a href="https://www.librerialetrae.com.ar/" target="_blank" rel="noopener noreferrer" className={styles.logoItem}>
              <Image src="/images/logos/logo-letrae-new.jpg" alt="Librería Técnica Letra E" width={200} height={80} style={{ objectFit: 'contain' }} />
            </a>
            <a href="https://libreriarexy.vercel.app/" target="_blank" rel="noopener noreferrer" className={`${styles.logoItem} ${styles.rexyLink}`}>
              <Image
                src="/images/logos/logo-rexy.jpg"
                alt="Librería Rexy"
                width={180}
                height={90}
                className={styles.rexyImg}
                style={{ objectFit: 'contain' }}
              />
            </a>
          </div>
        </div>
      </section>

      {/* Image Showcase */}
      <section className={styles.section} style={{ backgroundColor: 'var(--rooster-blue)', color: 'white' }}>
        <div className="container text-center">
          <h2 className={styles.sectionTitle} style={{ color: 'white' }}>Nuestro Espacio</h2>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap', marginTop: '2rem' }}>
            <div style={{ maxWidth: '400px', margin: '0 auto' }}>
              <Image
                src="/images/exposition-poster.png"
                alt="Exposición Anual"
                width={400}
                height={600}
                style={{ borderRadius: '8px', objectFit: 'cover', width: '100%', height: 'auto' }}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
