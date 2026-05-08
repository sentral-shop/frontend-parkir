import { motion, AnimatePresence } from 'framer-motion';
import { X, Car, MapPin } from 'lucide-react';

export default function TicketModal({ ticket, onClose, hitungTarif }) {
  if (!ticket) return null;

  const tarif = hitungTarif(ticket.waktu_masuk, ticket.waktu_keluar);
  // URL untuk generate QR Code secara otomatis berdasarkan ID tiket
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${ticket.id}`;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0"
          onClick={onClose}
        ></motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9, rotateX: 20 }}
          animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: "spring", bounce: 0.4 }}
          className="relative w-full max-w-sm bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 transform-gpu hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] transition-all duration-300"
        >
          {/* Aksen atas kartu */}
          <div className="h-4 w-full bg-blue-600"></div>
          
          <button onClick={onClose} className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 bg-slate-100 rounded-full p-1">
            <X size={20} />
          </button>

          <div className="p-8 text-center">
            <div className="inline-flex p-3 bg-blue-50 text-blue-600 rounded-2xl mb-4">
              <Car size={32} />
            </div>
            
            <h2 className="text-2xl font-extrabold text-slate-800">E-TICKET PARKIR</h2>
            <p className="text-sm font-medium text-slate-500 mb-6 flex items-center justify-center gap-1">
              <MapPin size={14}/> STMIK IKMI CIREBON
            </p>

            <div className="py-6 border-y border-dashed border-slate-300 flex flex-col items-center justify-center gap-4">
              <img src={qrCodeUrl} alt="QR Code Tiket" className="w-32 h-32 rounded-lg" />
              <div>
                <p className="text-xs text-slate-400 uppercase tracking-widest mb-1">Plat Nomor</p>
                <p className="text-3xl font-black text-slate-800 tracking-wider bg-slate-100 px-4 py-1 rounded-lg border border-slate-200">
                  {ticket.plat_nomor}
                </p>
              </div>
            </div>

            <div className="mt-6 text-left space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500">Waktu Masuk</span>
                <span className="font-semibold text-slate-700">
                  {new Date(ticket.waktu_masuk).toLocaleTimeString('id-ID', { hour: '2-digit', minute:'2-digit' })}
                </span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500">Status</span>
                <span className={`font-bold ${ticket.status === 'Masuk' ? 'text-blue-600' : 'text-emerald-600'}`}>
                  {ticket.status === 'Masuk' ? 'SEDANG PARKIR' : 'SELESAI'}
                </span>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-100 bg-slate-50 -mx-8 -mb-8 p-8">
              <p className="text-xs text-slate-500 uppercase tracking-widest mb-1">Total Tagihan (Simulasi)</p>
              <p className="text-4xl font-black text-blue-600">
                Rp {tarif.toLocaleString('id-ID')}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}