import { ImageResponse } from 'next/og';

export const alt =
  'Farm Origlena — Soil-Moisture-Informed Irrigation Scheduling for Water Conservation in Mung Bean (Vigna radiata)';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#F8F6EF',
          padding: '56px 64px',
          border: '14px solid #285B3A',
          fontFamily: 'Georgia, serif',
        }}
      >
        {/* Top editorial metadata strip */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '2px solid rgba(32, 42, 35, 0.14)',
            paddingBottom: '22px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '10px',
                backgroundColor: '#285B3A',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#F8F6EF',
                fontSize: '26px',
                fontWeight: 700,
              }}
            >
              FO
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <span
                style={{
                  fontSize: '28px',
                  fontWeight: 700,
                  color: '#285B3A',
                  letterSpacing: '-0.02em',
                }}
              >
                Farm Origlena
              </span>
              <span
                style={{
                  fontSize: '15px',
                  color: '#5B685E',
                  fontFamily: 'sans-serif',
                }}
              >
                Student-Led Agricultural &amp; Water Conservation Research
              </span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: '#E5F1E7',
              color: '#285B3A',
              padding: '10px 18px',
              borderRadius: '8px',
              fontSize: '16px',
              fontFamily: 'sans-serif',
              fontWeight: 600,
            }}
          >
            NCSC 2026–2027 · India
          </div>
        </div>

        {/* Center headline & scientific subtitle */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            marginTop: '12px',
            marginBottom: '12px',
          }}
        >
          <div
            style={{
              fontSize: '56px',
              lineHeight: 1.12,
              color: '#202A23',
              fontWeight: 700,
              letterSpacing: '-0.02em',
            }}
          >
            Soil-Moisture-Informed Irrigation Scheduling for Water Conservation
          </div>
          <div
            style={{
              fontSize: '24px',
              lineHeight: 1.4,
              color: '#5B685E',
              fontFamily: 'sans-serif',
            }}
          >
            A Low-Cost Controlled Pot Study on Improving Farm Irrigation
            Efficiency in Mung Bean (Vigna radiata)
          </div>
        </div>

        {/* Footer pillars */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '2px solid rgba(32, 42, 35, 0.14)',
            paddingTop: '22px',
            fontFamily: 'sans-serif',
          }}
        >
          <div style={{ display: 'flex', gap: '28px', fontSize: '17px', color: '#202A23' }}>
            <span style={{ color: '#285B3A', fontWeight: 600 }}>
              Crop: Vigna radiata
            </span>
            <span>·</span>
            <span>Smart Farm Water Conservation</span>
            <span>·</span>
            <span>Dakshin Dinajpur, West Bengal</span>
          </div>

          <div
            style={{
              display: 'flex',
              backgroundColor: '#DCECF0',
              color: '#202A23',
              padding: '8px 16px',
              borderRadius: '6px',
              fontSize: '15px',
              fontWeight: 600,
            }}
          >
            Controlled 8-Pot Study
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
