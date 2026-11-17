import { ImageResponse } from 'next/og';
import { siteConfig } from '@/config/site';

export const alt = 'NamaBrand - Jasa Pembuatan Website Profesional';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          backgroundColor: '#F4F7FB',
          backgroundImage:
            'linear-gradient(to right, rgba(31, 95, 209, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(31, 95, 209, 0.1) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          padding: '80px',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            backgroundColor: '#1F5FD1',
            color: '#FFFFFF',
            padding: '8px 20px',
            borderRadius: '9999px',
            fontSize: 24,
            fontWeight: 700,
            marginBottom: 32,
          }}
        >
          {siteConfig.name}
        </div>
        <div
          style={{
            fontSize: 56,
            fontWeight: 800,
            color: '#10233F',
            lineHeight: 1.15,
            marginBottom: 24,
            maxWidth: '1000px',
          }}
        >
          Website yang membuat calon pelanggan menghubungi Anda
        </div>
        <div
          style={{
            fontSize: 28,
            color: '#4A5B73',
            maxWidth: '900px',
            lineHeight: 1.4,
          }}
        >
          {siteConfig.description}
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
