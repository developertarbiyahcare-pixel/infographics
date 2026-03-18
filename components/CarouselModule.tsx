import React, { useState, useRef, useEffect } from 'react';
import { Layers, Lock, Shield, Star, Sparkles, Copy, Check, LayoutGrid, Wand2, ChevronDown, ChevronUp, Cpu, Image as ImageIcon, Type as TypeIcon } from 'lucide-react';
import { Input, Textarea, Select, Button } from './FormControls';
import { GoogleGenAI, Type } from "@google/genai";

interface CarouselData {
  topic: string;
  visual_style: string;
  aspect_ratio: string;
  font_type: string;
}

const INITIAL_CAROUSEL_DATA: CarouselData = {
  topic: '',
  visual_style: '3D Realistis',
  aspect_ratio: '4:5',
  font_type: 'Bold & Modern (Montserrat/Poppins)'
};

interface CarouselResult {
  slideNumber: number;
  type: 'title' | 'content' | 'cta';
  imagePrompt: string;
  textOverlay: string;
}

const VISUAL_STYLES = [
  { value: '3D Realistis', label: '3D Realistis (Blender/Unreal Engine)' },
  { value: 'Minimalis & Elegan', label: 'Minimalis & Elegan' },
  { value: 'Corporate Professional', label: 'Corporate Professional' },
  { value: 'Flat Illustration', label: 'Flat Illustration (Vector)' },
  { value: 'Watercolor / Artistic', label: 'Watercolor / Artistic' },
  { value: 'Cinematic Photography', label: 'Cinematic Photography' }
];

const FONT_TYPES = [
  { value: 'Bold & Modern (Montserrat/Poppins)', label: 'Bold & Modern' },
  { value: 'Elegant Serif (Playfair/Merriweather)', label: 'Elegant Serif' },
  { value: 'Playful & Casual (Comic/Rounded)', label: 'Playful & Casual' },
  { value: 'Classic & Clean (Helvetica/Arial)', label: 'Classic & Clean' },
  { value: 'Handwritten / Script', label: 'Handwritten / Script' }
];

const ASPECT_RATIOS = [
  { value: '1:1', label: '1:1 (Square)' },
  { value: '4:5', label: '4:5 (Portrait)' }
];

interface CarouselModuleProps {
  onOpenSupport: () => void;
}

export const CarouselModule: React.FC<CarouselModuleProps> = ({ onOpenSupport }) => {
  const [data, setData] = useState<CarouselData>(INITIAL_CAROUSEL_DATA);
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<CarouselResult[] | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<string | null>(null);
  
  const [isStyleOpen, setIsStyleOpen] = useState(false);
  const [isAspectRatioOpen, setIsAspectRatioOpen] = useState(false);
  const [isFontOpen, setIsFontOpen] = useState(false);
  
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  
  const styleRef = useRef<HTMLDivElement>(null);
  const aspectRatioRef = useRef<HTMLDivElement>(null);
  const fontRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (styleRef.current && !styleRef.current.contains(event.target as Node)) setIsStyleOpen(false);
      if (aspectRatioRef.current && !aspectRatioRef.current.contains(event.target as Node)) setIsAspectRatioOpen(false);
      if (fontRef.current && !fontRef.current.contains(event.target as Node)) setIsFontOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(id);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleCopyAll = () => {
    if (!result) return;
    const allText = result.map(res => 
      `Slide ${res.slideNumber} (${res.type.toUpperCase()})\n` +
      `Text Overlay: ${res.textOverlay}\n` +
      `Image Prompt: ${res.imagePrompt}`
    ).join('\n\n');
    navigator.clipboard.writeText(allText);
    setCopiedIndex('all');
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'Rojudin' && password === '024434') {
      setIsLoggedIn(true);
      setLoginError('');
    } else {
      setLoginError('Username atau Password salah.');
    }
  };

  const generateCarousel = async () => {
    if (!data.topic) {
        alert("Mohon isi topik carousel Anda terlebih dahulu.");
        return;
    }

    setIsGenerating(true);
    
    try {
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            throw new Error("API Key tidak ditemukan. Mohon hubungi administrator.");
        }
        const ai = new GoogleGenAI({ apiKey });
        
        let promptText = `
            You are an expert Instagram Carousel Designer, Copywriter, and Information Architect.
            Your task is to generate a 7-slide Instagram carousel prompt package based on the given topic.
            
            STRUCTURE & CONTENT DEPTH:
            - Slide 1: Title (Catchy hook, main title, and a brief intriguing subtitle).
            - Slide 2-6: Content/Material. THESE MUST BE HIGHLY DETAILED AND IN-DEPTH. Do not just provide a title. Provide complex explanations, data points, or step-by-step breakdowns. Think of it like a detailed infographic split into carousel slides. Each slide MUST have a sub-heading and a comprehensive explanatory paragraph or multiple bullet points. The content must be deep, educational, and thoroughly explain the topic.
            - Slide 7: CTA (Call to Action). Must encourage engagement (Save, Share, Like/Love) and include specific footer branding.
            
            STRICT OUTPUT FORMAT:
            Return a JSON array of exactly 7 objects.
            
            JSON Structure:
            [
              {
                "slideNumber": 1,
                "type": "title",
                "imagePrompt": "Highly detailed image generation prompt for Midjourney v6/DALL-E 3 describing the background/visuals. Must match the visual style perfectly. Include typography instructions if applicable.",
                "textOverlay": "The actual text to be written on the slide (in Indonesian)"
              },
              ...
            ]
            
            CONTENT RULES:
            - Topic: ${data.topic}
            - Visual Style: ${data.visual_style}. The image prompts must reflect this style strongly (e.g., if 3D Realistis, describe isometric 3D scenes, detailed textures, etc., similar to high-end infographics).
            - Aspect Ratio: ${data.aspect_ratio} (Include --ar ${data.aspect_ratio} in the image prompts)
            - Font Type Preference: ${data.font_type} (Mention this typography style in the image prompt to guide the AI generator's text rendering).
            - The textOverlay MUST be in Indonesian, highly informative, deep, and structured (suitable for an educational Instagram carousel).
            - The imagePrompt MUST be in English, highly detailed, photorealistic (if 3D/Cinematic), and specify the visual style requested. Use professional prompt engineering terms (e.g., 8k, highly detailed, masterpiece, volumetric lighting, isometric view if applicable). Instruct the AI to render complex visual elements like charts, diagrams, or detailed 3D models relevant to the text.
            - AVOID AT ALL COSTS: Cyberpunk, Futuristic, Sci-Fi, Neon-cityscapes. These are strictly forbidden.
            - Maintain visual consistency across all 7 slides.
            
            SLIDE 7 (CTA) SPECIFIC RULES:
            - The textOverlay MUST include a strong Call to Action, for example: "Simpan postingan ini agar tidak lupa!", "Bagikan ke temanmu yang butuh info ini!", "Tap 2x jika bermanfaat!".
            - The imagePrompt MUST explicitly instruct the generation of UI icons for engagement: a Heart/Love icon, a Share/Paper Plane icon, and a Save/Bookmark icon prominently displayed.
            - The textOverlay MUST include this exact footer branding at the very bottom, formatted as a single horizontal line:
              "r_besar.id   +6281329466856   Rojudin   https://lynk.id/r_besar.id"
            - The imagePrompt for Slide 7 MUST instruct the AI to render these branding elements as small, neat icons next to the text in a single row at the bottom of the image: Include an official Instagram icon next to the text "r_besar.id", an official WhatsApp icon next to the text "+6281329466856", an official Facebook icon next to the text "Rojudin", and a globe icon next to the text "https://lynk.id/r_besar.id". Do NOT write the words "Instagram", "WhatsApp", or "Facebook".
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: [{ parts: [{ text: promptText }] }],
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            slideNumber: { type: Type.INTEGER },
                            type: { type: Type.STRING },
                            imagePrompt: { type: Type.STRING },
                            textOverlay: { type: Type.STRING }
                        },
                        required: ["slideNumber", "type", "imagePrompt", "textOverlay"]
                    }
                }
            }
        });

        const jsonStr = response.text?.trim() || "[]";
        const parsedResult = JSON.parse(jsonStr);
        setResult(parsedResult);
    } catch (error: any) {
        console.error("Error generating Carousel:", error);
        alert(`Terjadi kesalahan saat generate: ${error.message || "Mohon coba lagi."}`);
    } finally {
        setIsGenerating(false);
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="max-w-md mx-auto mt-10 animate-in fade-in zoom-in duration-500">
        <div className="bg-[#0a0f1d] border border-blue-900/30 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-pink-500/10 blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-orange-500/10 blur-[100px] pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center">
            <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-pink-500/20">
              <Layers className="w-8 h-8 text-white" />
            </div>
            
            <h2 className="text-2xl font-bold text-white mb-2 text-center">Carousel Pro</h2>
            <p className="text-gray-400 text-sm text-center mb-8">
              Akses eksklusif untuk generator Carousel Instagram 7-Slide.
            </p>

            <form onSubmit={handleLogin} className="w-full space-y-6">
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-[10px] font-bold text-pink-400 uppercase tracking-widest">
                  <Cpu className="w-3 h-3" />
                  Nama Pengguna
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Nama Pengguna"
                    className="w-full bg-[#0d1425] border border-blue-900/40 rounded-xl p-3.5 text-sm text-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-500/50 transition-all placeholder-gray-600"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="flex items-center gap-2 text-[10px] font-bold text-pink-400 uppercase tracking-widest">
                  <Lock className="w-3 h-3" />
                  Password
                </label>
                <div className="relative">
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    className="w-full bg-[#0d1425] border border-blue-900/40 rounded-xl p-3.5 text-sm text-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-500/50 transition-all placeholder-gray-600"
                  />
                </div>
              </div>

              {loginError && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg flex items-start gap-2">
                  <Shield className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                  <p className="text-xs text-red-400">{loginError}</p>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-pink-600 to-orange-600 hover:from-pink-500 hover:to-orange-500 text-white rounded-xl font-bold text-sm shadow-lg shadow-pink-500/25 transition-all active:scale-[0.98]"
              >
                Akses Generator
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in duration-700">
      <div className="space-y-6">
        <div className="bg-[#0a0f1d] border border-blue-900/30 rounded-2xl shadow-xl overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-pink-500 to-orange-500" />
          
          <div className="p-5 border-b border-blue-900/30 bg-[#0d1425]/50 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-pink-500/10 rounded-lg">
                <Layers className="w-5 h-5 text-pink-400" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-gray-100">Carousel Generator</h2>
                <p className="text-[10px] text-gray-400">Buat 7-Slide Instagram Carousel</p>
              </div>
            </div>
          </div>

          <div className="p-5 space-y-5">
            <div className="space-y-2">
              <label className="block text-xs font-medium text-pink-300">Topik / Materi</label>
              <Textarea
                value={data.topic}
                onChange={(e) => setData({ ...data, topic: e.target.value })}
                placeholder="Contoh: 5 Cara Mengatur Keuangan untuk Freelancer..."
                className="h-24 bg-[#0d1425] border-blue-900/40 text-gray-200 focus:ring-pink-500 focus:border-pink-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-2 relative" ref={styleRef}>
                <label className="block text-xs font-medium text-pink-300">Gaya Visual</label>
                <div 
                  className="w-full bg-[#0d1425] border border-blue-900/40 rounded-lg p-2.5 flex justify-between items-center cursor-pointer hover:border-pink-500/50 transition-colors"
                  onClick={() => setIsStyleOpen(!isStyleOpen)}
                >
                  <span className="text-xs text-gray-200 truncate pr-2">{data.visual_style}</span>
                  <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${isStyleOpen ? 'rotate-180' : ''}`} />
                </div>
                
                {isStyleOpen && (
                  <div className="absolute z-20 top-full left-0 right-0 mt-1 bg-[#0a0f1d] border border-blue-900/50 rounded-lg shadow-xl overflow-hidden">
                    <div className="max-h-48 overflow-y-auto custom-scrollbar">
                      {VISUAL_STYLES.map((style) => (
                        <div 
                          key={style.value}
                          className={`px-3 py-2 text-xs cursor-pointer hover:bg-blue-900/30 transition-colors ${data.visual_style === style.value ? 'bg-pink-500/10 text-pink-400' : 'text-gray-300'}`}
                          onClick={() => {
                            setData({ ...data, visual_style: style.value });
                            setIsStyleOpen(false);
                          }}
                        >
                          {style.label}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-2 relative" ref={fontRef}>
                <label className="block text-xs font-medium text-pink-300">Jenis Font</label>
                <div 
                  className="w-full bg-[#0d1425] border border-blue-900/40 rounded-lg p-2.5 flex justify-between items-center cursor-pointer hover:border-pink-500/50 transition-colors"
                  onClick={() => setIsFontOpen(!isFontOpen)}
                >
                  <span className="text-xs text-gray-200 truncate pr-2">{data.font_type}</span>
                  <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${isFontOpen ? 'rotate-180' : ''}`} />
                </div>
                
                {isFontOpen && (
                  <div className="absolute z-20 top-full left-0 right-0 mt-1 bg-[#0a0f1d] border border-blue-900/50 rounded-lg shadow-xl overflow-hidden">
                    <div className="max-h-48 overflow-y-auto custom-scrollbar">
                      {FONT_TYPES.map((font) => (
                        <div 
                          key={font.value}
                          className={`px-3 py-2 text-xs cursor-pointer hover:bg-blue-900/30 transition-colors ${data.font_type === font.value ? 'bg-pink-500/10 text-pink-400' : 'text-gray-300'}`}
                          onClick={() => {
                            setData({ ...data, font_type: font.value });
                            setIsFontOpen(false);
                          }}
                        >
                          {font.label}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-2 relative" ref={aspectRatioRef}>
                <label className="block text-xs font-medium text-pink-300">Rasio Aspek</label>
                <div 
                  className="w-full bg-[#0d1425] border border-blue-900/40 rounded-lg p-2.5 flex justify-between items-center cursor-pointer hover:border-pink-500/50 transition-colors"
                  onClick={() => setIsAspectRatioOpen(!isAspectRatioOpen)}
                >
                  <span className="text-xs text-gray-200">{data.aspect_ratio}</span>
                  <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${isAspectRatioOpen ? 'rotate-180' : ''}`} />
                </div>
                
                {isAspectRatioOpen && (
                  <div className="absolute z-20 top-full left-0 right-0 mt-1 bg-[#0a0f1d] border border-blue-900/50 rounded-lg shadow-xl overflow-hidden">
                    {ASPECT_RATIOS.map((ratio) => (
                      <div 
                        key={ratio.value}
                        className={`px-3 py-2 text-xs cursor-pointer hover:bg-blue-900/30 transition-colors ${data.aspect_ratio === ratio.value ? 'bg-pink-500/10 text-pink-400' : 'text-gray-300'}`}
                        onClick={() => {
                          setData({ ...data, aspect_ratio: ratio.value });
                          setIsAspectRatioOpen(false);
                        }}
                      >
                        {ratio.label}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <Button 
              onClick={generateCarousel} 
              disabled={isGenerating || !data.topic}
              className="w-full mt-4 bg-gradient-to-r from-pink-600 to-orange-600 hover:from-pink-500 hover:to-orange-500 text-white border-0 py-3 shadow-lg shadow-pink-900/20"
            >
              {isGenerating ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Menyusun Carousel...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <Wand2 className="w-4 h-4" />
                  Generate 7-Slide Carousel
                </span>
              )}
            </Button>
          </div>
        </div>
      </div>

      <div className="lg:col-span-2">
        <div className="bg-[#0a0f1d] border border-blue-900/30 rounded-2xl shadow-xl h-full flex flex-col overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 to-pink-500" />
          
          <div className="p-4 border-b border-blue-900/30 bg-[#0d1425]/50 flex justify-between items-center">
            <h3 className="text-sm font-bold text-gray-200 flex items-center gap-2">
              <LayoutGrid className="w-4 h-4 text-pink-400" />
              Hasil Generate
            </h3>
            {result && (
              <button
                onClick={handleCopyAll}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-pink-500/10 hover:bg-pink-500/20 text-pink-400 rounded-lg text-xs font-medium transition-colors border border-pink-500/20"
              >
                {copiedIndex === 'all' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedIndex === 'all' ? 'Tersalin!' : 'Salin Semua'}
              </button>
            )}
          </div>

          <div className="flex-1 p-4 sm:p-6 overflow-y-auto custom-scrollbar">
            {isGenerating ? (
              <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center space-y-4">
                <div className="relative">
                  <div className="w-16 h-16 border-4 border-pink-500/20 border-t-pink-500 rounded-full animate-spin" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-orange-400 animate-pulse" />
                  </div>
                </div>
                <div>
                  <h4 className="text-pink-400 font-medium">Merancang Carousel...</h4>
                  <p className="text-gray-500 text-xs mt-1">Menyusun 7 slide edukatif & menarik</p>
                </div>
              </div>
            ) : result ? (
              <div className="space-y-6">
                {result.map((slide, index) => (
                  <div key={index} className="bg-[#0d1425] border border-blue-900/40 rounded-xl overflow-hidden group hover:border-pink-500/30 transition-colors">
                    <div className="bg-[#111827] px-4 py-3 border-b border-blue-900/40 flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <span className="bg-gradient-to-r from-pink-600 to-orange-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                          SLIDE {slide.slideNumber}
                        </span>
                        <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                          {slide.type === 'title' ? 'Judul Utama' : slide.type === 'cta' ? 'Call to Action' : 'Materi Konten'}
                        </span>
                      </div>
                      <button
                        onClick={() => handleCopy(`Text Overlay:\n${slide.textOverlay}\n\nImage Prompt:\n${slide.imagePrompt}`, `slide-${index}`)}
                        className="text-gray-500 hover:text-pink-400 transition-colors p-1.5"
                        title="Salin Slide Ini"
                      >
                        {copiedIndex === `slide-${index}` ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                    
                    <div className="p-4 space-y-4">
                      <div className="space-y-2">
                        <label className="flex items-center gap-1.5 text-[10px] font-bold text-orange-400 uppercase tracking-wider">
                          <LayoutGrid className="w-3 h-3" />
                          Teks pada Slide (Text Overlay)
                        </label>
                        <div className="bg-[#0a0f1d] p-3 rounded-lg border border-blue-900/20 text-sm text-gray-200 font-medium leading-relaxed">
                          {slide.textOverlay}
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <label className="flex items-center gap-1.5 text-[10px] font-bold text-pink-400 uppercase tracking-wider">
                          <ImageIcon className="w-3 h-3" />
                          Prompt Gambar (Midjourney/DALL-E)
                        </label>
                        <div className="bg-[#0a0f1d] p-3 rounded-lg border border-blue-900/20 text-xs text-gray-400 font-mono leading-relaxed">
                          {slide.imagePrompt}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center p-8 bg-[#0d1425] border border-blue-900/40 border-dashed rounded-2xl opacity-50">
                <Layers className="w-16 h-16 text-pink-500/50 mb-4" />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
