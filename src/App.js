import { useState } from 'react';

const kaarten = [
  { id: 1, spaans: '¿Cómo estás?',        nederlands: 'Hoe gaat het?' },
  { id: 2, spaans: 'Buenos días',          nederlands: 'Goedemorgen' },
  { id: 3, spaans: 'Me llamo Giel',        nederlands: 'Ik heet Giel' },
  { id: 4, spaans: 'Por favor',            nederlands: 'Alsjeblieft' },
  { id: 5, spaans: 'Muchas gracias',       nederlands: 'Heel erg bedankt' },
  { id: 6, spaans: '¿Dónde está el baño?', nederlands: 'Waar is het toilet?' },
  { id: 7, spaans: 'No entiendo',          nederlands: 'Ik begrijp het niet' },
  { id: 8, spaans: 'Hasta luego',          nederlands: 'Tot ziens' },
];

const fotos = [
  { url: 'https://picsum.photos/seed/barcelona/400/260', label: 'Barcelona' },
  { url: 'https://picsum.photos/seed/madrid/400/260',    label: 'Madrid' },
  { url: 'https://picsum.photos/seed/sevilla/400/260',   label: 'Sevilla' },
];

function Kaart({ kaart, omgedraaid, onKlik }) {
  return (
    <div
      onClick={onKlik}
      style={{
        background: omgedraaid
          ? 'linear-gradient(135deg, #c60b1e, #a00918)'
          : 'white',
        borderRadius: '16px',
        padding: '48px 32px',
        textAlign: 'center',
        boxShadow: '0 8px 32px rgba(198,11,30,0.15)',
        cursor: omgedraaid ? 'default' : 'pointer',
        minHeight: '160px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'background 0.3s',
        border: omgedraaid ? 'none' : '2px solid #ffc400',
      }}
    >
      {!omgedraaid && (
        <>
          <span style={{ fontSize: '32px', marginBottom: '12px' }}>🇪🇸</span>
          <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#1a1a2e', margin: '0 0 8px 0' }}>
            {kaart.spaans}
          </p>
          <p style={{ fontSize: '14px', color: '#aaa', margin: 0 }}>
            Klik om het antwoord te zien
          </p>
        </>
      )}
      {omgedraaid && (
        <>
          <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.6)', margin: '0 0 8px 0' }}>
            {kaart.spaans}
          </p>
          <p style={{ fontSize: '28px', fontWeight: 'bold', color: 'white', margin: 0 }}>
            {kaart.nederlands}
          </p>
        </>
      )}
    </div>
  );
}

function Eindscherm({ score, totaal, opnieuw }) {
  const percentage = Math.round((score / totaal) * 100);
  return (
    <div style={{
      background: 'white',
      borderRadius: '16px',
      padding: '48px 32px',
      textAlign: 'center',
      boxShadow: '0 8px 32px rgba(198,11,30,0.15)',
      border: '2px solid #ffc400',
    }}>
      <p style={{ fontSize: '56px', margin: '0 0 16px 0' }}>
        {percentage >= 80 ? '🎉' : percentage >= 50 ? '👍' : '💪'}
      </p>
      <h2 style={{ margin: '0 0 8px 0', color: '#c60b1e' }}>¡Muy bien!</h2>
      <p style={{ color: '#888', marginBottom: '24px' }}>
        Je had <strong>{score} van de {totaal}</strong> goed ({percentage}%)
      </p>
      <button
        onClick={opnieuw}
        style={{
          padding: '14px 32px',
          background: '#c60b1e',
          color: 'white',
          border: 'none',
          borderRadius: '12px',
          fontSize: '16px',
          cursor: 'pointer',
        }}
      >
        Opnieuw oefenen
      </button>
    </div>
  );
}

function App() {
  const [huidigIndex, setHuidigIndex] = useState(0);
  const [omgedraaid, setOmgedraaid]   = useState(false);
  const [score, setScore]             = useState(0);
  const [klaar, setKlaar]             = useState(false);

  const huidigeKaart = kaarten[huidigIndex];
  const isLaatste    = huidigIndex === kaarten.length - 1;

  function handleKlik() {
    if (!omgedraaid) setOmgedraaid(true);
  }

  function handleAntwoord(geweten) {
    const nieuweScore = geweten ? score + 1 : score;
    if (isLaatste) {
      setScore(nieuweScore);
      setKlaar(true);
    } else {
      setScore(nieuweScore);
      setOmgedraaid(false);
      setHuidigIndex(huidigIndex + 1);
    }
  }

  function opnieuw() {
    setHuidigIndex(0);
    setOmgedraaid(false);
    setScore(0);
    setKlaar(false);
  }

  return (
    <div style={{ minHeight: '100vh', background: '#fff8f8', fontFamily: 'sans-serif' }}>

      {/* spaanse vlag balk bovenaan */}
      <div style={{ height: '10px', background: '#c60b1e' }} />
      <div style={{ height: '18px', background: '#ffc400' }} />
      <div style={{ height: '10px', background: '#c60b1e' }} />

      {/* hero sectie met foto */}
      <div style={{
        position: 'relative',
        height: '220px',
        overflow: 'hidden',
      }}>
        <img
          src="https://picsum.photos/seed/spain-sunny/1200/400"
          alt="Spanje"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        {/* donkere overlay zodat tekst leesbaar is */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, rgba(198,11,30,0.55), rgba(0,0,0,0.5))',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <h1 style={{ color: 'white', fontSize: '32px', margin: '0 0 4px 0', textShadow: '0 2px 8px rgba(0,0,0,0.4)' }}>
            🇪🇸 Spaanse Flitskaarten
          </h1>
          <p style={{ color: '#ffc400', margin: 0, fontSize: '15px', fontWeight: 'bold', letterSpacing: '1px' }}>
            APRENDE ESPAÑOL
          </p>
        </div>
      </div>

      {/* kaarten sectie */}
      <div style={{ maxWidth: '480px', margin: '0 auto', padding: '32px 16px' }}>

        {!klaar && (
          <p style={{ textAlign: 'center', color: '#888', marginBottom: '24px' }}>
            Kaart {huidigIndex + 1} van {kaarten.length} — score: {score}
          </p>
        )}

        {klaar ? (
          <Eindscherm score={score} totaal={kaarten.length} opnieuw={opnieuw} />
        ) : (
          <>
            <Kaart kaart={huidigeKaart} omgedraaid={omgedraaid} onKlik={handleKlik} />

            {omgedraaid && (
              <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
                <button
                  onClick={() => handleAntwoord(false)}
                  style={{
                    flex: 1, padding: '14px',
                    background: '#fee2e2', color: '#dc2626',
                    border: 'none', borderRadius: '12px',
                    fontSize: '16px', cursor: 'pointer',
                  }}
                >
                  Wist ik niet
                </button>
                <button
                  onClick={() => handleAntwoord(true)}
                  style={{
                    flex: 1, padding: '14px',
                    background: '#dcfce7', color: '#16a34a',
                    border: 'none', borderRadius: '12px',
                    fontSize: '16px', cursor: 'pointer',
                  }}
                >
                  Wist ik het ✓
                </button>
              </div>
            )}
          </>
        )}

        {/* drie spaanse foto's onderaan */}
        <div style={{ display: 'flex', gap: '12px', marginTop: '40px' }}>
          {fotos.map((foto) => (
            <div key={foto.label} style={{ flex: 1, borderRadius: '12px', overflow: 'hidden', position: 'relative' }}>
              <img
                src={foto.url}
                alt={foto.label}
                style={{ width: '100%', height: '100px', objectFit: 'cover', display: 'block' }}
              />
              <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0,
                background: 'rgba(198,11,30,0.7)',
                color: 'white',
                fontSize: '12px',
                fontWeight: 'bold',
                textAlign: 'center',
                padding: '4px',
              }}>
                {foto.label}
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* spaanse vlag balk onderaan */}
      <div style={{ height: '10px', background: '#c60b1e' }} />
      <div style={{ height: '18px', background: '#ffc400' }} />
      <div style={{ height: '10px', background: '#c60b1e' }} />

    </div>
  );
}

export default App;
