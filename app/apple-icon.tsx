import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#285B3A',
          borderRadius: '36px',
          color: '#F8F6EF',
          fontFamily: 'Georgia, serif',
        }}
      >
        <div
          style={{
            fontSize: '74px',
            fontWeight: 700,
            letterSpacing: '-0.04em',
            lineHeight: 1,
          }}
        >
          FO
        </div>
        <div
          style={{
            marginTop: '8px',
            fontSize: '15px',
            fontFamily: 'sans-serif',
            letterSpacing: '0.14em',
            color: '#DCECF0',
          }}
        >
          ORIGLENA
        </div>
      </div>
    ),
    { ...size }
  );
}
