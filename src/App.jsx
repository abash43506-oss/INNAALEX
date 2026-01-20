import React, { useState } from 'react';
import heroPhoto from './assets/hero-photo.jpg';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="container">
      {/* HEADER / STATUS BAR */}
      <div className="grid-row flex-between" style={{ borderBottom: '1px solid var(--color-grid-line)', paddingTop: '1rem', paddingBottom: '1rem' }}>
        <span className="text-tech">[ 26.07.2026 ]</span>
        <span className="text-tech">[ OZERSK ]</span>
      </div>

      {/* HERO SECTION */}
      <main>
        {/* ROW 1: INNA */}
        <div style={{ padding: '0 var(--spacing-sm)' }}>
          <h1 className="text-display" style={{ marginLeft: '-0.05em' }}>INNA</h1>
        </div>

        {/* IMAGE BREAK + AMPERSAND */}
        <div className="grid-row" style={{ flexDirection: 'row', gap: 'var(--spacing-md)', alignItems: 'flex-start', borderTop: '1px solid var(--color-grid-line)' }}>
          <div style={{ flex: 1, minWidth: '0' }}>
            <span className="text-tech" style={{ display: 'block', marginBottom: 'var(--spacing-sm)' }}>
              [ THE WEDDING CELEBRATION ]
            </span>
            <p className="text-tech" style={{ maxWidth: '200px', lineHeight: '1.6' }}>
              День, который мы хотим разделить с вами.
            </p>
          </div>

          {/* Asymmetric Image Wrapper */}
          <div style={{ width: '40%', maxWidth: '300px', alignSelf: 'center', margin: 'var(--spacing-md) 0' }}>
            <img
              src={heroPhoto}
              alt="Inna & Alexey"
              style={{ width: '100%', display: 'block', filter: 'grayscale(100%) contrast(1.1)' }}
            />
          </div>
        </div>

        {/* ROW 2: ALEXEY */}
        <div style={{ padding: '0 var(--spacing-sm)', textAlign: 'right', borderTop: '1px solid var(--color-grid-line)' }}>
          <h1 className="text-display" style={{ marginRight: '-0.05em' }}>ALEXEY</h1>
        </div>
      </main>

      {/* DETAILS GRID */}
      <section style={{ borderTop: '4px solid black' }}> {/* Heavy divider */}

        {/* TIMELINE */}
        <div className="grid-row">
          <div className="flex-between">
            <span className="text-tech" style={{ fontWeight: 'bold' }}>[ TIMELINE ]</span>
            <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div className="text-tech">15:00 — Сбор гостей</div>
              <div className="text-tech">16:00 — Церемония</div>
              <div className="text-tech">17:00 — Ужин</div>
            </div>
          </div>
        </div>

        {/* LOCATION */}
        <div className="grid-row">
          <div className="flex-between">
            <span className="text-tech" style={{ fontWeight: 'bold' }}>[ LOCATION ]</span>
            <div style={{ textAlign: 'right' }}>
              <div className="text-tech" style={{ fontSize: '1.2rem', marginBottom: '4px' }}>Лесное поместье</div>
              <div className="text-tech" style={{ color: '#666' }}>Челябинская область, г. Кыштым</div>
              <div style={{ marginTop: '12px' }}>
                <a href="https://yandex.ru/maps/?pt=60.637212,55.616732&z=17&l=map" target="_blank" rel="noreferrer" className="text-tech">
                  [ VIEW MAP (55.616732, 60.637212) ↗ ]
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* DRESS CODE */}
        <div className="grid-row">
          <div className="flex-between">
            <span className="text-tech" style={{ fontWeight: 'bold' }}>[ DRESS CODE ]</span>
            <div style={{ textAlign: 'right', maxWidth: '300px' }}>
              <div className="text-tech">BLACK TIE OPTIONAL</div>
              <div className="text-tech" style={{ color: '#666', marginTop: '4px' }}>Пастельные тона</div>
            </div>
          </div>
        </div>

        {/* RSVP BUTTON - FULL WIDTH */}
        <div style={{ borderTop: '1px solid var(--color-grid-line)' }}>
          <button
            onClick={() => setIsModalOpen(true)}
            style={{
              width: '100%',
              padding: 'var(--spacing-xl) 0',
              background: 'transparent',
              border: 'none',
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 5vw, 4rem)',
              cursor: 'pointer',
              textTransform: 'uppercase',
              textAlign: 'center',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => { e.currentTarget.style.background = '#000'; e.currentTarget.style.color = '#fff'; }}
            onMouseOut={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#000'; }}
          >
            [ CONFIRM ]
          </button>
        </div>

      </section>

      {/* FOOTER */}
      <footer className="grid-row" style={{ textAlign: 'center', padding: '40px 0' }}>
        <span className="text-tech" style={{ opacity: 0.5 }}>© 2026 INNA & ALEXEY</span>
      </footer>

      {/* RSVP MODAL */}
      {isModalOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(237, 237, 237, 0.95)',
          zIndex: 1000,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          <button
            onClick={() => setIsModalOpen(false)}
            style={{
              position: 'absolute',
              top: '20px',
              right: '20px',
              background: 'none',
              border: 'none',
              fontFamily: 'var(--font-tech)',
              fontSize: '1.5rem',
              cursor: 'pointer'
            }}
          >
            [ CLOSE ]
          </button>

          <div style={{ width: '90%', maxWidth: '500px', border: '1px solid black', backgroundColor: '#fff', padding: '40px' }}>
            <h2 className="text-display" style={{ fontSize: '2rem', marginBottom: '20px', textAlign: 'center' }}>
              CONFIRM ATTENDANCE
            </h2>

            {/* Formspree configured with user ID: maqqdlja */}
            <form action="https://formspree.io/f/maqqdlja" method="POST" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <label className="text-tech" style={{ display: 'block', marginBottom: '8px' }}>[ NAME ]</label>
                <input
                  type="text"
                  name="name"
                  required
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '1px solid black',
                    fontFamily: 'var(--font-tech)',
                    background: '#EDEDED'
                  }}
                />
              </div>

              <div>
                <label className="text-tech" style={{ display: 'block', marginBottom: '8px' }}>[ SURNAME ]</label>
                <input
                  type="text"
                  name="surname"
                  required
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '1px solid black',
                    fontFamily: 'var(--font-tech)',
                    background: '#EDEDED'
                  }}
                />
              </div>

              <div style={{ marginTop: '20px' }}>
                <button
                  type="submit"
                  style={{
                    width: '100%',
                    padding: '16px',
                    backgroundColor: 'black',
                    color: 'white',
                    border: 'none',
                    fontFamily: 'var(--font-tech)',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    fontWeight: 'bold'
                  }}
                >
                  [ SEND CONFIRMATION ]
                </button>
              </div>

              <p className="text-tech" style={{ fontSize: '0.7rem', marginTop: '10px', textAlign: 'center', color: '#666' }}>
                This form will be sent to the configured email
              </p>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
