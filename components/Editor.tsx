
import React, { useState, useEffect, useRef } from 'react';
import { parseHierarchy } from '../utils/parser';
import { generateUnicodeTree } from '../utils/unicodeTree';
import { exportSingleSlidePNG, copySlideToClipboard, SGO_THEMES } from '../utils/exporter';
import { segmentForTikTokHybrid, TikTokHybridOutput } from '../utils/tiktokExporter';
import { processWithSgoMode, generateTikTokRelato, isApiKeyConfigured } from '../services/geminiService';
import { 
  FileText,
  Loader2,
  X,
  ShieldCheck,
  Copy,
  Zap,
  Maximize2,
  Minimize2,
  RefreshCcw,
  Layout,
  Target,
  Upload,
  Eraser,
  Smartphone,
  CheckCircle2,
  ClipboardCopy,
  ExternalLink,
  Cpu,
  Mic,
  MicOff,
  Radio,
  Save,
  Info,
  BrainCircuit
} from 'lucide-react';

interface EditorProps {
  text: string;
  onTextChange: (newText: string | ((prev: string) => string)) => void;
}

const Editor: React.FC<EditorProps> = ({ text, onTextChange }) => {
  const [sgoOutput, setSgoOutput] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [copyStatus, setCopyStatus] = useState(false);
  const [isOutputMaximized, setIsOutputMaximized] = useState(false);
  const [fontSize, setFontSize] = useState(16);
  const [isManualEdit, setIsManualEdit] = useState(false);
  
  const [isListening, setIsListening] = useState(false);
  const [interimText, setInterimText] = useState("");
  const recognitionRef = useRef<any>(null);

  const [keyMissing, setKeyMissing] = useState(!isApiKeyConfigured());
  const [showTikTokModal, setShowTikTokModal] = useState(false);
  const [tiktokData, setTiktokData] = useState<TikTokHybridOutput | null>(null);
  const [selectedTheme, setSelectedTheme] = useState('combo-media');
  
  const [tiktokRelato, setTiktokRelato] = useState("");
  const [isGeneratingRelato, setIsGeneratingRelato] = useState(false);
  const [copiedRelato, setCopiedRelato] = useState(false);
  const [copiedSlides, setCopiedSlides] = useState<number[]>([]);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const check = setInterval(() => {
      setKeyMissing(!isApiKeyConfigured());
    }, 5000);
    return () => clearInterval(check);
  }, []);

  useEffect(() => {
    if (!isManualEdit) {
      const newNodes = parseHierarchy(text);
      setSgoOutput(generateUnicodeTree(newNodes));
    }
  }, [text, isManualEdit]);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      setInterimText("");
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'es-ES';

    recognition.onstart = () => setIsListening(true);
    recognition.onresult = (event: any) => {
      let finalForThisBatch = '';
      let interimForThisBatch = '';
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) finalForThisBatch += event.results[i][0].transcript + " ";
        else interimForThisBatch += event.results[i][0].transcript;
      }
      setInterimText(interimForThisBatch);
      if (finalForThisBatch) {
        onTextChange((prevText) => {
          const sep = prevText.length > 0 && !prevText.endsWith('\n') ? '\n' : '';
          return prevText + sep + finalForThisBatch.trim();
        });
      }
    };
    recognition.onend = () => { setIsListening(false); setInterimText(""); };
    recognitionRef.current = recognition;
    recognition.start();
  };

  const handleModoSGO = async () => {
    if (!text.trim()) return;
    setIsProcessing(true);
    setIsManualEdit(true);
    try {
      // 1. Obtenemos el análisis teórico profundo de la IA
      const rawAiResponse = await processWithSgoMode(text);
      
      // 2. RE-APLICAMOS LA MARCA SGO:
      // Pasamos el texto crudo por nuestro parseHierarchy y generateUnicodeTree
      // para asegurar que las ramas ├── y └── se dibujen perfectamente sobre el análisis.
      const nodes = parseHierarchy(rawAiResponse);
      const brandedTree = generateUnicodeTree(nodes);
      
      setSgoOutput(brandedTree);
    } catch (e: any) {
      console.error(e);
      alert("Error en el núcleo táctico.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleTikTokHybrid = () => {
    const data = segmentForTikTokHybrid(sgoOutput);
    setTiktokData(data);
    setShowTikTokModal(true);
  };

  const handleGenerateRelato = async () => {
    if (!sgoOutput) return;
    setIsGeneratingRelato(true);
    try {
      const relato = await generateTikTokRelato(sgoOutput);
      setTiktokRelato(relato);
    } catch (e) {
      alert("Error narrativo.");
    } finally {
      setIsGeneratingRelato(false);
    }
  };

  return (
    <div className="flex flex-col h-full space-y-4 animate-fadeIn">
      {/* STATUS HEADER */}
      <div className="flex items-center justify-between bg-zinc-900/40 border border-zinc-800 p-4 rounded-2xl">
        <div className="flex items-center gap-4">
          <div className="p-2.5 bg-blue-600/20 rounded-xl">
            <BrainCircuit size={20} className="text-blue-400" />
          </div>
          <div>
            <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-white">Centro de Comando SGO</h2>
            <p className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Estado: Operativo | Enlace: Gemini 3.0 Pro</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-[8px] font-black text-emerald-500 uppercase">Sincronizado</span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 bg-black border border-zinc-800 p-3 rounded-2xl shadow-2xl">
        <div className="flex items-center gap-3">
          <button onClick={() => fileInputRef.current?.click()} className="flex items-center gap-2 px-4 py-2.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-xl text-[10px] font-black uppercase text-zinc-400 transition-all">
            <Upload size={14} className="text-emerald-500" /> Cargar Doctrina
            <input type="file" ref={fileInputRef} onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                const reader = new FileReader();
                reader.onload = (event) => onTextChange(event.target?.result as string);
                reader.readAsText(file);
              }
            }} hidden accept=".txt" />
          </button>
          <button onClick={() => { if(confirm("¿Reiniciar terminal?")) { setIsManualEdit(false); onTextChange(""); setSgoOutput(""); } }} className="flex items-center gap-2 px-4 py-2.5 bg-zinc-900 hover:bg-red-900/20 border border-zinc-800 rounded-xl text-[10px] font-black uppercase text-zinc-400 hover:text-red-500 transition-all">
            <Eraser size={14} /> Limpiar
          </button>
        </div>

        <div className="flex items-center gap-2">
           <button onClick={handleModoSGO} disabled={!text.trim() || isProcessing} className="flex items-center gap-3 px-8 py-3 rounded-xl text-[11px] font-black uppercase tracking-[0.2em] shadow-lg transition-all active:scale-95 disabled:opacity-30 bg-blue-600 hover:bg-blue-500 text-white shadow-blue-900/40">
            {isProcessing ? <Loader2 size={16} className="animate-spin" /> : <Zap size={16} />}
            GENERAR SGO
          </button>
          <button onClick={handleTikTokHybrid} className="px-8 py-3 bg-gradient-to-r from-pink-600 to-violet-600 text-white text-[10px] font-black uppercase rounded-xl transition-all flex items-center gap-2 shadow-lg shadow-pink-900/20 active:scale-95">
            <Smartphone size={14} /> Exportar Viral
          </button>
        </div>
      </div>

      <div className="flex-1 flex gap-4 overflow-hidden relative">
        <div className={`flex flex-col bg-[#050505] border transition-all duration-500 rounded-3xl overflow-hidden ${isListening ? 'border-red-600 shadow-[0_0_40px_rgba(220,38,38,0.2)]' : 'border-zinc-900'} ${isOutputMaximized ? 'w-0 opacity-0 invisible' : 'w-1/2 visible shadow-inner'}`}>
          <div className="px-8 py-4 border-b border-zinc-900 flex justify-between items-center bg-black/40">
             <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest flex items-center gap-2">
               <FileText size={14} /> Fuente de Datos Estratégicos
             </span>
             <button onClick={toggleListening} className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest transition-all ${isListening ? 'bg-red-600 text-white border-none shadow-[0_0_20px_rgba(220,38,38,0.4)]' : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'}`}>
               {isListening ? <Radio size={14} className="animate-pulse" /> : <Mic size={14} />}
               {isListening ? 'Pausar Captura' : 'Escucha Estratégica'}
             </button>
          </div>
          <div className="relative flex-1 flex flex-col">
            <textarea className="flex-1 w-full bg-transparent p-12 outline-none font-mono text-sm leading-[1.8] text-zinc-400 focus:text-white transition-all resize-none" value={text} onChange={(e) => { setIsManualEdit(false); onTextChange(e.target.value); }} spellCheck={false} placeholder="Pega el discurso o activa la Escucha Estratégica..." />
            {isListening && interimText && (
              <div className="absolute bottom-6 left-12 right-12 p-6 bg-red-950/40 border border-red-500/30 rounded-2xl backdrop-blur-xl animate-pulse">
                <p className="text-sm font-medium text-white/90 italic">"{interimText}..."</p>
              </div>
            )}
          </div>
        </div>

        <div className={`flex flex-col bg-black border border-zinc-800 rounded-3xl shadow-2xl transition-all duration-500 ${isOutputMaximized ? 'w-full' : 'w-1/2'}`}>
          <div className="px-8 py-4 border-b border-zinc-900 flex justify-between items-center bg-[#080808]">
             <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest flex items-center gap-2">
               <Target size={14} /> Monitor de Análisis SGO
             </span>
             <div className="flex items-center gap-3">
               <button onClick={() => setIsOutputMaximized(!isOutputMaximized)} className="p-2 text-zinc-500 hover:text-white transition-colors">
                 {isOutputMaximized ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
               </button>
               <button onClick={() => { navigator.clipboard.writeText(sgoOutput); setCopyStatus(true); setTimeout(()=>setCopyStatus(false),2000); }} className="p-2 text-zinc-500 hover:text-white transition-colors">
                 <Copy size={18} className={copyStatus ? 'text-green-500' : ''} />
               </button>
             </div>
          </div>
          <textarea className="w-full h-full bg-black p-14 outline-none font-mono leading-[1.8] text-white resize-none transition-all" style={{ fontSize: `${fontSize}px` }} value={sgoOutput} onChange={(e) => { setIsManualEdit(true); setSgoOutput(e.target.value); }} spellCheck={false} />
        </div>
      </div>

      {showTikTokModal && tiktokData && (
        <div className="absolute inset-0 z-[120] flex items-center justify-center p-6 bg-black/95 backdrop-blur-3xl animate-fadeIn">
          <div className="bg-[#0a0a0c] border border-zinc-800 w-full max-w-7xl rounded-[3rem] shadow-2xl overflow-hidden flex flex-col max-h-[95vh]">
            <div className="p-8 border-b border-zinc-900 flex justify-between items-center bg-zinc-950">
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-pink-600 to-blue-600 flex items-center justify-center shadow-lg">
                  <Smartphone size={24} className="text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-black uppercase tracking-[0.2em] text-white">Generador de Carruseles Estratégicos</h3>
                </div>
              </div>
              <button onClick={() => setShowTikTokModal(false)} className="p-2 hover:bg-zinc-800 rounded-full text-zinc-500 transition-colors"><X size={28} /></button>
            </div>
            
            <div className="flex-1 overflow-hidden flex">
              <div className="w-[400px] border-r border-zinc-900 p-8 flex flex-col bg-zinc-950/60 overflow-y-auto">
                <button onClick={handleGenerateRelato} disabled={isGeneratingRelato} className="w-full py-4 bg-emerald-600 text-white text-[10px] font-black uppercase rounded-xl flex items-center justify-center gap-2 mb-6 shadow-lg shadow-emerald-900/20 transition-all">
                  {isGeneratingRelato ? <Loader2 size={14} className="animate-spin" /> : <RefreshCcw size={14} />}
                  Redactar Relato Viral
                </button>
                {tiktokRelato && (
                  <div className="flex-1 bg-black/40 border border-zinc-800 rounded-2xl p-6 relative flex flex-col">
                     <textarea className="flex-1 bg-transparent border-none outline-none font-sans text-sm text-zinc-300 leading-relaxed resize-none" value={tiktokRelato} onChange={(e) => setTiktokRelato(e.target.value)} />
                     <button onClick={() => { navigator.clipboard.writeText(tiktokRelato); setCopiedRelato(true); setTimeout(()=>setCopiedRelato(false), 2000); }} className="mt-4 py-3 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-black uppercase text-[9px] rounded-lg flex items-center justify-center gap-2">
                       {copiedRelato ? 'LISTO' : 'COPIAR DESCRIPCIÓN'}
                     </button>
                  </div>
                )}
              </div>

              <div className="flex-1 p-8 overflow-y-auto bg-black/40 flex flex-col">
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 pb-12">
                  {tiktokData.imageChunks.map((chunk, idx) => (
                    <div key={idx} className="bg-zinc-900/30 border border-zinc-800 rounded-3xl p-6 flex flex-col h-[400px] group hover:border-violet-500/50 transition-all">
                      <div className="flex justify-between items-center mb-4 text-[9px] font-black text-zinc-600 uppercase">
                        <span>Lámina {idx + 1}</span>
                      </div>
                      <div className="flex-1 font-mono text-[10px] text-zinc-400 overflow-hidden leading-tight bg-black/20 p-4 rounded-xl">
                        {chunk}
                      </div>
                      <button onClick={async () => {
                        const success = await copySlideToClipboard(chunk, idx+1, tiktokData.imageChunks.length, selectedTheme);
                        if(success) { setCopiedSlides(p => [...p, idx]); setTimeout(() => setCopiedSlides(p => p.filter(i => i !== idx)), 2000); }
                      }} className="mt-4 py-3 bg-white text-black font-black uppercase text-[9px] rounded-xl flex items-center justify-center gap-2 hover:bg-violet-500 hover:text-white transition-all shadow-lg">
                        <ClipboardCopy size={14} /> {copiedSlides.includes(idx) ? 'COPIADO' : 'COPIAR IMAGEN'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Editor;
