import React, { useState } from 'react';
import { Sparkles, User, Lock, Unlock, Copy, Check, Smartphone, Github, Instagram, MessageCircle, Globe } from 'lucide-react';

interface SupportProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Support: React.FC<SupportProps> = ({ isOpen, onClose }) => {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [customNominal, setCustomNominal] = useState('');
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText('081329466856');
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-gray-950 animate-in fade-in duration-300">
      {/* Header */}
      <header className="bg-gray-900 border-b border-gray-800 p-4 shadow-lg sticky top-0 z-10">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500/20 rounded-lg">
              <Sparkles className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Support</h2>
              <p className="text-[10px] sm:text-xs text-gray-400">Dukung pengembangan dan pemeliharaan aplikasi ini</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="px-6 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-gray-200 text-sm font-medium transition-colors border border-gray-700 ml-4 shadow-sm"
          >
            Tutup
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto bg-gray-950 p-4 sm:p-8">
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Panel Developer */}
          <div className="flex items-center justify-between py-2 px-4 bg-transparent border border-yellow-500/50 rounded-xl">
            <div className="flex items-center gap-3 text-yellow-500 font-bold">
              <User className="w-5 h-5" />
              <span>Support Developer</span>
            </div>
            <button 
              onClick={() => setIsUnlocked(!isUnlocked)}
              className={`flex items-center justify-center gap-2 w-24 py-1.5 text-white text-sm font-bold rounded-lg transition-colors ${
                isUnlocked ? 'bg-red-500 hover:bg-red-600' : 'bg-emerald-500 hover:bg-emerald-600'
              }`}
            >
              {isUnlocked ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
              {isUnlocked ? 'Tutup' : 'Buka'}
            </button>
          </div>

          <p className="text-gray-300 text-sm text-center leading-relaxed px-4">
            Kontribusi Anda memungkinkan kami untuk terus mengembangkan dan memelihara aplikasi ini. Setiap bentuk support, sekecil apa pun, sangat berarti bagi keberlanjutan layanan. Jazakumullah khairan...! 🙏
          </p>

          <div className="flex flex-col items-center gap-2 py-4 w-full">
            <img src="https://upload.wikimedia.org/wikipedia/commons/7/72/Logo_dana_blue.svg" alt="Logo DANA" className="h-8 mb-2" />
            <div className="flex flex-row items-center justify-between w-full gap-2">
              <div className="flex-1 flex items-center justify-center gap-2 text-white font-bold tracking-widest text-sm border border-blue-500/50 bg-blue-500/10 rounded-xl px-2 py-3">
                <User className="w-4 h-4 text-blue-400" />
                <p className="truncate">ROJUDIN</p>
              </div>
              <div className="flex-1 flex items-center justify-center gap-2 text-white font-bold tracking-widest text-sm border border-blue-500/50 bg-blue-500/10 rounded-xl px-2 py-3">
                <Smartphone className="w-4 h-4 text-blue-400" />
                <p className="truncate">081329466856</p>
              </div>
            </div>
          </div>

          {isUnlocked ? (
            <div className="p-4 bg-transparent border border-emerald-500/50 rounded-xl space-y-4">
              <div className="flex items-center justify-center gap-2 text-emerald-400 font-bold mb-2">
                <Unlock className="w-4 h-4" />
                <span>Akses Support Dibuka</span>
              </div>
              
              <div className="grid grid-cols-3 gap-2">
                <button className="py-2 px-1 bg-gray-800/50 hover:bg-emerald-500/20 border border-gray-700 hover:border-emerald-500/50 rounded-lg text-white text-xs font-bold transition-colors">
                  Rp. 50.000
                </button>
                <button className="py-2 px-1 bg-gray-800/50 hover:bg-emerald-500/20 border border-gray-700 hover:border-emerald-500/50 rounded-lg text-white text-xs font-bold transition-colors">
                  Rp. 75.000
                </button>
                <button className="py-2 px-1 bg-gray-800/50 hover:bg-emerald-500/20 border border-gray-700 hover:border-emerald-500/50 rounded-lg text-white text-xs font-bold transition-colors">
                  Rp. 100.000
                </button>
              </div>
              
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs font-bold">Rp.</span>
                <input 
                  type="number" 
                  placeholder=""
                  value={customNominal}
                  onChange={(e) => setCustomNominal(e.target.value)}
                  className="w-full bg-gray-800/50 border border-gray-700 focus:border-emerald-500/50 rounded-lg py-2 pl-10 pr-4 text-white text-sm focus:outline-none transition-colors"
                />
              </div>

              <div className="flex gap-2">
                <button 
                  onClick={() => window.open('https://link.dana.id/', '_blank')}
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-lg transition-colors"
                >
                  Transfer
                </button>
                <button 
                  onClick={handleCopy}
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-lg transition-colors"
                >
                  {isCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {isCopied ? 'Tersalin!' : 'Copy Nomor'}
                </button>
              </div>
            </div>
          ) : (
            <div className="p-4 bg-transparent border border-red-500/50 rounded-xl text-center space-y-2">
              <div className="flex items-center justify-center gap-2 text-red-400 font-bold">
                <Lock className="w-4 h-4" />
                <span>Akses Support Ditutup</span>
              </div>
              <p className="text-red-400/80 text-xs leading-relaxed">
                Untuk saat ini, fitur support langsung ke developer sedang ditutup.
              </p>
            </div>
          )}

          <div className="grid grid-cols-4 gap-2">
            <a href="#" className="flex flex-col items-center gap-2 p-3 bg-gray-800/20 rounded-xl border border-gray-700/30 hover:bg-gray-800 transition-colors">
              <Github className="w-5 h-5 text-gray-400" />
              <span className="text-[9px] text-gray-500">Github</span>
            </a>
            <a href="#" className="flex flex-col items-center gap-2 p-3 bg-gray-800/20 rounded-xl border border-gray-700/30 hover:bg-gray-800 transition-colors">
              <Instagram className="w-5 h-5 text-pink-500" />
              <span className="text-[9px] text-gray-500">Instagram</span>
            </a>
            <a href="#" className="flex flex-col items-center gap-2 p-3 bg-gray-800/20 rounded-xl border border-gray-700/30 hover:bg-gray-800 transition-colors">
              <MessageCircle className="w-5 h-5 text-green-500" />
              <span className="text-[9px] text-gray-500">WhatsApp</span>
            </a>
            <a href="#" className="flex flex-col items-center gap-2 p-3 bg-gray-800/20 rounded-xl border border-gray-700/30 hover:bg-gray-800 transition-colors">
              <Globe className="w-5 h-5 text-purple-400" />
              <span className="text-[9px] text-gray-500">Website</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
