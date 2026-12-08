export const SIGNATURE_FONTS = [
  {
    id: 'classic',
    label: 'Classic Script',
    fontFamily: "'Dancing Script', 'Brush Script MT', cursive",
    fontStyle: 'normal',
    fontWeight: 600,
    previewSize: '26px',
    canvasSize: 64,
    letterSpacing: '0.5px',
  },
  {
    id: 'elegant',
    label: 'Elegant Calligraphy',
    fontFamily: "'Great Vibes', 'Snell Roundhand', 'Brush Script MT', cursive",
    fontStyle: 'normal',
    fontWeight: 400,
    previewSize: '28px',
    canvasSize: 70,
    letterSpacing: '0.5px',
  },
  {
    id: 'handwritten',
    label: 'Natural Pen',
    fontFamily: "'Caveat', 'Segoe Print', 'Bradley Hand', cursive",
    fontStyle: 'normal',
    fontWeight: 600,
    previewSize: '27px',
    canvasSize: 68,
    letterSpacing: '0.5px',
  },
  {
    id: 'formal',
    label: 'Formal Brush',
    fontFamily: "'Alex Brush', 'Segoe Script', cursive",
    fontStyle: 'normal',
    fontWeight: 400,
    previewSize: '28px',
    canvasSize: 70,
    letterSpacing: '0.5px',
  },
  {
    id: 'bold',
    label: 'Bold Marker',
    fontFamily: "'Pacifico', 'Lucida Handwriting', cursive",
    fontStyle: 'normal',
    fontWeight: 400,
    previewSize: '23px',
    canvasSize: 54,
    letterSpacing: '0.4px',
  },
  {
    id: 'executive',
    label: 'Executive Serif',
    fontFamily: "'Playfair Display', 'Georgia', serif",
    fontStyle: 'italic',
    fontWeight: 600,
    previewSize: '22px',
    canvasSize: 54,
    letterSpacing: '0.5px',
  },
];

export function getSignatureFont(fontId) {
  return SIGNATURE_FONTS.find((f) => f.id === fontId) || SIGNATURE_FONTS[0];
}

/**
 * Renders the typed signature text onto a transparent PNG using the chosen font
 * so the PDF engine embeds the exact selected signature style.
 */
export async function renderTypedSignatureToPng(text, fontId) {
  const cleanText = String(text || '').trim();
  if (!cleanText) return '';

  const font = getSignatureFont(fontId);
  try {
    if (document.fonts?.ready) {
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => setTimeout(resolve, 600)),
      ]);
    }

    const canvas = document.createElement('canvas');
    const width = 600;
    const height = 160;
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext('2d');
    if (!ctx) return `Typed: ${cleanText}`;

    ctx.clearRect(0, 0, width, height);

    let size = font.canvasSize || 64;
    const maxTextWidth = width - 48;
    const buildFont = (px) => `${font.fontStyle} ${font.fontWeight} ${px}px ${font.fontFamily}`;

    ctx.font = buildFont(size);
    while (size > 22 && ctx.measureText(cleanText).width > maxTextWidth) {
      size -= 2;
      ctx.font = buildFont(size);
    }

    ctx.fillStyle = '#123e35';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(cleanText, width / 2, height / 2);

    return canvas.toDataURL('image/png');
  } catch {
    return `Typed: ${cleanText}`;
  }
}
