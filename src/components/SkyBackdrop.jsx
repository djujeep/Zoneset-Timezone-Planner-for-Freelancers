// A sky drawn with CSS only: no image files. One animated scene per time of day.
const GRADIENTS = {
  morning: 'linear-gradient(180deg, #7fb9e6 0%, #f4c9a4 70%, #ffd9b8 100%)',
  day: 'linear-gradient(180deg, #3f9fe6 0%, #8cc9f2 55%, #d7eefc 100%)',
  dusk: 'linear-gradient(180deg, #3b2a55 0%, #a5456a 55%, #f59a5a 100%)',
  night: 'linear-gradient(180deg, #080c26 0%, #151d47 55%, #26346a 100%)',
}

// Fixed pseudo-random star positions, so the sky doesn't reshuffle on every render.
const STARS = Array.from({ length: 48 }, (_, i) => {
  const r = (n) => ((((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1) + 1) % 1)
  return { left: r(1) * 100, top: r(2) * 70, size: 1 + r(3) * 2, delay: r(4) * 4 }
})

const CLOUD_TINT = {
  morning: 'bg-orange-50/60',
  day: 'bg-white/70',
  dusk: 'bg-rose-200/25',
  night: '',
}

// Each cloud crosses the whole screen, at its own speed.
const CLOUDS = [
  { top: '12%', w: '18rem', h: '5rem', seconds: 80 },
  { top: '30%', w: '22rem', h: '6rem', seconds: 110 },
  { top: '52%', w: '16rem', h: '4.5rem', seconds: 140 },
]

function Glow({ style, className = '' }) {
  return <div className={`absolute rounded-full ${className}`} style={style} />
}

export default function SkyBackdrop({ sky }) {
  return (
    <div
      aria-hidden="true"
      className="sky-breathe absolute inset-0 -z-20 overflow-hidden"
      style={{ background: GRADIENTS[sky], backgroundSize: '100% 130%' }}
    >
      {sky === 'morning' && (
        <Glow
          className="sun-pulse"
          style={{
            width: 220, height: 220, left: '6%', bottom: '4%',
            background: 'radial-gradient(circle, #fff6d8 0 30%, #ffd9a0 55%, rgba(255,217,160,0) 72%)',
          }}
        />
      )}

      {sky === 'day' && (
        <Glow
          className="sun-pulse"
          style={{
            width: 240, height: 240, right: '10%', top: '6%',
            background: 'radial-gradient(circle, #fffdf0 0 28%, #ffe28a 55%, rgba(255,226,138,0) 72%)',
          }}
        />
      )}

      {sky === 'dusk' && (
        <Glow
          className="sun-pulse"
          style={{
            width: 320, height: 320, left: 'calc(50% - 160px)', bottom: '-8%',
            background: 'radial-gradient(circle, #ffe3b0 0 25%, #ff9d5c 50%, rgba(255,120,90,0) 72%)',
          }}
        />
      )}

      {sky === 'night' && (
        <>
          {STARS.map((star, i) => (
            <span
              key={i}
              className="twinkle absolute rounded-full bg-white"
              style={{
                left: `${star.left}%`,
                top: `${star.top}%`,
                width: star.size,
                height: star.size,
                animationDelay: `${star.delay}s`,
              }}
            />
          ))}
          <span
            className="shooting-star absolute h-px w-24 bg-gradient-to-l from-white to-transparent"
            style={{ top: '12%', right: '18%', animationDelay: '3s' }}
          />
          <span
            className="shooting-star absolute h-px w-20 bg-gradient-to-l from-white to-transparent"
            style={{ top: '30%', right: '42%', animationDelay: '9s', animationDuration: '16s' }}
          />
          <div
            className="moon-float absolute rounded-full"
            style={{
              width: 84, height: 84, right: '12%', top: '9%',
              background: 'radial-gradient(circle at 35% 35%, #fffdf4, #e7e3d3 70%)',
              boxShadow: '0 0 60px 18px rgba(200,215,255,0.35)',
            }}
          />
        </>
      )}

      {sky !== 'night' &&
        CLOUDS.map((cloud, i) => (
          <div
            key={i}
            className={`cloud-pass absolute rounded-full blur-2xl ${CLOUD_TINT[sky]}`}
            style={{
              top: cloud.top,
              width: cloud.w,
              height: cloud.h,
              animationDuration: `${cloud.seconds}s`,
              animationDelay: `${-i * 35}s`,
            }}
          />
        ))}
    </div>
  )
}
