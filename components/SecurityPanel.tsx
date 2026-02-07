
import React from 'react';
import { AuditLog, SensitivityLevel } from '../types';
import { Shield, Eye, Lock, FileText, Activity } from 'lucide-react';

const MOCK_LOGS: AuditLog[] = [
  { id: '1', timestamp: '2023-10-27 10:15:22', user: 'admin_01', action: 'EXPORT_PNG', ip: '192.168.1.45', details: 'High-res diagram exported' },
  { id: '2', timestamp: '2023-10-27 09:42:01', user: 'editor_02', action: 'LEVEL_CHANGE', ip: '192.168.1.12', details: 'Changed to CONFIDENTIAL' },
  { id: '3', timestamp: '2023-10-27 09:00:15', user: 'system', action: 'AUTO_BACKUP', ip: 'internal', details: 'Snapshot saved to Cloud Mirror' },
];

const SecurityPanel: React.FC = () => {
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Nivel Actual', value: 'CONFIDENCIAL', icon: Shield, color: 'text-blue-500' },
          { label: 'Accesos Hoy', value: '12', icon: Eye, color: 'text-green-500' },
          { label: 'Encriptación', value: 'AES-256', icon: Lock, color: 'text-purple-500' },
          { label: 'Logs Activos', value: '1,420', icon: Activity, color: 'text-zinc-400' },
        ].map((stat, i) => (
          <div key={i} className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-xl">
            <div className="flex justify-between items-start mb-2">
              <span className="text-zinc-500 text-xs font-semibold uppercase tracking-wider">{stat.label}</span>
              <stat.icon size={16} className={stat.color} />
            </div>
            <div className="text-xl font-bold">{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-zinc-800 flex justify-between items-center">
          <h3 className="font-bold flex items-center gap-2">
            <FileText size={18} className="text-blue-400" />
            Registro de Auditoría (Audit Trail)
          </h3>
          <button className="text-xs text-blue-400 hover:underline">Descargar Reporte</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-950 text-zinc-500 uppercase text-[10px] font-bold">
              <tr>
                <th className="px-4 py-3">Timestamp</th>
                <th className="px-4 py-3">Usuario</th>
                <th className="px-4 py-3">Acción</th>
                <th className="px-4 py-3">IP</th>
                <th className="px-4 py-3">Detalles</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {MOCK_LOGS.map((log) => (
                <tr key={log.id} className="hover:bg-zinc-800/30">
                  <td className="px-4 py-3 font-mono text-zinc-400">{log.timestamp}</td>
                  <td className="px-4 py-3 font-semibold">{log.user}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 text-[10px] font-bold">
                      {log.action}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-zinc-500">{log.ip}</td>
                  <td className="px-4 py-3 text-zinc-300">{log.details}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SecurityPanel;
