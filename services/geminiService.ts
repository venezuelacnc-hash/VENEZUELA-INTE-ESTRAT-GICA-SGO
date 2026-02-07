
import { GoogleGenAI } from "@google/genai";

/**
 * VALIDADOR DE ENLACE ESTRATÉGICO
 */
export const isApiKeyConfigured = (): boolean => {
  const key = process.env.API_KEY;
  return typeof key === 'string' && key.length > 5;
};

/**
 * SIMULADOR DE RESPUESTA (MODO FALLSAFE NACIONAL)
 */
const simulateSgoResponse = (text: string): string => {
  return `VENEZUELA INTE-ESTRATÉGICA SGO
    SISTEMA EN ESPERA DE CONFIGURACIÓN
    MODO SIMULACIÓN INSTITUCIONAL
        Por favor, configure la API_KEY en el entorno
        Activando protocolos de reserva doctrinal`;
};

const getAiClient = () => {
  if (!isApiKeyConfigured()) return null;
  return new GoogleGenAI({ apiKey: process.env.API_KEY! });
};

/**
 * PROCESADOR SGO V1.0 Stable: INTELIGENCIA DOCTRINAL NACIONAL
 */
export const processWithSgoMode = async (source: string): Promise<string> => {
  const ai = getAiClient();
  
  if (!ai) return simulateSgoResponse(source);

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `ERES EL ANALISTA PRINCIPAL DE VENEZUELA INTE-ESTRATÉGICA SGO.
TU OBJETIVO: DECONSTRUIR EL DISCURSO EN UNA ESTRUCTURA DE GESTIÓN Y ORGANIZACIÓN (SGO) DE ALTO NIVEL.

REGLAS DE ORO:
1. DETECCIÓN DE EJES: Identifica y prioriza los ejes estratégicos mencionados.
2. SÍNTESIS: Máximo 8 palabras por línea. Directo al grano.
3. JERARQUÍA: Usa indentación de 4 espacios para sub-niveles.

FORMATO:
- SOLO TEXTO E INDENTACIÓN.
- SIN RAMAS, SIN ASTERISCOS.

DISCURSO:
${source}`,
      config: {
        temperature: 0.1,
        thinkingConfig: { thinkingBudget: 32768 }
      }
    });
    
    return (response.text || "").replace(/[#*│├└─]/g, '').trim();
  } catch (error) {
    console.error("Falla en el Núcleo Nacional Gemini Pro:", error);
    return simulateSgoResponse(source);
  }
};

export const generateTikTokRelato = async (sgoContent: string): Promise<string> => {
  const ai = getAiClient();
  if (!ai) return "🚨 El motor narrativo requiere conexión oficial.";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `ERES UN EXPERTO EN COMUNICACIÓN ESTRATÉGICA NACIONAL.
Crea un relato épico y motivador basado en esta estructura SGO:\n${sgoContent}`,
      config: { temperature: 0.7 }
    });
    return (response.text || "").replace(/[#*]/g, '').trim();
  } catch (error) {
    return "Error en la narrativa estratégica.";
  }
};
