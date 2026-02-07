
import React, { useState, useMemo, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Edit3, 
  ShieldCheck, 
  Smartphone, 
  RefreshCw,
  User,
  Maximize2,
  Terminal,
  Activity
} from 'lucide-react';
import { ViewMode } from './types';
import Dashboard from './components/Dashboard';
import Editor from './components/Editor';
import SecurityPanel from './components/SecurityPanel';
import { parseHierarchy } from './utils/parser';
import { generateUnicodeTree } from './utils/unicodeTree';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewMode>(ViewMode.EDITOR);
  const [isFullscreen, setIsFullscreen] = useState(false);
  
  const [editorText, setEditorText] = useState(() => {
    try {
      return localStorage.getItem('sgo_last_work') || `### **VENEZUELA INTE-ESTRATÉGICA v1.0**\nSISTEMA DE GESTIÓN Y ORGANIZACIÓN (SGO)\nCENTRO DE MANDO NACIONAL\n\nPROTOCOLO DE ARRANQUE\n    INICIALIZACIÓN DEL NÚCLEO\n        Conectando con Gemini 3 Pro\n        Cifrado de Inteligencia Activo\n    ESTADO DEL SISTEMA\n        Nivel de Operatividad: ÓPTIMO\n        Sincronización Doctrinal: 100%`;
    } catch (e) {
      return "";
    }
  });

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const handler = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', handler);
    return () => document.removeEventListener('fullscreenchange', handler);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('sgo_last_work', editorText);
    } catch (e) {}
  }, [editorText]);

  const currentNodes = useMemo(() => parseHierarchy(editorText), [editorText]);
  const currentUnicode = useMemo(() => generateUnicodeTree(currentNodes), [currentNodes]);

  return (
    <div className="flex h-screen w-full bg-[#020202] text-zinc-300 overflow-hidden font-sans selection:bg-blue-600/40">
      {/* Sidebar Estratégica v1.0 */}
      <aside className="w-64 border-r border-zinc-900 flex flex-col p-6 bg-[#030303] z-20 shadow-[10px_0_30px_rgba(0,0,0,0.5)]">
        <div className="flex items-center gap-3 px-2 mb-12">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-900 rounded-xl flex items-center justify-center shadow-xl shadow-blue-900/20">
            <Terminal size={22} className="text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-black text-[10px] uppercase tracking-[0.25em] text-white">VENEZUELA</span>
            <span className="text-[8px] font-black text-blue-500 uppercase tracking-[0.3em] leading-tight">INTE-ESTRATÉGICA SGO</span>
          </div>
        </div>

        <nav className="flex-1 space-y-2">
          {[
            { id: ViewMode.EDITOR, icon: Edit3, label: 'Terminal SGO' },
            { id: ViewMode.DASHBOARD, icon: LayoutDashboard, label: 'Repositorio' },
            { id: ViewMode.AUDIT, icon: ShieldCheck, label: 'Seguridad' },
            { id: ViewMode.MOBILE_PREVIEW, icon: Smartphone, label: 'Vista Viral' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all text-[10px] font-black uppercase tracking-wider border ${
                currentView === item.id 
                ? 'bg-blue-600/10 text-blue-400 border-blue-600/30 shadow-[0_0_20px_rgba(37,99,235,0.08)]' 
                : 'text-zinc-600 border-transparent hover:text-zinc-300 hover:bg-zinc-900/30'
              }`}
            >
              <item.icon size={16} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="pt-8 border-t border-zinc-900 space-y-4">
          <div className="px-5 py-4 bg-zinc-950/80 rounded-2xl border border-zinc-800/50 shadow-inner">
            <div className="flex justify-between items-center mb-2">
              <span className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Enlace Satelital</span>
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.8)]"></div>
            </div>
            <div className="text-[9px] font-bold text-emerald-400/80 font-mono tracking-tighter">AES-256_ACTIVE</div>
          </div>
          
          <button 
            onClick={() => { if(confirm("¿Reiniciar terminal del Sistema?")) { localStorage.clear(); window.location.reload(); } }}
            className="w-full flex items-center justify-center gap-2 py-2 text-[9px] font-black uppercase text-zinc-700 hover:text-red-500 transition-colors tracking-widest"
          >
            <RefreshCw size={12} />
            Purgar Núcleo
          </button>
        </div>
      </aside>

      {/* Command Center Main */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#020202]">
        <header className="h-16 border-b border-zinc-900 flex items-center justify-between px-10 bg-black/60 backdrop-blur-xl">
          <div className="flex items-center gap-6">
            <div className="flex flex-col">
              <span className="text-[9px] font-black uppercase tracking-[0.4em] text-zinc-600">CENTRO_MANDO_V1</span>
              <div className="flex items-center gap-4">
                <span className="text-xs font-black text-white uppercase tracking-widest">{currentView.replace('_', ' ')}</span>
                <div className="h-4 w-[1px] bg-zinc-800"></div>
                <button 
                  onClick={toggleFullscreen}
                  className="flex items-center gap-2 px-3 py-1 hover:bg-zinc-900 border border-transparent hover:border-zinc-800 rounded-lg text-zinc-600 hover:text-white transition-all text-[8px] font-black uppercase tracking-widest"
                >
                  <Maximize2 size={10} /> {isFullscreen ? 'Ventana' : 'Full Screen'}
                </button>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
             <div className="hidden lg:flex items-center gap-3 px-4 py-2 bg-blue-950/20 border border-blue-900/30 rounded-xl">
               <Activity size={14} className="text-blue-500" />
               <span className="text-[9px] font-black text-blue-200 uppercase tracking-[0.2em]">SGO-Nacional Activo</span>
             </div>
             <div className="flex flex-col items-end">
                <span className="text-[10px] font-black text-zinc-100 uppercase tracking-tighter">ADMIN_ESTRATÉGICO</span>
                <span className="text-[8px] text-blue-500 font-black uppercase tracking-widest">ESTADO VENEZOLANO</span>
             </div>
             <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-zinc-800 to-zinc-950 border border-zinc-700 flex items-center justify-center shadow-lg group hover:border-blue-500 transition-all cursor-pointer">
               <User size={20} className="text-zinc-500 group-hover:text-blue-400 transition-colors" />
             </div>
          </div>
        </header>

        <div className="flex-1 overflow-hidden p-10">
          {currentView === ViewMode.DASHBOARD && <Dashboard onSelectProject={() => {}} />}
          {currentView === ViewMode.EDITOR && <Editor text={editorText} onTextChange={setEditorText} />}
          {currentView === ViewMode.AUDIT && <SecurityPanel />}
          {currentView === ViewMode.MOBILE_PREVIEW && (
            <div className="flex items-center justify-center h-full animate-fadeIn">
              <div className="w-[320px] h-[650px] border-[10px] border-[#0a0a0a] rounded-[3.5rem] p-8 bg-[#030303] shadow-[0_60px_120px_rgba(0,0,0,0.9)] relative ring-1 ring-zinc-800">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-7 bg-[#0a0a0a] rounded-b-3xl flex items-center justify-center">
                  <div className="w-12 h-1.5 bg-zinc-900 rounded-full"></div>
                </div>
                <div className="mt-12 overflow-y-auto h-[520px] scrollbar-hide py-4 px-2">
                   <div className="mb-6 pb-4 border-b border-zinc-900">
                     <p className="text-[9px] font-black text-blue-500 uppercase tracking-[0.3em] mb-1">Resultado Doctrinal</p>
                     <p className="text-[7px] font-bold text-zinc-600 uppercase tracking-widest">Previsualización SGO</p>
                   </div>
                  <pre className="font-mono text-[10px] text-blue-400/90 whitespace-pre leading-relaxed">
                    {currentUnicode}
                  </pre>
                </div>
                <div className="absolute bottom-5 left-1/2 -translate-x-1/2 w-20 h-1.5 bg-zinc-900 rounded-full"></div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
