import { motion } from 'framer-motion';

export default function StatCards({ title, value, subtitle, icon, color }) {
  const colorMap = {
    blue: 'bg-blue-50 text-blue-600',
    emerald: 'bg-emerald-50 text-emerald-600',
    purple: 'bg-purple-50 text-purple-600',
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white border border-slate-100 rounded-3xl p-6 shadow-[0_4px_20px_rgb(0,0,0,0.02)] flex items-start gap-5 hover:shadow-lg transition-shadow duration-300"
    >
      <div className={`p-4 rounded-2xl ${colorMap[color]}`}>
        {icon}
      </div>
      <div>
        <p className="text-slate-500 text-sm font-semibold">{title}</p>
        <p className="text-3xl font-extrabold text-slate-800 mt-1 tracking-tight">{value}</p>
        <p className="text-slate-400 text-xs mt-1 font-medium">{subtitle}</p>
      </div>
    </motion.div>
  );
}