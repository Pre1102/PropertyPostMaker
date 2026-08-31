import React, { useState } from 'react';
import { Home, MapPin, DollarSign, Award, Sparkles, Plus, Image, User, Phone } from 'lucide-react';
import type { PropertyDetails } from '../types';

interface PropertyFormProps {
  formData: PropertyDetails;
  onChange: (field: keyof PropertyDetails, value: string) => void;
  onSetSample: () => void;
  errors: Record<keyof PropertyDetails, string>;
  isGenerated: boolean;
  onGenerate: () => void;
  onOptimizeFromPrompt: (parsed: {
    title: string;
    location: string;
    price: string;
    highlights: string;
    themeId?: string;
    styleId?: string;
  }) => void;
}

export const PropertyForm: React.FC<PropertyFormProps> = ({
  formData,
  onChange,
  onSetSample,
  errors,
  isGenerated,
  onGenerate,
  onOptimizeFromPrompt,
}) => {
  const [promptText, setPromptText] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result as string;
      onChange('imageFile', base64);
      onChange('imageUrl', ''); // Clear URL to avoid conflict
    };
    reader.readAsDataURL(file);
  };

  const handlePromptClick = () => {
    const prompt = promptText.trim();
    if (!prompt) return;

    const text = prompt.toLowerCase();
    
    // 1. Parse Price: keywords "price", "pricing", "rs", "₹", "inr", "at"
    let price = '';
    const priceMatch = prompt.match(/(?:price|pricing|rs\.?|₹|inr|at)\s*([\d\.]+\s*(?:cr(?:ore)?|lakh|l|k|m|million|onwards|\+)?)/i);
    if (priceMatch && priceMatch[1]) {
      price = priceMatch[1].trim();
      if (!price.includes('₹') && !price.includes('Rs') && !price.toLowerCase().includes('cr') && !price.toLowerCase().includes('lakh')) {
        price = '₹' + price;
      }
    } else {
      const numMatch = prompt.match(/\b(\d\d?\.?\d?)\s*(?:cr(?:ore)?|lakh|l)\b/i);
      if (numMatch) {
        price = (numMatch[0].toLowerCase().includes('cr') ? '₹' : 'Rs. ') + numMatch[0];
      }
    }

    // 2. Parse Location: e.g. "in Noida", "at Sushant Golf City", "located in Connaught Place"
    let location = '';
    const locMatch = prompt.match(/(?:in|at|located in|located at|address:?)\s+([A-Z][a-zA-Z\s,\.\-]+?)(?:\s+(?:price|with|comes|features|includes|has|offering|₹)\b|$)/);
    if (locMatch && locMatch[1]) {
      location = locMatch[1].trim().replace(/,$/, '').trim();
    }

    // 3. Parse Title: look for specifications and property types
    let title = '';
    const titleMatch = prompt.match(/(?:(?:a\s+)?)([\w\-]+\s*(?:bhk|bedroom|studio|plot|office|commercial|flat|apartment|villa|duplex|penthouse|row\s*house|house|estate))/i);
    if (titleMatch && titleMatch[1]) {
      title = titleMatch[1].trim();
      title = title.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    } else {
      const words = prompt.match(/[A-Z][a-zA-Z0-9\s']{3,30}/g);
      if (words && words.length > 0) {
        title = words[0].trim();
      }
    }

    // 4. Parse Highlights: items after keywords "with", "includes", "features"
    let highlights = '';
    const specsMatch = prompt.match(/(?:with|includes|features|has|offering)\s+([^.]+)/i);
    if (specsMatch && specsMatch[1]) {
      const highlightsArr = specsMatch[1]
        .split(/(?:,|\band\b|·)/)
        .map(h => h.trim())
        .filter(h => h.length > 2 && !h.includes('price') && !h.includes('crore'));
      if (highlightsArr.length > 0) {
        highlights = highlightsArr.slice(0, 3).join(' · ');
      }
    }

    // Styles & themes mapping (fallback recommendations based on prompt keywords)
    let themeId = 'terracotta-cream';
    let styleId = 'editorial';
    
    if (text.includes('gold') || text.includes('luxury') || text.includes('premium') || text.includes('elite')) {
      themeId = 'black-gold';
      styleId = 'luxury';
    } else if (text.includes('forest') || text.includes('green') || text.includes('nature') || text.includes('eco')) {
      themeId = 'forest-cream';
      styleId = 'elegant';
    } else if (text.includes('modern') || text.includes('minimal') || text.includes('chic')) {
      themeId = 'mustard-charcoal';
      styleId = 'modern';
    } else if (text.includes('bold') || text.includes('red') || text.includes('dark')) {
      themeId = 'terracotta-cream';
      styleId = 'bold';
    } else if (text.includes('plum') || text.includes('sand') || text.includes('boho')) {
      themeId = 'plum-sand';
      styleId = 'minimal';
    }

    onOptimizeFromPrompt({
      title: title || 'Exclusive Property listing',
      location: location || 'Premium Location',
      price: price || '₹ Price on Request',
      highlights: highlights || 'Premium Amenities · Modular Kitchen',
      themeId,
      styleId
    });
  };

  return (
    <div className="w-full bg-cream-50 border border-sand-300 rounded-sm p-6 luxury-shadow relative overflow-hidden">
      {/* Background elegant grid texture decorative line */}
      <div className="absolute top-0 right-0 h-16 w-16 opacity-5 pointer-events-none">
        <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" className="text-terracotta-500">
          <line x1="0" y1="0" x2="100" y2="100" strokeWidth="4" />
          <line x1="0" y1="100" x2="100" y2="0" strokeWidth="4" />
        </svg>
      </div>

      {/* AI Smart Prompting */}
      <div className="mb-6 pb-6 border-b border-sand-300">
        <div className="flex justify-between items-center mb-2">
          <label 
            htmlFor="prompt" 
            className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-charcoal-800 uppercase"
          >
            <Sparkles className="h-3.5 w-3.5 text-terracotta-500" />
            Smart Prompt Assistant (Deterministic)
          </label>
          <span className="text-[9px] font-semibold text-sand-500 uppercase tracking-widest bg-sand-200 px-2 py-0.5 rounded-sm">
            Rule-Based Parser
          </span>
        </div>
        <p className="text-[11px] text-sand-500 mb-3 leading-relaxed">
          Type listing parameters (e.g. <i>"Modern 3BHK flat in Noida, price 75 Lakh, includes gym, modular kitchen, green theme"</i>) to auto-fill the editor.
        </p>
        <div className="flex gap-2">
          <textarea
            id="prompt"
            value={promptText}
            onChange={(e) => setPromptText(e.target.value)}
            placeholder="Describe property parameters (rooms, location, amenities, price, themes)..."
            rows={2}
            className="flex-1 bg-cream-50 border border-sand-300 p-2.5 rounded-sm text-xs font-sans tracking-wide outline-none focus:border-terracotta-500 focus:ring-1 focus:ring-terracotta-500/20 placeholder:text-sand-400 resize-none font-sans"
          />
          <button
            type="button"
            onClick={handlePromptClick}
            disabled={!promptText.trim()}
            className="bg-charcoal-900 border border-charcoal-900 text-cream-50 hover:bg-charcoal-800 text-[10px] font-bold uppercase tracking-wider px-3.5 py-2 rounded-sm transition-all duration-200 flex flex-col justify-center items-center gap-0.5 font-serif select-none disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span>Parse &</span>
            <span>Fill</span>
          </button>
        </div>
      </div>

      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-serif font-semibold text-charcoal-900 tracking-wide">
            Tell us about the property
          </h2>
          <p className="text-xs text-sand-500 font-sans tracking-wide mt-1">
            Fill in details below or customize the parsed output.
          </p>
        </div>

        <button
          type="button"
          onClick={onSetSample}
          className="flex items-center gap-1.5 px-3 py-1.5 border border-terracotta-500 text-terracotta-500 text-xs font-semibold uppercase tracking-wider rounded-sm hover:bg-terracotta-50 transition-all duration-200 focus:ring-1 focus:ring-terracotta-500"
        >
          <Sparkles className="h-3 w-3" />
          Try Sample
        </button>
      </div>

      <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); onGenerate(); }}>
        {/* Field 1: Property & Type */}
        <div>
          <label 
            htmlFor="title" 
            className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-charcoal-800 uppercase mb-1.5"
          >
            <Home className="h-3.5 w-3.5 text-terracotta-500" />
            Property Name & Type <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <input
              type="text"
              id="title"
              value={formData.title}
              onChange={(e) => onChange('title', e.target.value)}
              placeholder="e.g. 4 BHK Luxury Villa, Ansal Golf City"
              className={`w-full bg-cream-50 border px-4 py-2.5 rounded-sm text-sm font-sans tracking-wide outline-none transition-all placeholder:text-sand-500 ${
                errors.title
                  ? 'border-rose-400 focus:border-rose-500 focus:ring-1 focus:ring-rose-200'
                  : 'border-sand-300 focus:border-terracotta-500 focus:ring-1 focus:ring-terracotta-500/20'
              }`}
            />
          </div>
          {errors.title && (
            <p className="text-xs text-rose-500 font-medium mt-1 animate-fadeIn">{errors.title}</p>
          )}
        </div>

        {/* Field 2: Location */}
        <div>
          <label 
            htmlFor="location" 
            className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-charcoal-800 uppercase mb-1.5"
          >
            <MapPin className="h-3.5 w-3.5 text-terracotta-500" />
            Location <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <input
              type="text"
              id="location"
              value={formData.location}
              onChange={(e) => onChange('location', e.target.value)}
              placeholder="e.g. Sushant Golf City, Lucknow"
              className={`w-full bg-cream-50 border px-4 py-2.5 rounded-sm text-sm font-sans tracking-wide outline-none transition-all placeholder:text-sand-500 ${
                errors.location
                  ? 'border-rose-400 focus:border-rose-500 focus:ring-1 focus:ring-rose-200'
                  : 'border-sand-300 focus:border-terracotta-500 focus:ring-1 focus:ring-terracotta-500/20'
              }`}
            />
          </div>
          {errors.location && (
            <p className="text-xs text-rose-500 font-medium mt-1 animate-fadeIn">{errors.location}</p>
          )}
        </div>

        {/* Field 3: Price */}
        <div>
          <label 
            htmlFor="price" 
            className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-charcoal-800 uppercase mb-1.5"
          >
            <DollarSign className="h-3.5 w-3.5 text-terracotta-500" />
            Price <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <input
              type="text"
              id="price"
              value={formData.price}
              onChange={(e) => onChange('price', e.target.value)}
              placeholder="e.g. ₹2.5 Cr onwards"
              className={`w-full bg-cream-50 border px-4 py-2.5 rounded-sm text-sm font-sans tracking-wide outline-none transition-all placeholder:text-sand-500 ${
                errors.price
                  ? 'border-rose-400 focus:border-rose-500 focus:ring-1 focus:ring-rose-200'
                  : 'border-sand-300 focus:border-terracotta-500 focus:ring-1 focus:ring-terracotta-500/20'
              }`}
            />
          </div>
          {errors.price && (
            <p className="text-xs text-rose-500 font-medium mt-1 animate-fadeIn">{errors.price}</p>
          )}
        </div>

        {/* Field 4: Highlights */}
        <div>
          <label 
            htmlFor="highlights" 
            className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-charcoal-800 uppercase mb-1.5"
          >
            <Award className="h-3.5 w-3.5 text-terracotta-500" />
            Highlights <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <input
              type="text"
              id="highlights"
              value={formData.highlights}
              onChange={(e) => onChange('highlights', e.target.value)}
              placeholder="e.g. 3000 sq.ft · Corner Plot · Ready to Move"
              className={`w-full bg-cream-50 border px-4 py-2.5 rounded-sm text-sm font-sans tracking-wide outline-none transition-all placeholder:text-sand-500 ${
                errors.highlights
                  ? 'border-rose-400 focus:border-rose-500 focus:ring-1 focus:ring-rose-200'
                  : 'border-sand-300 focus:border-terracotta-500 focus:ring-1 focus:ring-terracotta-500/20'
              }`}
            />
          </div>
          {errors.highlights && (
            <p className="text-xs text-rose-500 font-medium mt-1 animate-fadeIn">{errors.highlights}</p>
          )}
        </div>

        {/* Field 5 & 6: Agent Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label 
              htmlFor="agentName" 
              className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-charcoal-800 uppercase mb-1.5"
            >
              <User className="h-3.5 w-3.5 text-terracotta-500" />
              Agent Name
            </label>
            <div className="relative">
              <input
                type="text"
                id="agentName"
                value={formData.agentName || ''}
                onChange={(e) => onChange('agentName', e.target.value)}
                placeholder="e.g. Prerna Shirsath"
                className="w-full bg-cream-50 border border-sand-300 px-4 py-2.5 rounded-sm text-sm font-sans tracking-wide outline-none focus:border-terracotta-500 focus:ring-1 focus:ring-terracotta-500/20 placeholder:text-sand-500"
              />
            </div>
          </div>

          <div>
            <label 
              htmlFor="agentPhone" 
              className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-charcoal-800 uppercase mb-1.5"
            >
              <Phone className="h-3.5 w-3.5 text-terracotta-500" />
              Contact Number
            </label>
            <div className="relative">
              <input
                type="text"
                id="agentPhone"
                value={formData.agentPhone || ''}
                onChange={(e) => onChange('agentPhone', e.target.value)}
                placeholder="e.g. +91 XXXXX XXXXX"
                className="w-full bg-cream-50 border border-sand-300 px-4 py-2.5 rounded-sm text-sm font-sans tracking-wide outline-none focus:border-terracotta-500 focus:ring-1 focus:ring-terracotta-500/20 placeholder:text-sand-500"
              />
            </div>
          </div>
        </div>

        {/* Image Uploader & Links (Additional Task 1 features) */}
        <div>
          <label 
            className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-charcoal-800 uppercase mb-1.5"
          >
            <Image className="h-3.5 w-3.5 text-terracotta-500" />
            Property Image (Optional)
          </label>
          
          <div className="space-y-3">
            {/* Local uploader */}
            <input 
              type="file" 
              id="imageFile" 
              accept="image/*" 
              onChange={handleFileChange} 
              className="hidden" 
            />
            <label 
              htmlFor="imageFile" 
              className="flex flex-col items-center justify-center border border-dashed border-sand-300 rounded-sm bg-cream-50 p-4 cursor-pointer hover:bg-sand-100 transition-all duration-200"
            >
              {formData.imageFile ? (
                <div className="flex items-center gap-3 text-xs text-forest-600 font-semibold uppercase tracking-wider">
                  <span>✓ Photo Loaded ({Math.round(formData.imageFile.length / 1024)} KB)</span>
                  <button 
                    type="button" 
                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); onChange('imageFile', ''); }} 
                    className="text-rose-500 hover:text-rose-600 underline uppercase text-[10px] ml-1 font-bold"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div className="flex flex-col items-center select-none">
                  <Plus className="h-5 w-5 text-sand-500 mb-1" />
                  <span className="text-[10px] uppercase font-bold tracking-wider text-sand-600">Upload Property Image File</span>
                  <span className="text-[9px] text-sand-400 mt-0.5">Loads locally in browser via FileReader</span>
                </div>
              )}
            </label>

            {/* Optional URL input */}
            <div className="flex flex-col gap-1">
              <span className="text-[9.5px] text-sand-400 font-bold uppercase tracking-wider text-center">— OR —</span>
              <input
                type="text"
                id="imageUrl"
                value={formData.imageUrl || ''}
                onChange={(e) => {
                  onChange('imageUrl', e.target.value);
                  if (e.target.value && formData.imageFile) {
                    onChange('imageFile', ''); // clear file upload
                  }
                }}
                placeholder="Paste external image URL (optional)"
                className="w-full bg-cream-50 border border-sand-300 px-4 py-2.5 rounded-sm text-sm font-sans tracking-wide outline-none focus:border-terracotta-500 focus:ring-1 focus:ring-terracotta-500/20 placeholder:text-sand-400"
              />
            </div>
          </div>
        </div>

        {/* Note about branding */}
        <div className="bg-sand-100/50 border border-sand-300/40 p-3 rounded-sm text-[11px] font-sans text-sand-500 flex gap-2">
          <span>ℹ</span>
          <span>ESTATE PROPERTIES branding, custom agent name, and contact details will be automatically added to the footer of the poster.</span>
        </div>

        {/* Generate CTA Button */}
        <button
          type="submit"
          className="w-full mt-4 bg-terracotta-500 hover:bg-terracotta-600 active:bg-terracotta-700 text-cream-50 font-serif font-semibold uppercase tracking-wider py-3.5 rounded-sm transition-all duration-300 shadow-md luxury-shadow hover:translate-y-[-1px] focus:outline-none focus:ring-2 focus:ring-terracotta-500/40 select-none flex items-center justify-center gap-2"
        >
          {isGenerated ? 'REGENERATE POST' : 'GENERATE POST'}
        </button>
      </form>
    </div>
  );
};
