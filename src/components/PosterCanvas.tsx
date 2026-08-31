import React, { useState } from 'react';
import { MapPin, Phone, Home } from 'lucide-react';
import type { ColorTheme, PosterStyle, PropertyDetails, ParsedInstructions } from '../types';
import { BRAND_CONFIG } from '../config/brand';

interface PosterCanvasProps {
  formData: PropertyDetails;
  theme: ColorTheme;
  style: PosterStyle;
  width: number;
  height: number;
  instructions: string;
  compositionVersion?: number;
  parsedInstructions?: ParsedInstructions;
}

export const PosterCanvas = React.forwardRef<HTMLDivElement, PosterCanvasProps>(({
  formData,
  theme,
  style,
  width,
  height,
  instructions,
  compositionVersion = 0,
  parsedInstructions
}, ref) => {
  const [imageError, setImageError] = useState(false);

  // Parse natural instructions merged with explicitly passed settings
  const parsed = parsedInstructions || {};
  const lowerInstructions = instructions.toLowerCase();

  // Alignment settings
  const titleAlign = parsed.titleAlignment || 
    (lowerInstructions.includes('center title') || lowerInstructions.includes('centered title') ? 'center' : 
     lowerInstructions.includes('right title') ? 'right' : 'left');

  const detailsAlign = parsed.detailsAlignment || 
    (lowerInstructions.includes('center details') || lowerInstructions.includes('centered details') ? 'center' : 'left');

  // Alignment classes
  const titleAlignClass = titleAlign === 'center' ? 'text-center items-center' : titleAlign === 'right' ? 'text-right items-end' : 'text-left items-start';
  const detailsAlignClass = detailsAlign === 'center' ? 'justify-center text-center' : detailsAlign === 'right' ? 'justify-end text-right' : 'justify-start text-left';

  // Scales
  const titleScale = parsed.titleScale || 
    (lowerInstructions.includes('large title') || lowerInstructions.includes('big title') || lowerInstructions.includes('hero title') ? 'xlarge' : 'medium');

  const priceScale = parsed.priceScale || 
    (lowerInstructions.includes('large price') || lowerInstructions.includes('big price') || lowerInstructions.includes('prominent price') ? 'xlarge' : 'medium');

  // Toggles & Overrides
  const showContact = parsed.showContact !== undefined ? parsed.showContact : !lowerInstructions.includes('hide contact');
  const isImageGrayscale = parsed.imageFilter === 'grayscale' || lowerInstructions.includes('grayscale') || lowerInstructions.includes('black and white') || lowerInstructions.includes('b&w');
  const hasDarkOverlay = parsed.imageOverlay === 'dark' || lowerInstructions.includes('dark overlay') || lowerInstructions.includes('dim image');
  const detailsDensity = parsed.detailsDensity || (lowerInstructions.includes('minimal details') ? 'minimal' : 'normal');
  const spacing = parsed.spacing || (lowerInstructions.includes('more whitespace') || lowerInstructions.includes('spacious') ? 'spacious' : 'normal');

  const imageSource = formData.imageFile || formData.imageUrl || "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80";

  // Common styling rules
  const canvasStyle = {
    backgroundColor: theme.bg,
    color: theme.text,
    width: `${width}px`,
    height: `${height}px`,
    padding: spacing === 'spacious' ? '3rem' : spacing === 'compact' ? '1.25rem' : '2rem',
  };

  const primaryColorText = { color: theme.primary };

  // Split highlights string
  const highlightsList = formData.highlights
    ? formData.highlights.split('·').map(h => h.trim())
    : [];

  const visibleHighlights = detailsDensity === 'minimal' ? highlightsList.slice(0, 1) : highlightsList;

  // Sizing helpers
  const getTitleFontSize = () => {
    const scale = parsed.titleScale || titleScale;
    switch (scale) {
      case 'xlarge':
        return 'text-3xl md:text-4xl font-serif font-black leading-tight';
      case 'large':
        return 'text-2xl md:text-3xl font-serif font-extrabold leading-normal';
      case 'medium':
      default:
        return 'text-xl md:text-2xl font-serif font-bold leading-normal';
    }
  };

  const getPriceFontSize = () => {
    const scale = parsed.priceScale || priceScale;
    switch (scale) {
      case 'huge':
        return 'text-3xl md:text-4xl font-extrabold tracking-tight';
      case 'xlarge':
      case 'large':
        return 'text-xl md:text-2xl font-bold tracking-tight';
      case 'subtle':
        return 'text-[9.5px] uppercase font-bold tracking-widest';
      case 'medium':
      default:
        return 'text-base font-bold';
    }
  };

  // Helper Image Component to reuse across rendering panels
  const renderImageElement = (customClass = "") => {
    const overlay = parsed.imageOverlay || (hasDarkOverlay ? 'dark' : 'none');
    return (
      <div className={`relative overflow-hidden w-full h-full ${customClass}`}>
        {!imageError ? (
          <img
            src={imageSource}
            alt="Property Visual"
            className={`w-full h-full object-cover transition-transform duration-700 hover:scale-105 ${
              isImageGrayscale ? 'grayscale' : ''
            }`}
            onError={() => setImageError(true)}
            {...(!imageSource.startsWith('data:') ? { crossOrigin: "anonymous" } : {})}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-sand-200 text-charcoal-700">
            <Home className="h-12 w-12 stroke-[1.2]" />
            <span className="text-[10px] uppercase font-bold tracking-widest mt-2 select-none">Premium Design</span>
          </div>
        )}
        {overlay === 'dark' && <div className="absolute inset-0 bg-black/50 pointer-events-none z-10"></div>}
        {overlay === 'light' && <div className="absolute inset-0 bg-white/20 pointer-events-none z-10"></div>}
        {overlay === 'gradient' && <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none z-10"></div>}
      </div>
    );
  };

  // Common Header/Logo layout
  const renderHeaderBranding = () => (
    <div className="flex flex-col items-center text-center">
      <span className="text-[7.5px] tracking-[0.3em] font-semibold font-sans uppercase mb-0.5 opacity-75 select-none">
        PREMIUM REAL ESTATE
      </span>
      <h3 
        className="text-lg md:text-xl font-serif font-normal tracking-[0.18em] text-center"
        style={primaryColorText}
      >
        {BRAND_CONFIG.name}
      </h3>
      <div className="flex items-center justify-center gap-1.5 w-24 mt-1 opacity-55">
        <span className="h-[1px] flex-1 bg-current"></span>
        <span className="text-[6.5px] font-sans font-bold tracking-[0.2em] uppercase select-none">ESTD 1998</span>
        <span className="h-[1px] flex-1 bg-current"></span>
      </div>
    </div>
  );

  // Common Footer layout
  const renderFooterDetails = () => {
    if (!showContact) return null;
    
    // Dynamic values from formData with config defaults fallback
    const agentName = formData.agentName || BRAND_CONFIG.creator;
    const agentPhone = formData.agentPhone || BRAND_CONFIG.contact;

    return (
      <div 
        style={{ borderTop: `1px solid ${theme.primary}25` }}
        className="pt-3 flex flex-row items-center justify-between gap-3 text-left w-full mt-auto"
      >
        <div className="flex flex-col">
          <span className="text-[7.5px] font-bold font-sans tracking-[0.12em] opacity-60 uppercase select-none">
            EXCLUSIVELY MARKETED BY
          </span>
          <span className="text-[11px] font-serif font-black tracking-wide">
            {agentName}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <Phone className="h-3 w-3" style={primaryColorText} />
          <span className="text-[11px] font-sans font-bold tracking-wider">
            {agentPhone}
          </span>
        </div>
      </div>
    );
  };

  // Helper to obtain typography and stylistic class overrides
  const getStyleSettings = () => {
    switch (style) {
      case 'luxury':
        return {
          fontTitle: 'font-serif tracking-widest font-black uppercase text-amber-500',
          accentColor: '#D4AF37',
          borderColor: 'borderColor: "#D4AF37"/30',
          borderClass: 'border-amber-500/30',
          badgeBg: 'bg-amber-500/10 text-amber-500 border border-amber-500/30 font-serif',
          priceBg: 'border-2 border-amber-500 p-2 bg-amber-500/5 font-serif text-amber-500',
          cardBg: 'bg-black/85 border border-amber-500/30 text-white',
          ornament: 'luxury-corners'
        };
      case 'modern':
        return {
          fontTitle: 'font-sans tracking-tight font-extrabold uppercase',
          accentColor: theme.primary,
          borderClass: 'border-current/20',
          badgeBg: 'bg-current/10 text-current border border-current/25 font-sans font-bold',
          priceBg: 'bg-current text-white px-3 py-1 font-sans font-black',
          cardBg: 'bg-white border border-charcoal-200 shadow-xl',
          ornament: 'none'
        };
      case 'minimal':
        return {
          fontTitle: 'font-sans tracking-wide font-light lowercase',
          accentColor: theme.primary,
          borderClass: 'border-sand-300',
          badgeBg: 'bg-sand-100 text-charcoal-800 text-[10.5px]',
          priceBg: 'border-b border-sand-400 pb-1 font-sans font-semibold',
          cardBg: 'bg-white/80 border border-sand-200',
          ornament: 'none'
        };
      case 'elegant':
        return {
          fontTitle: 'font-serif tracking-wide italic font-medium capitalize',
          accentColor: theme.accent,
          borderClass: 'border-sand-300',
          badgeBg: 'bg-sand-100/60 text-charcoal-700 italic border border-sand-200/50',
          priceBg: 'border-2 border-double border-sand-300 p-2 font-serif',
          cardBg: 'bg-cream-50/95 border border-sand-300/40',
          ornament: 'elegant-border'
        };
      case 'bold':
        return {
          fontTitle: 'font-sans tracking-tighter leading-none font-black uppercase text-3xl',
          accentColor: theme.primary,
          borderClass: 'border-charcoal-900 border-2',
          badgeBg: 'bg-charcoal-900 text-cream-50 font-bold',
          priceBg: 'bg-terracotta-500 text-cream-50 border-2 border-charcoal-900 p-2.5 font-sans font-extrabold uppercase tracking-widest',
          cardBg: 'bg-charcoal-900 border-2 border-terracotta-500 text-cream-50',
          ornament: 'none'
        };
      case 'premium':
      default:
        return {
          fontTitle: 'font-serif tracking-tight font-black uppercase leading-tight',
          accentColor: theme.primary,
          borderClass: 'border-sand-300',
          badgeBg: 'bg-sand-100 text-charcoal-800 border border-sand-200',
          priceBg: 'border-l-4 border-terracotta-500 pl-3 py-1 font-serif font-bold',
          cardBg: 'bg-white/95 border border-sand-300/60 shadow-lg',
          ornament: 'magazine-header'
        };
    }
  };

  const s = getStyleSettings();

  // ----------------------------------------------------
  // VERSION 0: Balanced grid/editorial composition
  // ----------------------------------------------------
  const renderBalancedLayout = () => {
    const isPriceTop = parsed.pricePosition === 'top';

    return (
      <div className="h-full w-full flex flex-col justify-between relative z-20">
        {s.ornament === 'luxury-corners' && (
          <>
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-amber-500/70 z-30"></div>
            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-amber-500/70 z-30"></div>
          </>
        )}

        {renderHeaderBranding()}

        <div className="my-3 flex-1 flex flex-col gap-4 justify-between">
          {/* Price at top option */}
          {isPriceTop && (
            <div className="flex justify-center my-0.5">
              <span className={`${s.priceBg} ${getPriceFontSize()}`}>
                {formData.price}
              </span>
            </div>
          )}

          {/* Image inside styled border */}
          <div className={`w-full flex-1 border p-1 rounded-sm ${s.borderClass}`}>
            {renderImageElement()}
          </div>

          <div className="space-y-4">
            {/* Title and Location */}
            <div className={`space-y-2 flex flex-col ${titleAlignClass}`}>
              <h4 className={`tracking-tight leading-snug ${s.fontTitle} ${getTitleFontSize()}`}>
                {formData.title || "Lakeside Villa"}
              </h4>
              <div className="flex items-center gap-1.5 opacity-90 text-[11px]">
                <MapPin className="h-3.5 w-3.5" style={primaryColorText} />
                <span>{formData.location}</span>
              </div>
            </div>

            {/* Highlights & Price (if not at top) */}
            <div className="flex justify-between items-center border-t border-dashed border-sand-300/40 pt-2.5">
              <div className={`flex flex-wrap gap-1.5 ${detailsAlignClass}`}>
                {visibleHighlights.map((hl, idx) => (
                  <span key={idx} className={`text-[9.5px] uppercase tracking-wide px-2 py-0.5 rounded-sm select-none ${s.badgeBg}`}>
                    {hl}
                  </span>
                ))}
              </div>
              
              {!isPriceTop && (
                <div className={`${s.priceBg} ${getPriceFontSize()}`}>
                  {formData.price}
                </div>
              )}
            </div>
          </div>
        </div>

        {renderFooterDetails()}
      </div>
    );
  };

  // ----------------------------------------------------
  // VERSION 1: Splitted layout (Image Right / Text Left)
  // ----------------------------------------------------
  const renderSplitLayout = () => {
    const isPriceTop = parsed.pricePosition === 'top';

    return (
      <div className="h-full w-full flex flex-col justify-between relative z-20">
        {renderHeaderBranding()}
        
        <div className="my-4 flex-1 flex flex-row gap-6 items-stretch justify-between">
          {/* Left details grid */}
          <div className="w-[48%] flex flex-col justify-between py-1">
            <div className="space-y-4">
              {isPriceTop && (
                <div className="inline-block">
                  <span className={`${s.priceBg} ${getPriceFontSize()}`}>
                    {formData.price}
                  </span>
                </div>
              )}
              
              <div className={`space-y-3 flex flex-col ${titleAlignClass}`}>
                <h4 className={`tracking-tight leading-snug ${s.fontTitle} ${getTitleFontSize()}`}>
                  {formData.title || "Lakeside Villa"}
                </h4>
                <div className="flex items-center gap-1.5 opacity-95 text-[11px]">
                  <MapPin className="h-3.5 w-3.5" style={primaryColorText} />
                  <span className="truncate max-w-full">{formData.location}</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className={`flex flex-wrap gap-1.5 ${detailsAlignClass}`}>
                {visibleHighlights.map((hl, idx) => (
                  <span key={idx} className={`text-[9.5px] uppercase tracking-wider px-2 py-0.5 rounded-sm select-none ${s.badgeBg}`}>
                    {hl}
                  </span>
                ))}
              </div>
              
              {!isPriceTop && (
                <div>
                  <span className={`${s.priceBg} ${getPriceFontSize()}`}>
                    {formData.price}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Right image panel */}
          <div className={`w-[48%] h-full border p-1 rounded-sm ${s.borderClass}`}>
            {renderImageElement()}
          </div>
        </div>

        {renderFooterDetails()}
      </div>
    );
  };

  // ----------------------------------------------------
  // VERSION 2: Full-bleed background image + text overlay card
  // ----------------------------------------------------
  const renderFullBleedOverlay = () => {
    const isPriceTop = parsed.pricePosition === 'top';

    return (
      <div className="absolute inset-0 z-0">
        {/* Full bleed image */}
        {renderImageElement("w-full h-full")}
        
        {/* Overlay backdrop */}
        <div className="absolute inset-0 bg-black/45 pointer-events-none z-10"></div>
        
        {/* Floating cards */}
        <div className={`absolute inset-6 z-20 flex flex-col justify-between p-6 ${s.cardBg} rounded-sm shadow-2xl`}>
          {renderHeaderBranding()}
          
          <div className="my-auto text-center space-y-4 flex flex-col items-center">
            {isPriceTop && (
              <span className={`${s.priceBg} ${getPriceFontSize()} text-current`}>
                {formData.price}
              </span>
            )}
            
            <div className="space-y-2">
              <h4 className={`tracking-tight leading-snug text-center ${s.fontTitle} ${getTitleFontSize()}`}>
                {formData.title || "Lakeside Villa"}
              </h4>
              <p className="text-xs uppercase tracking-widest flex items-center justify-center gap-1.5 opacity-90 text-current">
                <MapPin className="h-3.5 w-3.5" style={primaryColorText} />
                <span>{formData.location}</span>
              </p>
            </div>
            
            <div className="w-16 h-[1.5px] bg-[#D4AF37]/50 mx-auto"></div>
            
            <div className="flex justify-center flex-wrap gap-1.5">
              {visibleHighlights.map((hl, idx) => (
                <span key={idx} className={`text-[9px] uppercase tracking-widest px-2 py-0.5 rounded-sm select-none ${s.badgeBg}`}>
                  {hl}
                </span>
              ))}
            </div>

            {!isPriceTop && (
              <span className={`${s.priceBg} ${getPriceFontSize()} text-current mt-1`}>
                {formData.price}
              </span>
            )}
          </div>
          
          {renderFooterDetails()}
        </div>
      </div>
    );
  };

  // ----------------------------------------------------
  // VERSION 3: Image top + Price/features below
  // ----------------------------------------------------
  const renderVerticalStagLayout = () => {
    const isPriceTop = parsed.pricePosition === 'top';

    return (
      <div className="h-full w-full flex flex-col justify-between relative z-20">
        {renderHeaderBranding()}
        
        <div className="my-3 flex-1 flex flex-col gap-4">
          {/* Price at top option */}
          {isPriceTop && (
            <div className="flex justify-center">
              <span className={`${s.priceBg} ${getPriceFontSize()}`}>
                {formData.price}
              </span>
            </div>
          )}

          {/* Large image top */}
          <div className={`w-full h-[52%] border p-1 rounded-sm relative ${s.borderClass}`}>
            {renderImageElement()}
          </div>

          {/* Details below */}
          <div className="flex-1 flex flex-col justify-between">
            <div className={`space-y-2 flex flex-col ${titleAlignClass}`}>
              <h4 className={`tracking-tight leading-snug ${s.fontTitle} ${getTitleFontSize()}`}>
                {formData.title || "Lakeside Villa"}
              </h4>
              <div className="flex items-center gap-1.5 opacity-90 text-[11px]">
                <MapPin className="h-3.5 w-3.5" style={primaryColorText} />
                <span>{formData.location}</span>
              </div>
            </div>
            
            <div className="flex justify-between items-center border-t border-dashed border-sand-300/40 pt-2.5">
              <div className={`flex flex-wrap gap-1.5 ${detailsAlignClass}`}>
                {visibleHighlights.map((hl, idx) => (
                  <span key={idx} className={`text-[9.5px] uppercase tracking-wider px-2 py-0.5 rounded-sm select-none ${s.badgeBg}`}>
                    {hl}
                  </span>
                ))}
              </div>
              
              {!isPriceTop && (
                <div className={`${s.priceBg} ${getPriceFontSize()}`}>
                  {formData.price}
                </div>
              )}
            </div>
          </div>
        </div>

        {renderFooterDetails()}
      </div>
    );
  };

  const getActiveLayout = () => {
    switch (compositionVersion % 4) {
      case 1:
        return renderSplitLayout();
      case 2:
        return renderFullBleedOverlay();
      case 3:
        return renderVerticalStagLayout();
      case 0:
      default:
        return renderBalancedLayout();
    }
  };

  return (
    <div
      ref={ref}
      style={canvasStyle}
      className="relative flex flex-col justify-between overflow-hidden shadow-2xl select-none"
      id="property-poster-node"
    >
      {/* Decorative Canvas Background Frame (thin margin line) */}
      <div 
        style={{ borderColor: style === 'luxury' ? 'rgba(212, 175, 55, 0.4)' : `${theme.primary}20` }}
        className={`absolute inset-5 border pointer-events-none z-10 border-double border-4`}
      ></div>

      {getActiveLayout()}
    </div>
  );
});

PosterCanvas.displayName = "PosterCanvas";
