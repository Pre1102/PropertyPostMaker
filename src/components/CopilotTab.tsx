import React, { useState, useEffect } from 'react';
import { Users, Sparkles, Copy, Check, Info, FileText, Share2, MessageSquare, Hash } from 'lucide-react';
import type { PropertyDetails, TargetAudienceId, PosterStyle, MarketingPackage } from '../types';
import { generateMarketingPackage } from '../utils/copilotEngine';
import { POSTER_STYLES } from '../config/themes';

interface CopilotTabProps {
  propertyDetails: PropertyDetails;
  onShowToast: (message: string, type: 'success' | 'warning' | 'error') => void;
  defaultVariation?: PosterStyle;
}

export const CopilotTab: React.FC<CopilotTabProps> = ({
  propertyDetails,
  onShowToast,
  defaultVariation = 'luxury'
}) => {
  const [selectedAudience, setSelectedAudience] = useState<TargetAudienceId>('families');
  const [selectedVariation, setSelectedVariation] = useState<PosterStyle>(defaultVariation);
  const [marketingPackage, setMarketingPackage] = useState<MarketingPackage | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const audiences = [
    { id: 'families', name: 'Families', desc: 'Focuses on space, convenience, lifestyle, schools and safety.' },
    { id: 'luxury', name: 'Luxury Buyers', desc: 'Focuses on exclusivity, high-status, and premium details.' },
    { id: 'investors', name: 'Investors', desc: 'Focuses on rental yield, capital growth, and prime locations.' },
    { id: 'first-time', name: 'First-time Buyers', desc: 'Focuses on affordability, ease, and future value.' },
    { id: 'nris', name: 'NRIs', desc: 'Focuses on secure Indian investment, premium management, and community.' }
  ] as const;

  // Run copywriting engine when dependencies change (snappy real-time generation!)
  useEffect(() => {
    const pkg = generateMarketingPackage(propertyDetails, selectedAudience, selectedVariation);
    setMarketingPackage(pkg);
  }, [propertyDetails, selectedAudience, selectedVariation]);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    onShowToast("Content copied to clipboard successfully.", "success");
    setTimeout(() => {
      setCopiedKey(null);
    }, 2000);
  };

  // Helper render for Copy Button
  const CopyBtn = ({ text, elementKey }: { text: string; elementKey: string }) => (
    <button
      onClick={() => handleCopy(text, elementKey)}
      className="flex items-center gap-1 px-3 py-1.5 border border-sand-300 hover:border-terracotta-500 hover:text-terracotta-500 text-sand-500 rounded-sm text-xs font-semibold uppercase tracking-wider transition-all duration-200"
    >
      {copiedKey === elementKey ? (
        <>
          <Check className="h-3 w-3 text-emerald-500" />
          <span className="text-emerald-600 font-bold">Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3 w-3" />
          <span>Copy</span>
        </>
      )}
    </button>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-7xl mx-auto">
      
      {/* LEFT: CONTROLS & COPILOT INPUTS (4 cols / 33%) */}
      <div className="lg:col-span-4 space-y-6">
        
        {/* Intro Info Banner */}
        <div className="bg-sand-100 border border-sand-300 p-5 rounded-sm relative overflow-hidden">
          <div className="absolute right-0 top-0 h-10 w-10 opacity-10">
            <Sparkles className="h-full w-full text-terracotta-500" />
          </div>
          <h3 className="text-lg font-serif font-semibold text-charcoal-900 tracking-wide flex items-center gap-2">
            <Sparkles className="h-4.5 w-4.5 text-terracotta-500" />
            Marketing Copilot intel
          </h3>
          <p className="text-xs text-sand-500 font-sans tracking-wide mt-2 leading-relaxed">
            The Copilot utilizes property details from Task 1 to write professional copy tailored to target audiences and styles.
          </p>
        </div>

        {/* Target Audience Selector */}
        <div className="bg-cream-50 border border-sand-300 rounded-sm p-6 luxury-shadow">
          <label className="flex items-center gap-2 text-xs font-semibold tracking-wider text-charcoal-800 uppercase mb-4">
            <Users className="h-4 w-4 text-terracotta-500" />
            Target Audience
          </label>
          <div className="space-y-3">
            {audiences.map((aud) => {
              const isSelected = selectedAudience === aud.id;
              return (
                <button
                  key={aud.id}
                  onClick={() => setSelectedAudience(aud.id)}
                  className={`w-full p-3 rounded-sm border text-left flex flex-col justify-start transition-all duration-200 ${
                    isSelected
                      ? 'border-terracotta-500 ring-1 ring-terracotta-500/25 bg-cream-50'
                      : 'border-sand-300 bg-cream-50/50 hover:border-sand-500'
                  }`}
                >
                  <span className="text-xs font-bold text-charcoal-900 tracking-wide uppercase">
                    {aud.name}
                  </span>
                  <span className="text-[10px] text-sand-500 mt-1 font-sans leading-relaxed">
                    {aud.desc}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Creative Style Variations (same as poster styles, maps to copy tones) */}
        <div className="bg-cream-50 border border-sand-300 rounded-sm p-6 luxury-shadow">
          <label className="flex items-center gap-2 text-xs font-semibold tracking-wider text-charcoal-800 uppercase mb-4">
            <Sparkles className="h-4 w-4 text-terracotta-500" />
            Creative Variation Style
          </label>
          <div className="grid grid-cols-2 gap-2">
            {POSTER_STYLES.map((styleOpt) => {
              const isSelected = selectedVariation === styleOpt.id;
              return (
                <button
                  key={styleOpt.id}
                  onClick={() => setSelectedVariation(styleOpt.id)}
                  className={`p-2.5 rounded-sm border text-center transition-all duration-250 truncate ${
                    isSelected
                      ? 'border-terracotta-500 text-terracotta-600 bg-cream-50 ring-1 ring-terracotta-500/20 font-semibold'
                      : 'border-sand-300 bg-cream-50/50 hover:border-sand-400 text-charcoal-900 text-xs'
                  }`}
                  title={styleOpt.description}
                >
                  <span className="text-xs">{styleOpt.name}</span>
                </button>
              );
            })}
          </div>
        </div>

      </div>

      {/* RIGHT: GENERATED OUTPUT CARDS (8 cols / 67%) */}
      <div className="lg:col-span-8 space-y-6">
        
        {marketingPackage ? (
          <div className="space-y-6">
            
            {/* Row 1: Split descriptions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Short property description card */}
              <div className="bg-cream-50 border border-sand-300 rounded-sm p-5 luxury-shadow flex flex-col justify-between h-48">
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[10px] font-bold text-shadow text-terracotta-600 tracking-widest uppercase flex items-center gap-1">
                      <FileText className="h-3.5 w-3.5" />
                      Short Description
                    </span>
                    <CopyBtn text={marketingPackage.shortDesc} elementKey="short" />
                  </div>
                  <p className="text-xs tracking-wide leading-relaxed font-sans text-charcoal-900 line-clamp-4">
                    "{marketingPackage.shortDesc}"
                  </p>
                </div>
                <div className="text-[9px] text-sand-500 italic mt-2">
                  Optimized for banners, quick listings, and photo subtitles.
                </div>
              </div>

              {/* WhatsApp message copy card */}
              <div className="bg-cream-50 border border-sand-300 rounded-sm p-5 luxury-shadow flex flex-col justify-between h-48">
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[10px] font-bold text-shadow text-forest-600 tracking-widest uppercase flex items-center gap-1">
                      <MessageSquare className="h-3.5 w-3.5" />
                      WhatsApp Message
                    </span>
                    <CopyBtn text={marketingPackage.whatsapp} elementKey="whats" />
                  </div>
                  <div className="text-[11px] leading-relaxed font-mono text-gray-700 bg-sand-100 p-2.5 border border-sand-300/40 rounded-sm max-h-24 overflow-y-auto whitespace-pre-line">
                    {marketingPackage.whatsapp}
                  </div>
                </div>
                <div className="text-[9px] text-sand-500 italic mt-2">
                  Perfect formatting with bold highlights for direct messaging.
                </div>
              </div>
            </div>

            {/* Row 2: Instagram Caption & hashtags */}
            <div className="bg-cream-50 border border-sand-300 rounded-sm p-6 luxury-shadow space-y-4">
              <div className="flex justify-between items-center border-b border-sand-300 pb-3">
                <span className="text-[10px] font-bold text-shadow text-pink-700 tracking-widest uppercase flex items-center gap-1.5">
                  <Share2 className="h-4 w-4" />
                  Instagram Post Caption
                </span>
                <CopyBtn text={marketingPackage.caption} elementKey="insta" />
              </div>
              <div className="text-xs tracking-wide leading-relaxed font-sans text-charcoal-900 bg-sand-100/40 p-4 border border-sand-300/50 rounded-sm whitespace-pre-line max-h-72 overflow-y-auto">
                {marketingPackage.caption}
              </div>
            </div>

            {/* Row 3: Listing description (detailed) */}
            <div className="bg-cream-50 border border-sand-300 rounded-sm p-6 luxury-shadow space-y-4">
              <div className="flex justify-between items-center border-b border-sand-300 pb-3">
                <span className="text-[10px] font-bold text-shadow text-indigo-700 tracking-widest uppercase flex items-center gap-1.5">
                  <FileText className="h-4 w-4" />
                  Broad Listing Description (Long-form)
                </span>
                <CopyBtn text={marketingPackage.listingDesc} elementKey="listing" />
              </div>
              <div className="text-xs tracking-wide leading-relaxed font-sans text-charcoal-900 bg-sand-100/40 p-4 border border-sand-300/50 rounded-sm whitespace-pre-line max-h-80 overflow-y-auto">
                {marketingPackage.listingDesc}
              </div>
            </div>

            {/* Row 4: Hashtag collection */}
            <div className="bg-cream-50 border border-sand-300 rounded-sm p-6 luxury-shadow space-y-4">
              <div className="flex justify-between items-center border-b border-sand-300 pb-3">
                <span className="text-[10px] font-bold text-shadow text-amber-700 tracking-widest uppercase flex items-center gap-1.5">
                  <Hash className="h-4 w-4" />
                  Suggested Real-Estate Hashtags
                </span>
                <CopyBtn text={marketingPackage.hashtags.join(' ')} elementKey="tags" />
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {marketingPackage.hashtags.map((tag, i) => (
                  <span 
                    key={i} 
                    className="text-[10px] font-mono font-semibold text-terracotta-600 bg-terracotta-50/50 border border-terracotta-100 px-2 py-1 rounded-sm cursor-default hover:bg-terracotta-50 transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

          </div>
        ) : (
          <div className="bg-cream-50 border border-sand-300 rounded-sm p-12 text-center text-sand-500">
            <Info className="h-8 w-8 mx-auto text-sand-400 mb-3" />
            Loading generated copy package...
          </div>
        )}

      </div>
    </div>
  );
};
