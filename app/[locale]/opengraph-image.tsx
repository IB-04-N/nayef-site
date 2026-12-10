import { ImageResponse } from 'next/og';

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isAr = locale !== 'en';

  const brandName = isAr ? 'نايف' : 'Nayef';
  const headline = isAr
    ? 'تصميم وتطوير مواقع وتطبيقات وبرمجيات مخصصة'
    : 'Freelance Web, App & Software Designer-Developer';
  const subline = isAr
    ? 'الخليج العربي • سوريا • الأردن • لبنان'
    : 'Gulf • Syria • Jordan • Lebanon';

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px',
          backgroundColor: '#0B1020',
          color: '#EEF1FA',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '20px',
          }}
        >
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '16px',
              backgroundColor: '#121933',
              border: '2px solid #818CF8',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '34px',
              fontWeight: 700,
              color: '#FFFFFF',
            }}
          >
            N
          </div>
          <div
            style={{
              fontSize: '36px',
              fontWeight: 700,
              color: '#EEF1FA',
            }}
          >
            {brandName}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
          }}
        >
          <div
            style={{
              fontSize: '54px',
              fontWeight: 700,
              lineHeight: 1.25,
              color: '#EEF1FA',
            }}
          >
            {headline}
          </div>
          <div
            style={{
              fontSize: '26px',
              color: '#2DD4BF',
              fontWeight: 600,
            }}
          >
            {subline}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid #222B4D',
            paddingTop: '24px',
            fontSize: '20px',
            color: '#9AA4C0',
          }}
        >
          <span>Next.js • TypeScript • Tailwind CSS • RTL / LTR</span>
          <span style={{ color: '#818CF8' }}>/ar • /en</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}