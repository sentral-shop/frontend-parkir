import { useEffect, useState } from 'react';
import { Clock, ShieldCheck, Wallet } from 'lucide-react';

// Import komponen yang sudah kita pisah
import Header from './components/Header';
import StatCards from './components/StatCards';
import TableLogs from './components/TableLogs';
import TicketModal from './components/TicketModal';

function App() {
  const [logs, setLogs] = useState([]);
  const [loadingId, setLoadingId] = useState(null);
  const [serverStatus, setServerStatus] = useState('connecting');
  const [waktuSekarang, setWaktuSekarang] = useState(Date.now());
  const [selectedTicket, setSelectedTicket] = useState(null); // State untuk Popup Modal

  const API_URL = 'https://smart-parking-backend-alpha.vercel.app/api';

  const fetchLogs = async () => {
    try {
      const res = await fetch(`${API_URL}/logs`);
      if (!res.ok) throw new Error('Network error');
      setLogs(await res.json());
      setServerStatus('online');
    } catch {
      setServerStatus('error');
    }
  };

  useEffect(() => {
    fetchLogs();
    const interval = setInterval(fetchLogs, 3000); 
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setWaktuSekarang(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleBukaGerbang = async (id) => {
    setLoadingId(id);
    try {
      await fetch(`${API_URL}/keluar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });
      fetchLogs(); 
    } catch (error) {
      console.error(error);
    }
    setLoadingId(null);
  };

  const hitungTarif = (waktuMasuk, waktuKeluar) => {
    const waktuAwal = new Date(waktuMasuk).getTime();
    const waktuAkhir = waktuKeluar ? new Date(waktuKeluar).getTime() : waktuSekarang;
    const selisihMenit = Math.floor((waktuAkhir - waktuAwal) / 60000);
    return selisihMenit > 0 ? 2000 + (selisihMenit * 1000) : 2000;
  };

  const mobilDiDalam = logs.filter(log => log.status === 'Masuk').length;
  const pendapatanTotal = logs
    .filter(log => log.status !== 'Masuk')
    .reduce((total, log) => total + hitungTarif(log.waktu_masuk, log.waktu_keluar), 0);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 p-4 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8 relative">
        
        <Header serverStatus={serverStatus} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCards title="Kendaraan Parkir" value={mobilDiDalam} subtitle="Saat ini di dalam area" icon={<Clock size={28}/>} color="blue" />
          <StatCards title="Total Transaksi" value={logs.length} subtitle="Sejak sistem aktif" icon={<ShieldCheck size={28}/>} color="emerald" />
          <StatCards title="Estimasi Pendapatan" value={`Rp ${pendapatanTotal.toLocaleString('id-ID')}`} subtitle="Dari kendaraan yang keluar" icon={<Wallet size={28}/>} color="purple" />
        </div>

        <TableLogs 
          logs={logs} 
          serverStatus={serverStatus} 
          hitungTarif={hitungTarif} 
          loadingId={loadingId} 
          onBukaGerbang={handleBukaGerbang}
          onViewTicket={(ticket) => setSelectedTicket(ticket)} // Buka modal saat di-klik
        />

        {/* Modal Popup Kartu Parkir */}
        <TicketModal 
          ticket={selectedTicket} 
          onClose={() => setSelectedTicket(null)} 
          hitungTarif={hitungTarif}
        />

      </div>
    </div>
  );
}

export default App;