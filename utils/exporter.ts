
/**
 * SISTEMA DE RENDERIZADO SGO V4.5 - PROTOCOLO DE INTEGRIDAD COGNITIVA
 * FOCO CENTRALIZADO SIN PÉRDIDA DE DATOS
 */

export interface SgoTheme {
  id: string;
  name: string;
  bgGradient: string[];
  titleColor: string;
  contentColor: string;
  markerColor: string;
  overlayImage?: HTMLImageElement;
}

export const SGO_THEMES: SgoTheme[] = [
  {
    id: 'combo-media',
    name: 'Combo Media (Fucsia/Violeta)',
    bgGradient: ['#0a081a', '#1a1640', '#0a081a'],
    titleColor: '#d946ef', 
    contentColor: '#ffffff',
    markerColor: '#3b82f6'
  },
  {
    id: 'intelligence-dark',
    name: 'Inteligencia Pura (Negro/Azul)',
    bgGradient: ['#050505', '#0a0a0a'],
    titleColor: '#8b5cf6', 
    contentColor: '#ffffff',
    markerColor: '#2563eb'
  }
];

const renderSlideCanvas = (
  content: string, 
  slideNumber: number, 
  totalSlides: number, 
  theme: SgoTheme, 
  customBg?: HTMLImageElement
): HTMLCanvasElement | null => {
  const width = 1080;
  const height = 1920;
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  canvas.width = width;
  canvas.height = height;

  // 1. FONDO
  if (customBg) {
    ctx.drawImage(customBg, 0, 0, width, height);
  } else {
    const grad = ctx.createLinearGradient(0, 0, 0, height);
    theme.bgGradient.forEach((color, i) => grad.addColorStop(i / (theme.bgGradient.length - 1), color));
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
  }

  // Capa de contraste central (ZMA)
  const centerGrad = ctx.createRadialGradient(width/2, height/2, 100, width/2, height/2, 800);
  centerGrad.addColorStop(0, 'rgba(255,255,255,0.03)');
  centerGrad.addColorStop(1, 'rgba(0,0,0,0.6)');
  ctx.fillStyle = centerGrad;
  ctx.fillRect(0, 0, width, height);

  // 2. ENCABEZADO TÁCTICO (ZONA SEGURA SUPERIOR: > 600px)
  ctx.textAlign = 'left';
  ctx.fillStyle = theme.markerColor;
  ctx.font = 'bold 20px "Inter", sans-serif';
  ctx.fillText('SGO (SISTEMA DE GESTIÓN Y ORGANIZACIÓN) HECHO EN VENEZUELA', 120, 620);
  
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 38px "Inter", sans-serif';
  ctx.fillText(`MÓDULO DE ACCIÓN #${slideNumber} / ${totalSlides}`, 120, 675);

  // 3. CONTENIDO (ZONA DE MÁXIMA ATENCIÓN: 780px - 1400px)
  const lines = content.split('\n');
  const fontSize = 42;
  const lineHeight = fontSize * 1.5;
  const startY = 780; 
  
  ctx.font = `${fontSize}px "JetBrains Mono", monospace`;
  ctx.textBaseline = 'top';

  lines.forEach((line, i) => {
    // Si la línea indica continuidad, la tratamos como footer especial
    if (line.includes('SIGUE EN LÁMINAS')) return;

    const xPos = 120;
    const yPos = startY + (i * lineHeight);
    
    const hasMarkers = /├──|└──|│/.test(line);

    if (!hasMarkers && line.trim().length > 0) {
      ctx.fillStyle = theme.titleColor; 
      ctx.font = `bold ${fontSize + 4}px "Inter", sans-serif`;
      ctx.fillText(line.toUpperCase(), xPos, yPos);
    } else {
      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;
      const markerMatch = line.match(/^[│\s├└─]+/);
      const markerPart = markerMatch ? markerMatch[0] : "";
      const textPart = line.substring(markerPart.length);

      ctx.fillStyle = theme.markerColor;
      ctx.fillText(markerPart, xPos, yPos);
      
      const markerWidth = ctx.measureText(markerPart).width;
      ctx.fillStyle = theme.contentColor;
      ctx.fillText(textPart, xPos + markerWidth, yPos);
    }
  });

  // 4. FOOTER DE CONTINUIDAD (ZONA SEGURA INFERIOR: < 1500px)
  if (content.includes('SIGUE EN LÁMINAS')) {
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.font = 'bold 32px "Inter", sans-serif';
    ctx.fillText('( CONTINÚA EN LÁMINA SIGUIENTE >> )', width / 2, height - 520);
  }

  // 5. MARCA DE AGUA TÉCNICA
  ctx.textAlign = 'left';
  ctx.fillStyle = 'rgba(255,255,255,0.15)';
  ctx.font = 'bold 16px "Inter", sans-serif';
  ctx.fillText(`ID_SGO: V4.5-STRAT-OPS | PAGE_0${slideNumber}`, 120, height - 380);

  return canvas;
};

export const exportSingleSlidePNG = async (
  content: string, 
  slideNumber: number, 
  totalSlides: number, 
  filename: string,
  themeId: string = 'combo-media',
  customBg?: HTMLImageElement
) => {
  const theme = SGO_THEMES.find(t => t.id === themeId) || SGO_THEMES[0];
  const canvas = renderSlideCanvas(content, slideNumber, totalSlides, theme, customBg);
  if (!canvas) return;

  const link = document.createElement('a');
  link.download = `${filename}_L${slideNumber}.png`;
  link.href = canvas.toDataURL('image/png', 1.0);
  link.click();
};

export const copySlideToClipboard = async (
  content: string, 
  slideNumber: number, 
  totalSlides: number,
  themeId: string = 'combo-media',
  customBg?: HTMLImageElement
): Promise<boolean> => {
  const theme = SGO_THEMES.find(t => t.id === themeId) || SGO_THEMES[0];
  const canvas = renderSlideCanvas(content, slideNumber, totalSlides, theme, customBg);
  if (!canvas) return false;

  return new Promise((resolve) => {
    canvas.toBlob(async (blob) => {
      if (!blob) { resolve(false); return; }
      try {
        const item = new ClipboardItem({ 'image/png': blob });
        await navigator.clipboard.write([item]);
        resolve(true);
      } catch (err) { resolve(false); }
    }, 'image/png');
  });
};
