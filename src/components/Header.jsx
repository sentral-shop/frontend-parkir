import { motion } from 'framer-motion';
import { Car, Activity, ServerCrash, Database, Cpu, GraduationCap, Clock } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Header({ serverStatus }) {
  const [simulatedTime, setSimulatedTime] = useState(new Date());

  // Membuat Jam Simulasi: 1 detik di dunia nyata = 1 menit di simulasi jam ini
  useEffect(() => {
    const timer = setInterval(() => {
      setSimulatedTime(prev => new Date(prev.getTime() + 60000)); // Tambah 1 menit setiap detik
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 bg-white p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100"
    >
      <div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-800 flex items-center gap-3 tracking-tight">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl shadow-inner">
            <Car size={32} />
          </div>
          Smart Parking Hub
        </h1>
        
        {/* Identitas Kelompok */}
        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm font-medium text-slate-500">
          <span className="flex items-center gap-1 bg-slate-100 px-3 py-1 rounded-lg">
            <GraduationCap size={16} className="text-blue-500"/> STMIK IKMI CIREBON
          </span>
          <span className="bg-slate-100 px-3 py-1 rounded-lg">Kelompok 1</span>
          <span className="bg-slate-100 px-3 py-1 rounded-lg">TI KIP P3 2024</span>
          <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-lg flex items-center gap-1">
            <Activity size={16}/> IoT Project
          </span>
        </div>
      </div>

      <div className="flex flex-col items-end gap-3 w-full lg:w-auto">
        {/* Jam Simulasi */}
        <div className="flex items-center gap-2 bg-slate-800 text-white px-4 py-2 rounded-xl shadow-lg w-full justify-center lg:w-auto">
          <Clock size={16} className="text-emerald-400 animate-pulse" />
          <span className="font-mono font-bold text-lg">
            {simulatedTime.toLocaleTimeString('id-ID', { hour: '2-digit', minute:'2-digit' })}
          </span>
          <span className="text-xs text-slate-400 font-medium ml-1">Waktu Simulasi</span>
        </div>

        {/* Indikator Status 3 Pilar */}
        <div className="flex flex-wrap items-center justify-end gap-2">
          <StatusBadge icon={<ServerCrash size={12} />} label="API" status={serverStatus} />
          <StatusBadge icon={<Database size={12} />} label="DB" status={serverStatus} />
          <StatusBadge icon={<Cpu size={12} />} label="Hardware" status={serverStatus === 'online' ? 'standby' : 'error'} />
        </div>
      </div>
    </motion.div>
  );
}

function StatusBadge({ icon, label, status }) {
  const statusStyles = {
    online: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    standby: 'bg-blue-50 text-blue-600 border-blue-200',
    connecting: 'bg-amber-50 text-amber-600 border-amber-200',
    error: 'bg-red-50 text-red-600 border-red-200',
  };
  const dotColors = {
    online: 'bg-emerald-500', standby: 'bg-blue-500', connecting: 'bg-amber-500 animate-bounce', error: 'bg-red-500',
  };

  return (
    <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-[10px] font-bold uppercase tracking-wider ${statusStyles[status]}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${dotColors[status]}`}></span>
      <span className="opacity-70">{icon}</span>
      {label}
    </div>
  );
}