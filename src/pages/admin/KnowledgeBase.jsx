import { useState } from "react";
import { Database, Plus, RefreshCw, FileText } from "lucide-react";
import SectionHeader from "../../components/SectionHeader";
import { Badge } from "../../components/Bits";
import { knowledgeBaseDocs } from "../../lib/mockData";

export default function KnowledgeBase() {
  const [docs] = useState(knowledgeBaseDocs);

  return (
    <div>
      <SectionHeader
        eyebrow="RAG pipeline"
        title="Knowledge Base"
        description="The curated document store MediMind AI's assistant retrieves from to ground its answers."
        action={
          <button className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-fuchsia-700 px-5 py-2.5 rounded-full shadow-lg shadow-violet-700/25">
            <Plus size={15} /> Add Document
          </button>
        }
      />

      <div className="grid sm:grid-cols-3 gap-4 mb-5">
        <div className="card-shell p-5"><p className="text-2xl font-display font-semibold">{docs.length}</p><p className="text-xs text-slate-400 mt-1">Source documents</p></div>
        <div className="card-shell p-5"><p className="text-2xl font-display font-semibold">2,156</p><p className="text-xs text-slate-400 mt-1">Embedded chunks</p></div>
        <div className="card-shell p-5 flex items-center justify-between">
          <div><p className="text-2xl font-display font-semibold text-emerald-600">Live</p><p className="text-xs text-slate-400 mt-1">Vector index status</p></div>
          <button className="h-9 w-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:text-violet-600"><RefreshCw size={15} /></button>
        </div>
      </div>

      <div className="card-shell overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs font-semibold text-slate-400 border-b border-slate-100">
              <th className="px-5 py-3.5">Document</th><th className="px-5 py-3.5">Chunks</th><th className="px-5 py-3.5">Status</th>
            </tr>
          </thead>
          <tbody>
            {docs.map(d => (
              <tr key={d.id} className="border-b border-slate-50 hover:bg-slate-50/60">
                <td className="px-5 py-3.5 font-medium text-ink flex items-center gap-2"><FileText size={14} className="text-violet-400"/>{d.title}</td>
                <td className="px-5 py-3.5 text-slate-500">{d.chunks}</td>
                <td className="px-5 py-3.5"><Badge tone={d.status === "Indexed" ? "good" : "info"}>{d.status}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
