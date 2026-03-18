import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Info, 
  Heart, 
  HelpCircle, 
  ChevronRight,
  Github,
  Instagram,
  MessageCircle,
  Globe,
  Coffee,
  User,
  Lock,
  Unlock,
  Copy,
  Check,
  Smartphone
} from 'lucide-react';

interface SidebarOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

type MenuSection = 'main' | 'about' | 'thanks' | 'support';

export const SidebarOverlay: React.FC<SidebarOverlayProps> = ({ isOpen, onClose }) => {
  const [activeSection, setActiveSection] = useState<MenuSection>('main');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [customNominal, setCustomNominal] = useState('');
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText('081329466856');
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const menuItems = [
    { id: 'about', label: 'Tentang Aplikasi', icon: <Info className="w-5 h-5" />, color: 'text-blue-400', desc: 'Informasi detail tentang aplikasi ini' },
    { id: 'thanks', label: 'Thanks To', icon: <Heart className="w-5 h-5" />, color: 'text-pink-400', desc: 'Apresiasi untuk alat & teknologi pendukung' },
  ];

  const renderContent = () => {
    switch (activeSection) {
      case 'about':
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <button 
              onClick={() => setActiveSection('main')}
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-4 text-xs"
            >
              <ChevronRight className="w-4 h-4 rotate-180" />
              <span>Kembali</span>
            </button>
            <h3 className="text-xl font-bold text-white">Tentang Aplikasi</h3>
            <div className="space-y-4 text-gray-400 text-sm leading-relaxed">
              <p>
                <span className="text-blue-400 font-bold">Infographic Design Tools</span> adalah alat profesional yang dirancang untuk membantu desainer, pemasar, dan pembuat konten dalam merancang prompt AI yang sangat detail untuk pembuatan infografis.
              </p>
              <p>
                Dengan sistem berbasis modul, Anda dapat menentukan setiap aspek visual mulai dari gaya arsitektur, elemen visual, hingga palet warna dengan presisi tinggi.
              </p>
              <div className="bg-gray-800/30 p-4 rounded-xl border border-gray-700/50">
                <h4 className="font-bold text-gray-200 mb-2 text-sm">Versi 2.0.0</h4>
                <ul className="list-disc list-inside space-y-1 text-xs text-gray-400">
                  <li>Peningkatan Analisis Kompleks</li>
                  <li>Integrasi Galeri Inspirasi</li>
                  <li>Sistem Section Dinamis</li>
                  <li>Optimasi Prompt untuk Midjourney & DALL-E</li>
                </ul>
              </div>
            </div>
          </div>
        );
      case 'thanks':
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <button 
              onClick={() => setActiveSection('main')}
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-4 text-xs"
            >
              <ChevronRight className="w-4 h-4 rotate-180" />
              <span>Kembali</span>
            </button>
            <h3 className="text-xl font-bold text-white">Thanks To</h3>
            <div className="space-y-4">
              <p className="text-gray-400 text-sm">Aplikasi ini tidak akan terwujud tanpa dukungan dan inspirasi dari:</p>
              <div className="grid gap-3">
                {[
                  { name: 'Google Gemini', role: 'AI Intelligence', desc: 'Kekuatan pemrosesan bahasa alami.' },
                  { name: 'Lucide React', role: 'Iconography', desc: 'Set ikon yang indah & konsisten.' },
                  { name: 'Tailwind CSS', role: 'Styling Framework', desc: 'Desain UI cepat & responsif.' },
                  { name: 'Framer Motion', role: 'Animations', desc: 'Interaksi yang halus & hidup.' }
                ].map((item, i) => (
                  <div key={i} className="bg-gray-800/20 p-3 rounded-lg border border-gray-700/30">
                    <h4 className="font-bold text-blue-400 text-sm">{item.name}</h4>
                    <p className="text-[10px] text-gray-500 mb-1">{item.role}</p>
                    <p className="text-xs text-gray-400">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      default:
        return (
          <div className="space-y-6">
            <div className="grid gap-3">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id as MenuSection)}
                  className="w-full flex items-center justify-between p-4 bg-gray-800/30 rounded-xl border border-gray-700/50 hover:border-blue-500/50 hover:bg-gray-800/50 transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-2.5 bg-gray-900 rounded-lg ${item.color} group-hover:scale-105 transition-transform`}>
                      {item.icon}
                    </div>
                    <div className="text-left">
                      <span className="block text-sm font-bold text-gray-200">{item.label}</span>
                      <span className="text-[10px] text-gray-500">{item.desc}</span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-white transition-colors" />
                </button>
              ))}
            </div>
          </div>
        );
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed inset-0 z-[200] bg-gray-950 flex flex-col text-gray-300"
        >
          {/* Header - Styled like StatisticsModal */}
          <header className="bg-gray-900 border-b border-gray-800 p-4 shadow-lg sticky top-0 z-10">
            <div className="max-w-2xl mx-auto flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-500/20 rounded-lg">
                  <Info className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white">Tentang Kami</h2>
                  <p className="text-[10px] text-gray-400">Informasi & Detail Aplikasi</p>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="px-4 py-1.5 bg-gray-800 hover:bg-gray-700 rounded-lg text-gray-200 text-xs font-medium transition-colors border border-gray-700 shadow-sm"
              >
                Tutup
              </button>
            </div>
          </header>

          {/* Content */}
          <main className="flex-1 overflow-y-auto p-4 sm:p-8 scrollbar-thin scrollbar-thumb-gray-800 scrollbar-track-transparent">
            <div className="max-w-2xl mx-auto">
              {renderContent()}
            </div>
          </main>

          {/* Footer */}
          <footer className="bg-gray-900 border-t border-gray-800 py-6">
            <div className="max-w-2xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
              <p className="text-gray-500 text-[10px] font-bold animate-pulse">
                Copyright © 2026 R_besar.id | All rights reserved.
              </p>
              <div className="flex gap-4">
                <a href="#" className="text-[10px] text-gray-500 hover:text-white transition-colors font-medium">Privacy Policy</a>
                <a href="#" className="text-[10px] text-gray-500 hover:text-white transition-colors font-medium">Terms of Service</a>
              </div>
            </div>
          </footer>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
