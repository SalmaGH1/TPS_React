import { useState } from 'react';

const COLORS = ['#1f6b4a', '#2f5d8a', '#8a5a2f', '#6b3f7a', '#9a3b3b', '#3b7f86'];

// Logo / photo avec repli sur les initiales si l'image est absente ou cassée
export default function Avatar({ src, name = '?', size = 56, round = true }) {
  const [failed, setFailed] = useState(false);
  const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
  const color = COLORS[[...name].reduce((a, c) => a + c.charCodeAt(0), 0) % COLORS.length];
  const style = { width: size, height: size, borderRadius: round ? '50%' : 8, fontSize: size * 0.38 };

  if (src && !failed) {
    return <img className="avatar" src={src} alt={name} style={style} onError={() => setFailed(true)} />;
  }
  return (
    <span className="avatar avatar-fallback" style={{ ...style, background: color }} role="img" aria-label={name}>
      {initials}
    </span>
  );
}
