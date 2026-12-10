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

  const badgeText = isAr ? 'AR (RTL) • EN (LTR)' : 'EN (LTR) • AR (RTL)';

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
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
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
                width: '68px',
                height: '68px',
                borderRadius: '16px',
                backgroundColor: '#121933',
                border: '2px solid #818CF8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '36px',
                fontWeight: 700,
                color: '#FFFFFF',
              }}
            >
              N
            </div>
            <div
              style={{
                fontSize: '38px',
                fontWeight: 700,
                color: '#EEF1FA',
              }}
            >
              NAYEF
            </div>
          </div>

          <div
            style={{
              padding: '10px 22px',
              borderRadius: '9999px',
              backgroundColor: '#121933',
              border: '1px solid #222B4D',
              color: '#2DD4BF',
              fontSize: '20px',
              fontWeight: 600,
            }}
          >
            {badgeText}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '18px',
          }}
        >
          <div
            style={{
              fontSize: '54px',
              fontWeight: 700,
              lineHeight: 1.2,
              color: '#EEF1FA',
            }}
          >
            Web, App & Software Design-Development
          </div>
          <div
            style={{
              fontSize: '28px',
              color: '#2DD4BF',
              fontWeight: 600,
            }}
          >
            Gulf • Syria • Jordan • Lebanon
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid #222B4D',
            paddingTop: '24px',
            fontSize: '22px',
            color: '#9AA4C0',
          }}
        >
          <span>Next.js • TypeScript • Tailwind CSS • Supabase</span>
          <span style={{ color: '#818CF8' }}>nayef.dev</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}