import { motion, AnimatePresence } from 'framer-motion';
import { Car, DoorOpen, Receipt } from 'lucide-react';

export default function TableLogs({ logs, serverStatus, hitungTarif, loadingId, onBukaGerbang, onViewTicket }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
      className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 overflow-hidden"
    >
      <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center bg-slate-50/50 gap-2">
        <h2 className="font-bold text-slate-700 text-lg flex items-center gap-2">
          <Car size={20} className="text-blue-500" /> Log Kendaraan Real-time
        </h2>
        <div className="text-sm font-medium px-3 py-1 bg-amber-100 text-amber-700 rounded-lg border border-amber-200">
          *Simulasi: 1 Menit Nyata = 1 Jam Tarif
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[800px]">
          <thead>
            <tr className="bg-white text-slate-500 text-xs uppercase tracking-widest border-b border-slate-100">
              <th className="p-5 font-semibold">Plat Nomor</th>
              <th className="p-5 font-semibold">Waktu Masuk</th>
              <th className="p-5 font-semibold">Tarif</th>
              <th className="p-5 font-semibold text-center">Status</th>
              <th className="p-5 font-semibold text-center">Tindakan</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            <AnimatePresence>
              {logs.map((log) => (
                <motion.tr 
                  key={log.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, scale: 0.9 }}
                  className="hover:bg-slate-50/80 transition-colors group cursor-pointer"
                >
                  <td className="p-5" onClick={() => onViewTicket(log)}>
                    <span className="font-mono text-lg font-extrabold text-slate-700 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200 group-hover:border-blue-300 transition-colors">
                      {log.plat_nomor}
                    </span>
                  </td>
                  
                  <td className="p-5" onClick={() => onViewTicket(log)}>
                    <div className="text-slate-600 text-sm font-medium">
                      {new Date(log.waktu_masuk).toLocaleTimeString('id-ID', { hour: '2-digit', minute:'2-digit', second:'2-digit' })}
                    </div>
                  </td>

                  <td className="p-5" onClick={() => onViewTicket(log)}>
                    <div className={`font-bold text-lg ${log.status === 'Masuk' ? 'text-blue-600' : 'text-emerald-600'}`}>
                      Rp {hitungTarif(log.waktu_masuk, log.waktu_keluar).toLocaleString('id-ID')}
                    </div>
                  </td>
                  
                  <td className="p-5 text-center" onClick={() => onViewTicket(log)}>
                    {log.status === 'Masuk' ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-full text-xs font-bold border border-blue-200">
                        <span className="h-2 w-2 rounded-full bg-blue-500 animate-pulse"></span> PARKIR
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-600 rounded-full text-xs font-bold border border-emerald-200">
                        SELESAI
                      </span>
                    )}
                  </td>
                  
                  <td className="p-5 flex justify-center gap-2">
                    <button onClick={() => onViewTicket(log)} className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Lihat Tiket">
                      <Receipt size={20} />
                    </button>

                    {log.status === 'Masuk' ? (
                      <button
                        onClick={(e) => { e.stopPropagation(); onBukaGerbang(log.id); }}
                        disabled={loadingId === log.id}
                        className="flex items-center justify-center gap-2 w-full max-w-[140px] bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-xl font-bold text-xs shadow-md shadow-blue-600/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed group-hover:scale-105"
                      >
                        {loadingId === log.id ? <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : <><DoorOpen size={14} /> BUKA GERBANG</>}
                      </button>
                    ) : (
                      <span className="text-slate-400 text-xs font-medium bg-slate-50 px-3 py-2 rounded-xl border border-slate-100 flex items-center justify-center w-full max-w-[140px]">Gate Closed</span>
                    )}
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
        
        {logs.length === 0 && serverStatus !== 'connecting' && (
          <div className="p-16 text-center flex flex-col items-center justify-center gap-3">
            <div className="p-6 bg-slate-50 rounded-full mb-2"><Car size={48} className="text-slate-300" /></div>
            <p className="text-lg font-medium text-slate-500">Belum ada data kendaraan terekam</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}