import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileSpreadsheet, Search, Filter, Download, ShieldCheck, Hash, Calendar, Globe, Printer, FileText } from 'lucide-react';

export default function EvaluationsAuditTable({ evaluations = [] }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSector, setSelectedSector] = useState('all');

  const sectors = Array.from(new Set(evaluations.map(e => e.sector).filter(Boolean)));

  const filtered = evaluations.filter(item => {
    const matchesSector = selectedSector === 'all' || item.sector === selectedSector;
    const q = searchTerm.toLowerCase();
    const matchesSearch = 
      (item.sector && item.sector.toLowerCase().includes(q)) ||
      (item.experience && item.experience.toLowerCase().includes(q)) ||
      (item.verification_hash && item.verification_hash.toLowerCase().includes(q)) ||
      (item.client_ip_masked && item.client_ip_masked.includes(q)) ||
      (item.dateFormatted && item.dateFormatted.includes(q));

    return matchesSector && matchesSearch;
  });

  const exportToCSV = () => {
    if (evaluations.length === 0) return;

    const headers = ['ID', 'Data', 'Hora', 'Hash_Autenticidade', 'IP_Mascarado', 'Setor', 'Cargo', 'Faixa_Etaria', 'Sincronia_Pct', 'Carga_Mental_Pct', 'Autonomia_Pct', 'Suporte_Pct', 'Proposito_Pct', 'Classificacao_GRO'];
    
    const rows = evaluations.map(e => [
      e.id,
      `"${e.dateFormatted || ''}"`,
      `"${e.timeFormatted || ''}"`,
      `"${e.verification_hash || ''}"`,
      `"${e.client_ip_masked || ''}"`,
      `"${e.sector || ''}"`,
      `"${e.experience || ''}"`,
      `"${e.age_group || ''}"`,
      e.synchrony_index,
      e.pilar_a_pct,
      e.pilar_b_pct,
      e.pilar_c_pct,
      e.pilar_d_pct,
      `"${e.risk_level || ''}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + [headers.join(';'), ...rows.map(r => r.join(';'))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `NR1pro_Auditoria_Avaliacoes_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getRiskBadge = (risk) => {
    if (risk.includes('Nível 5') || risk.includes('Crítico')) {
      return 'bg-rose-500/20 text-rose-300 border-rose-500/40';
    }
    if (risk.includes('Nível 4') || risk.includes('Nível 3') || risk.includes('Moderado') || risk.includes('Atenção')) {
      return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
    }
    return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
  };

  return (
    <div className="w-full rounded-2xl bg-[#0c142c]/75 backdrop-blur-2xl border border-cyan-500/25 p-4 sm:p-6 md:p-8 shadow-xl relative overflow-hidden">
      {/* Top light line */}
      <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4 sm:mb-6 border-b border-white/10 pb-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 text-[9.5px] sm:text-[10px] font-mono uppercase font-bold mb-1 whitespace-nowrap">
            <ShieldCheck className="w-3 h-3 text-cyan-400" />
            <span>Auditoria & Rastreabilidade LGPD</span>
          </div>
          <h4 className="text-base sm:text-lg font-bold text-white font-display flex items-center gap-2">
            Relatório de Avaliações Registradas (Log Oficial)
          </h4>
          <p className="text-xs text-slate-300 text-pretty">
            Registro cronológico das avaliações realizadas com validação de IP mascarado e hash criptográfico.
          </p>
        </div>

        {/* Action Controls: Search, Filter, Export */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={exportToCSV}
            disabled={evaluations.length === 0}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/35 text-emerald-300 text-xs font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Exportar CSV / Excel</span>
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-2.5 mb-4">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por setor, cargo, hash ou data..."
            className="w-full pl-9 pr-3.5 py-2 rounded-xl bg-slate-950/80 border border-white/10 text-white text-xs placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
          />
        </div>

        {sectors.length > 0 && (
          <div className="flex items-center gap-1.5 w-full sm:w-auto">
            <Filter className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <select
              value={selectedSector}
              onChange={(e) => setSelectedSector(e.target.value)}
              className="w-full sm:w-auto px-3 py-2 rounded-xl bg-slate-950/80 border border-white/10 text-white text-xs focus:border-cyan-400 focus:outline-none cursor-pointer"
            >
              <option value="all">Todos os Setores ({evaluations.length})</option>
              {sectors.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Evaluations Table */}
      {filtered.length > 0 ? (
        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-900/90 text-slate-400 border-b border-white/10 text-[10px] uppercase font-mono tracking-wider">
                <th className="p-3">Data / Hora</th>
                <th className="p-3">Hash Verificação</th>
                <th className="p-3">IP (Sigilo LGPD)</th>
                <th className="p-3">Setor & Cargo</th>
                <th className="p-3 text-center">Sincronia</th>
                <th className="p-3 text-center">Carga Mental</th>
                <th className="p-3 text-center">Classificação GRO</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="p-3 font-mono text-slate-300 whitespace-nowrap">
                    <span className="text-white font-bold block">{item.dateFormatted}</span>
                    <span className="text-[10px] text-slate-500">{item.timeFormatted}</span>
                  </td>

                  <td className="p-3 font-mono text-[11px] text-cyan-300 whitespace-nowrap">
                    <span className="px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20">
                      {item.verification_hash}
                    </span>
                  </td>

                  <td className="p-3 font-mono text-[11px] text-slate-400 whitespace-nowrap">
                    {item.client_ip_masked}
                  </td>

                  <td className="p-3 text-slate-200">
                    <strong className="text-white block">{item.sector}</strong>
                    <span className="text-[10.5px] text-slate-400 block">{item.experience}</span>
                  </td>

                  <td className="p-3 text-center font-mono font-bold text-sm whitespace-nowrap">
                    <span className={item.synchrony_index >= 70 ? 'text-emerald-400' : item.synchrony_index >= 50 ? 'text-cyan-300' : 'text-rose-400'}>
                      {item.synchrony_index}%
                    </span>
                  </td>

                  <td className="p-3 text-center font-mono text-xs whitespace-nowrap">
                    <span className={item.pilar_a_pct >= 70 ? 'text-rose-400 font-bold' : 'text-slate-300'}>
                      {item.pilar_a_pct}%
                    </span>
                  </td>

                  <td className="p-3 text-center whitespace-nowrap">
                    <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${getRiskBadge(item.risk_level)}`}>
                      {item.risk_level}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        /* Empty State */
        <div className="py-12 px-4 text-center rounded-xl bg-white/[0.01] border border-white/5 space-y-2">
          <FileSpreadsheet className="w-8 h-8 text-slate-500 mx-auto animate-pulse" />
          <h5 className="text-sm font-bold text-white">Nenhuma avaliação encontrada</h5>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            {evaluations.length === 0 
              ? 'A base corporativa foi iniciada hoje em modo Real. Conforme os colaboradores realizarem a autoavaliação, os registros oficiais aparecerão aqui.'
              : 'Nenhum resultado corresponde aos filtros de busca aplicados.'}
          </p>
        </div>
      )}
    </div>
  );
}
