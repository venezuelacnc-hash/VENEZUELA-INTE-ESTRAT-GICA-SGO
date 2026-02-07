
import React from 'react';
import { Project, SensitivityLevel } from '../types';
import { Plus, Folder, Clock, CheckCircle, Search } from 'lucide-react';

const MOCK_PROJECTS: Project[] = [
  { id: 'p1', name: 'Informe Estratégico 2024', status: 'SIGNED', sensitivity: SensitivityLevel.SECRET, lastModified: 'Hace 2 horas', content: '' },
  { id: 'p2', name: 'Arquitectura de Red Corporativa', status: 'APPROVED', sensitivity: SensitivityLevel.CONFIDENTIAL, lastModified: 'Ayer', content: '' },
  { id: 'p3', name: 'Matriz de Riesgos Operativos', status: 'PENDING', sensitivity: SensitivityLevel.INTERNAL, lastModified: 'Hace 3 días', content: '' },
];

const Dashboard: React.FC<{ onSelectProject: (p: Project) => void }> = ({ onSelectProject }) => {
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
        <div>
          <h1 className="text-2xl font-bold">Mis Proyectos</h1>
          <p className="text-zinc-500 text-sm">Gestiona y certifica tus diagramas jerárquicos.</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg font-bold transition-all shadow-lg shadow-blue-900/20">
          <Plus size={20} />
          Nuevo Diagrama
        </button>
      </div>

      <div className="relative w-full">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
        <input 
          type="text" 
          placeholder="Buscar informes, usuarios o etiquetas..."
          className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-3 pl-10 pr-4 focus:ring-2 focus:ring-blue-500 outline-none"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {MOCK_PROJECTS.map(project => (
          <div 
            key={project.id} 
            onClick={() => onSelectProject(project)}
            className="group bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 hover:border-blue-500 transition-all cursor-pointer relative overflow-hidden"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2 rounded-lg bg-zinc-800 group-hover:bg-blue-600/20 transition-colors`}>
                <Folder size={24} className="text-blue-400" />
              </div>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                project.sensitivity === SensitivityLevel.SECRET ? 'bg-red-500/20 text-red-500' : 'bg-zinc-800 text-zinc-400'
              }`}>
                {project.sensitivity}
              </span>
            </div>
            
            <h3 className="font-bold text-lg mb-1 group-hover:text-blue-400 transition-colors">{project.name}</h3>
            
            <div className="flex items-center gap-4 text-xs text-zinc-500 mt-4">
              <span className="flex items-center gap-1"><Clock size={12} /> {project.lastModified}</span>
              <span className="flex items-center gap-1">
                <CheckCircle size={12} className={project.status === 'SIGNED' ? 'text-green-500' : 'text-zinc-500'} />
                {project.status}
              </span>
            </div>

            <div className="absolute bottom-0 left-0 h-1 w-0 bg-blue-500 transition-all duration-300 group-hover:w-full"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
