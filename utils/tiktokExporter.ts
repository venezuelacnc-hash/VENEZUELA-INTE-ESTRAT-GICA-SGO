
/**
 * MOTOR DE SEGMENTACIÓN HÍBRIDA TIKTOK (PROTOCOLO 005)
 * Optimizado para integridad cognitiva y flujo de conocimiento SGO.
 */
export interface TikTokHybridOutput {
  textSlide: string;
  imageChunks: string[];
}

export const segmentForTikTokHybrid = (text: string): TikTokHybridOutput => {
  const lines = text.split('\n').filter(l => l.trim().length > 0);
  
  // L0: El texto para el post de TikTok (Copiado binario)
  // Limitamos a unas 6-7 líneas para que sea un "hook" potente.
  const MAX_LINES_L0 = 7;
  const textSlideLines = lines.slice(0, MAX_LINES_L0);
  const textSlide = textSlideLines.join('\n') + "\n\n( ANÁLISIS COMPLETO EN LAS LÁMINAS >> )";

  // L1-LN: Láminas de imagen HD
  // Basado en fontSize 42px y lineHeight 1.5, el espacio seguro admite ~9 líneas.
  const MAX_LINES_PER_IMAGE = 9;
  const imageChunks: string[] = [];
  
  // Empezamos el carrusel de imágenes con todo el contenido
  let currentChunkLines: string[] = [];
  
  lines.forEach((line, index) => {
    // Limpieza de seguridad para el ancho de banda horizontal
    const safeLine = line.length > 45 ? line.substring(0, 42) + "..." : line;
    currentChunkLines.push(safeLine);

    if (currentChunkLines.length === MAX_LINES_PER_IMAGE) {
      // Si no es la última línea del texto total, añadimos el indicador de continuidad
      if (index < lines.length - 1) {
        currentChunkLines.push("\nSIGUE EN LÁMINAS");
      }
      imageChunks.push(currentChunkLines.join('\n'));
      currentChunkLines = [];
    }
  });

  // Añadir el remanente si existe
  if (currentChunkLines.length > 0) {
    imageChunks.push(currentChunkLines.join('\n'));
  }

  return { textSlide, imageChunks };
};
