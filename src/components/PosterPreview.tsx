import React, { useRef, useState, useEffect } from 'react';
import { Download, RefreshCw, Eye, Sparkles } from 'lucide-react';
import type { ColorTheme, PosterStyle, PosterSizeId, ParsedInstructions } from '../types';
import { PosterCanvas } from './PosterCanvas';
import { POSTER_SIZES } from '../config/themes';
import { downloadPosterAsPNG } from '../utils/export';

interface PosterPreviewProps {
  formData: any;
  theme: ColorTheme;
  style: PosterStyle;
  size: PosterSizeId;
  customWidth: number;
  customHeight: number;
  instructions: string;
  isGenerated: boolean;
  onShowToast: (message: string, type: 'success' | 'warning' | 'error') => void;
  onRegenerate: () => void;
  compositionVersion: number;
  onNextVersion: () => void;
  parsedInstructions: ParsedInstructions;
}

export const PosterPreview: React.FC<PosterPreviewProps> = ({
  formData,
  theme,
  style,
  size,
  customWidth,
  customHeight,
  instructions,
  isGenerated,
  onShowToast,
  onRegenerate,
  compositionVersion,
  onNextVersion,
  parsedInstructions
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [isExporting, setIsExporting] = useState(false);

  // Retrieve selected size metadata
  const sizeOption = POSTER_SIZES.find(s => s.id === size);
  
  // Calculate raw dimensions
  let canvasWidth = 800; // default base width
  let canvasHeight = 800; // default base height

  if (sizeOption) {
    if (sizeOption.id === 'insta-portrait') {
      canvasHeight = 1000;
    } else if (sizeOption.id === 'insta-square') {
      canvasHeight = 800;
    } else if (sizeOption.id === 'insta-story') {
      canvasHeight = 1422;
    } else if (sizeOption.id === 'a4' || sizeOption.id === 'a3') {
      canvasHeight = 1131; // ratio 1.414 approximation
    } else if (sizeOption.id === 'landscape') {
      canvasHeight = 450; // ratio 16:9
    } else if (sizeOption.id === 'custom') {
      canvasWidth = customWidth > 0 ? customWidth : 800;
      canvasHeight = customHeight > 0 ? customHeight : 800;
    }
  }

  // Handle responsive scaling of the canvas to fit container element
  useEffect(() => {
    if (!isGenerated || !containerRef.current) return;

    const computeScale = () => {
      if (!containerRef.current) return;
      const containerWidth = containerRef.current.clientWidth;
      const containerHeight = containerRef.current.clientHeight || 750;
      
      // Calculate scaling factors for both width and height (leaving buffer padding)
      const padding = 32;
      const widthScale = (containerWidth - padding) / canvasWidth;
      const heightScale = (containerHeight - padding - 80) / canvasHeight; // Offset for buttons height
      
      const bestScale = Math.min(widthScale, heightScale, 1.2); // Cap zoom at 120%
      setScale(bestScale);
    };

    // Calculate initially
    computeScale();

    // Attach resize observer
    const observer = new ResizeObserver(() => {
      computeScale();
    });
    observer.observe(containerRef.current);
    
    // Also listen to window resize
    window.addEventListener('resize', computeScale);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', computeScale);
    };
  }, [isGenerated, canvasWidth, canvasHeight, size]);

  const handleDownload = async () => {
    setIsExporting(true);
    onShowToast("Generating high-resolution poster...", "success");
    
    // Wait briefly for details to render and avoid race conditions
    await new Promise(resolve => setTimeout(resolve, 800));

    const success = await downloadPosterAsPNG('property-poster-node', `estate_property_${style}_${size}`);
    
    setIsExporting(false);
    if (success) {
      onShowToast("Poster downloaded successfully.", "success");
    } else {
      onShowToast("PNG export failed. Please check inputs.", "error");
    }
  };

  return (
    <div 
      ref={containerRef}
      className="w-full h-full min-h-[500px] flex flex-col items-center justify-between border border-sand-300 rounded-sm bg-cream-50/40 p-4 md:p-6 mb-6 luxury-shadow relative overflow-hidden"
    >
      {/* Decorative architectural background lines when generated */}
      {isGenerated && (
        <div className="absolute inset-0 bg-[linear-gradient(rgba(197,183,160,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(197,183,160,0.08)_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none -z-10"></div>
      )}

      {/* BEFORE GENERATION: EMPTY STATE */}
      {!isGenerated ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center max-w-sm px-6 py-12 animate-fadeIn">
          {/* Architectural Line-art Icon */}
          <div className="h-28 w-28 flex items-center justify-center border border-dashed border-terracotta-500/40 rounded-full bg-cream-50 p-4 mb-8 relative">
            <div className="absolute inset-2 border border-solid border-sand-300 rounded-full"></div>
            {/* Draw a gorgeous minimalist house line-art SVG */}
            <svg viewBox="0 0 100 100" className="h-16 w-16 text-terracotta-500 opacity-80" fill="none" stroke="currentColor">
              <path d="M20 75 L20 40 L50 20 L80 40 L80 75 Z" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M50 20 L50 75" strokeWidth="1.5" strokeDasharray="3 3" />
              <rect x="40" y="55" width="20" height="20" strokeWidth="2" />
              <circle cx="50" cy="35" r="5" strokeWidth="2" />
            </svg>
          </div>

          <h3 className="text-xl font-serif font-semibold text-charcoal-900 tracking-wide mb-3">
            Your property creative starts here.
          </h3>
          <p className="text-sm text-sand-500 font-sans leading-relaxed tracking-wide mb-6">
            Fill in the property details, customize colors, layouts, and sizes, then press <strong className="text-terracotta-500 font-bold uppercase">Generate Post</strong>.
          </p>
          
          <div className="flex items-center gap-2 text-xs font-semibold text-sand-500 border border-sand-300 px-4 py-2 bg-cream-50 uppercase tracking-widest rounded-sm">
            <Eye className="h-3.5 w-3.5" />
            Live Preview Box
          </div>
        </div>
      ) : (
        /* AFTER GENERATION: POSTER PREVIEW */
        <>
          {/* Header metadata label */}
          <div className="w-full flex justify-between items-center border-b border-sand-300 pb-3 mb-4 select-none">
            <span className="text-[10px] font-bold text-shadow text-terracotta-600 tracking-widest uppercase flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-terracotta-500 animate-pulse"></span>
              Live Rendering View
            </span>
            <span className="text-[10px] font-bold text-sand-500 tracking-wider font-mono">
              Dimension: {canvasWidth} × {canvasHeight} px ({sizeOption?.ratio})
            </span>
          </div>

          {/* Canvas Wrapper Engine */}
          <div className="flex-1 w-full flex items-center justify-center overflow-auto min-h-[360px] md:min-h-[480px]">
            <div 
              style={{
                transform: `scale(${scale})`,
                transformOrigin: 'center center',
                width: `${canvasWidth}px`,
                height: `${canvasHeight}px`,
                // Scale offset wrapper helper
                flexShrink: 0
              }}
              className="transition-transform duration-300 ease-out"
            >
              <PosterCanvas
                ref={null} /* Ref will be retrieved directly by ID to avoid prop forwarding complications */
                formData={formData}
                theme={theme}
                style={style}
                width={canvasWidth}
                height={canvasHeight}
                instructions={instructions}
                compositionVersion={compositionVersion}
                parsedInstructions={parsedInstructions}
              />
            </div>
          </div>

          {/* Action Poster Controls */}
          <div className="w-full flex justify-between items-center mt-4 pt-4 border-t border-sand-300 z-30 select-none">
            {/* Another Version button */}
            <button
              onClick={onNextVersion}
              className="flex items-center gap-1 px-3 py-2 bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold tracking-wider uppercase rounded-sm transition-all duration-200 hover:translate-y-[-1px] shadow-sm"
              title="Generate a completely different layout composition version with the same details"
              disabled={isExporting}
            >
              <Sparkles className="h-3.5 w-3.5" />
              Another Version
            </button>

            <div className="flex gap-2">
              <button
                onClick={onRegenerate}
                className="flex items-center gap-1.5 px-3 py-2 border border-sand-500 text-charcoal-900 text-xs font-bold tracking-wider uppercase rounded-sm hover:bg-sand-100 active:bg-sand-200 transition-all duration-200"
                disabled={isExporting}
              >
                <RefreshCw className={`h-3.5 w-3.5 ${isExporting ? 'animate-spin' : ''}`} />
                Regenerate
              </button>
              <button
                onClick={handleDownload}
                className="flex items-center gap-1.5 px-4 py-2 bg-forest-500 hover:bg-forest-600 text-cream-50 text-xs font-bold tracking-wider uppercase rounded-sm hover:translate-y-[-1px] transition-all duration-200 shadow-md luxury-shadow"
                disabled={isExporting}
              >
                <Download className="h-3.5 w-3.5" />
                {isExporting ? 'Exporting...' : 'Download PNG'}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
