import React from 'react';
import { Palette, Layers, Maximize, Edit3 } from 'lucide-react';
import type { ColorTheme, PosterStyle, PosterSizeId } from '../types';
import { COLOR_THEMES, POSTER_STYLES, POSTER_SIZES } from '../config/themes';

interface CustomizerProps {
  selectedTheme: ColorTheme;
  onThemeChange: (theme: ColorTheme) => void;
  selectedStyle: PosterStyle;
  onStyleChange: (style: PosterStyle) => void;
  selectedSize: PosterSizeId;
  onSizeChange: (sizeId: PosterSizeId) => void;
  customWidth: number;
  onCustomWidthChange: (w: number) => void;
  customHeight: number;
  onCustomHeightChange: (h: number) => void;
  instructions: string;
  onInstructionsChange: (inst: string) => void;
  onApplyInstructions?: () => void;
}

export const Customizer: React.FC<CustomizerProps> = ({
  selectedTheme,
  onThemeChange,
  selectedStyle,
  onStyleChange,
  selectedSize,
  onSizeChange,
  customWidth,
  onCustomWidthChange,
  customHeight,
  onCustomHeightChange,
  instructions,
  onInstructionsChange,
  onApplyInstructions,
}) => {
  
  const handlePresetThemeSelect = (theme: ColorTheme) => {
    if (theme.id === 'custom') {
      onThemeChange({
        ...theme,
        bg: selectedTheme.id === 'custom' ? selectedTheme.bg : '#FFFFFF',
        text: selectedTheme.id === 'custom' ? selectedTheme.text : '#1A1A1A',
        primary: selectedTheme.id === 'custom' ? selectedTheme.primary : '#C05C46',
        accent: selectedTheme.id === 'custom' ? selectedTheme.accent : '#D4A373',
      });
    } else {
      onThemeChange(theme);
    }
  };

  const handleCustomColorChange = (key: 'bg' | 'text' | 'primary' | 'accent', val: string) => {
    if (selectedTheme.id === 'custom') {
      onThemeChange({
        ...selectedTheme,
        [key]: val
      });
    }
  };

  return (
    <div className="w-full space-y-6">
      
      {/* 1. COLOR THEME SECTION */}
      <div className="bg-cream-50 border border-sand-300 rounded-sm p-6 luxury-shadow">
        <label className="flex items-center gap-2 text-sm font-semibold tracking-wider text-charcoal-800 uppercase mb-4">
          <Palette className="h-4 w-4 text-terracotta-500" />
          Color Theme
        </label>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {COLOR_THEMES.map((theme) => {
            const isSelected = selectedTheme.id === theme.id;
            return (
              <button
                key={theme.id}
                type="button"
                onClick={() => handlePresetThemeSelect(theme)}
                className={`p-3 rounded-sm border text-left flex flex-col justify-between h-20 transition-all duration-200 ${
                  isSelected 
                    ? 'border-terracotta-500 ring-1 ring-terracotta-500/25 bg-cream-50' 
                    : 'border-sand-300 hover:border-sand-500 bg-cream-50/50'
                }`}
              >
                <span className="text-xs font-semibold text-charcoal-900 truncate tracking-wide">
                  {theme.name}
                </span>
                
                {/* Visual Swatch Color Indicators */}
                <div className="flex gap-1.5 mt-2">
                  <div className={`h-4 w-4 rounded-full border border-sand-300 ${theme.previewBg}`} title="Background"></div>
                  <div className={`h-4 w-4 rounded-full border border-sand-300 ${theme.previewPrimary}`} title="Primary Theme"></div>
                  <div className={`h-4 w-4 rounded-full border border-sand-300 ${theme.previewText}`} title="Text"></div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Custom Theme Color Pickers */}
        {selectedTheme.id === 'custom' && (
          <div className="mt-4 p-4 border border-sand-300 border-dashed rounded-sm bg-sand-50/50 grid grid-cols-2 sm:grid-cols-4 gap-3 animate-fadeIn">
            <div>
              <label className="block text-[10px] font-bold text-sand-500 uppercase tracking-wider mb-1">Background</label>
              <div className="flex items-center gap-2">
                <input 
                  type="color" 
                  value={selectedTheme.bg} 
                  onChange={(e) => handleCustomColorChange('bg', e.target.value)}
                  className="w-8 h-8 rounded-sm border border-sand-300 cursor-pointer overflow-hidden p-0"
                />
                <span className="text-xs font-mono text-charcoal-800">{selectedTheme.bg.toUpperCase()}</span>
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-sand-500 uppercase tracking-wider mb-1">Primary Acc</label>
              <div className="flex items-center gap-2">
                <input 
                  type="color" 
                  value={selectedTheme.primary} 
                  onChange={(e) => handleCustomColorChange('primary', e.target.value)}
                  className="w-8 h-8 rounded-sm border border-sand-300 cursor-pointer overflow-hidden p-0"
                />
                <span className="text-xs font-mono text-charcoal-800">{selectedTheme.primary.toUpperCase()}</span>
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-sand-500 uppercase tracking-wider mb-1">Secondary Acc</label>
              <div className="flex items-center gap-2">
                <input 
                  type="color" 
                  value={selectedTheme.accent} 
                  onChange={(e) => handleCustomColorChange('accent', e.target.value)}
                  className="w-8 h-8 rounded-sm border border-sand-300 cursor-pointer overflow-hidden p-0"
                />
                <span className="text-xs font-mono text-charcoal-800">{selectedTheme.accent.toUpperCase()}</span>
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-sand-500 uppercase tracking-wider mb-1">Text Color</label>
              <div className="flex items-center gap-2">
                <input 
                  type="color" 
                  value={selectedTheme.text} 
                  onChange={(e) => handleCustomColorChange('text', e.target.value)}
                  className="w-8 h-8 rounded-sm border border-sand-300 cursor-pointer overflow-hidden p-0"
                />
                <span className="text-xs font-mono text-charcoal-800">{selectedTheme.text.toUpperCase()}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 2. POSTER STYLE */}
      <div className="bg-cream-50 border border-sand-300 rounded-sm p-6 luxury-shadow">
        <label className="flex items-center gap-2 text-sm font-semibold tracking-wider text-charcoal-800 uppercase mb-4">
          <Layers className="h-4 w-4 text-terracotta-500" />
          Poster Style
        </label>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {POSTER_STYLES.map((style) => {
            const isSelected = selectedStyle === style.id;
            return (
              <button
                key={style.id}
                type="button"
                onClick={() => onStyleChange(style.id)}
                className={`p-4 rounded-sm border text-left flex flex-col justify-start transition-all duration-200 ${
                  isSelected 
                    ? 'border-terracotta-500 ring-1 ring-terracotta-500/25 bg-cream-50' 
                    : 'border-sand-300 hover:border-sand-500 bg-cream-50/50'
                }`}
              >
                <span className="text-sm font-serif font-semibold text-charcoal-900 tracking-wide">
                  {style.name}
                </span>
                <span className="text-[11px] text-sand-500 mt-1 font-sans leading-normal">
                  {style.description}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. POSTER SIZE */}
      <div className="bg-cream-50 border border-sand-300 rounded-sm p-6 luxury-shadow">
        <label className="flex items-center gap-2 text-sm font-semibold tracking-wider text-charcoal-800 uppercase mb-4">
          <Maximize className="h-4 w-4 text-terracotta-500" />
          Poster Dimensions
        </label>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {POSTER_SIZES.map((size) => {
            const isSelected = selectedSize === size.id;
            return (
              <button
                key={size.id}
                type="button"
                onClick={() => onSizeChange(size.id)}
                className={`p-3 rounded-sm border text-left flex flex-col justify-between h-20 transition-all duration-200 ${
                  isSelected 
                    ? 'border-terracotta-500 ring-1 ring-terracotta-500/25 bg-cream-50' 
                    : 'border-sand-300 hover:border-sand-500 bg-cream-50/50'
                }`}
              >
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-charcoal-900 truncate tracking-wide">
                    {size.name}
                  </span>
                  <span className="text-[10px] text-sand-500 mt-0.5 font-sans font-medium">
                    Ratio {size.ratio}
                  </span>
                </div>
                <span className="text-[9px] text-shadow text-terracotta-600 font-semibold tracking-wider">
                  {size.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Custom dimensions inputs */}
        {selectedSize === 'custom' && (
          <div className="mt-4 p-4 border border-sand-300 border-dashed rounded-sm bg-sand-50/50 flex gap-4 animate-fadeIn">
            <div className="flex-1">
              <label htmlFor="customWidth" className="block text-[10px] font-bold text-sand-500 uppercase tracking-wider mb-1">
                Width (pixels)
              </label>
              <input
                type="number"
                id="customWidth"
                min="400"
                max="2400"
                value={customWidth}
                onChange={(e) => onCustomWidthChange(Number(e.target.value))}
                className="w-full bg-cream-50 border border-sand-300 p-2 text-sm rounded-sm outline-none focus:border-terracotta-500 focus:ring-1 focus:ring-terracotta-500/25"
              />
            </div>
            <div className="flex-1">
              <label htmlFor="customHeight" className="block text-[10px] font-bold text-sand-500 uppercase tracking-wider mb-1">
                Height (pixels)
              </label>
              <input
                type="number"
                id="customHeight"
                min="400"
                max="2400"
                value={customHeight}
                onChange={(e) => onCustomHeightChange(Number(e.target.value))}
                className="w-full bg-cream-50 border border-sand-300 p-2 text-sm rounded-sm outline-none focus:border-terracotta-500 focus:ring-1 focus:ring-terracotta-500/25"
              />
            </div>
          </div>
        )}
      </div>

      {/* 4. DESIGN INSTRUCTIONS */}
      <div className="bg-cream-50 border border-sand-300 rounded-sm p-6 luxury-shadow">
        <label htmlFor="instructions" className="flex items-center gap-2 text-sm font-semibold tracking-wider text-charcoal-800 uppercase mb-2">
          <Edit3 className="h-4 w-4 text-terracotta-500" />
          Design Instructions (Optional)
        </label>
        <span className="block text-[11px] text-sand-500 mb-3 font-sans leading-normal">
          Describe the visual direction to prompt subtle layout modifications (e.g. bold accents, large price text, minimal details).
        </span>
        <textarea
          id="instructions"
          rows={3}
          value={instructions}
          onChange={(e) => onInstructionsChange(e.target.value)}
          placeholder="Example: Warm luxury style with cream background, terracotta accents and a sophisticated editorial feel."
          className="w-full bg-cream-50 border border-sand-300 p-3 text-sm rounded-sm outline-none focus:border-terracotta-500 focus:ring-1 focus:ring-terracotta-500/25 placeholder:text-sand-500 font-sans tracking-wide"
        />
        
        {/* Clickable prompt examples */}
        <div className="mt-3">
          <span className="text-[10px] font-bold text-sand-500 uppercase tracking-widest block mb-2 select-none">Try Examples:</span>
          <div className="flex flex-wrap gap-1.5">
            {[
              "Make the price huge and prominent",
              "Make it luxury and black & gold",
              "Minimal design with lots of whitespace",
              "Center the title and darken the image",
              "Hide the contact details"
            ].map((ex) => (
              <button
                key={ex}
                type="button"
                onClick={() => onInstructionsChange(ex)}
                className="text-[10.5px] font-sans font-medium text-charcoal-700 bg-sand-200/60 hover:bg-sand-200 border border-sand-300/40 hover:border-sand-400 px-2.5 py-1 rounded-sm transition-all duration-200 select-none text-left"
              >
                {ex}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-3 flex justify-end">
          <button
            type="button"
            onClick={onApplyInstructions}
            className="bg-charcoal-900 border border-charcoal-900 hover:bg-charcoal-800 text-cream-50 text-[10px] font-bold tracking-wider uppercase px-4 py-2 rounded-sm transition-all duration-200"
          >
            Apply Instructions
          </button>
        </div>
      </div>

    </div>
  );
};
