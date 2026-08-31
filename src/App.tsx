import { useState } from 'react';
import { Header } from './components/Header';
import { PropertyForm } from './components/PropertyForm';
import { Customizer } from './components/Customizer';
import { PosterPreview } from './components/PosterPreview';
import { CopilotTab } from './components/CopilotTab';
import { Toast } from './components/Toast';
import type { ToastType } from './components/Toast';
import type { PropertyDetails, ColorTheme, PosterStyle, PosterSizeId, ParsedInstructions } from './types';
import { COLOR_THEMES } from './config/themes';
import { SAMPLE_PROPERTY } from './config/brand';
import { parseInstructions } from './utils/instructionParser';
import { ArrowDown } from 'lucide-react';
import confetti from 'canvas-confetti';

function App() {
  const [activeTab, setActiveTab] = useState<'maker' | 'copilot'>('maker');
  
  // State for property details
  const [formData, setFormData] = useState<PropertyDetails>({
    title: '',
    location: '',
    price: '',
    highlights: '',
    imageFile: '',
    imageUrl: '',
    agentName: 'Prerna Shirsath',
    agentPhone: '+91 XXXXX XXXXX',
  });

  // State for customizations
  const [selectedTheme, setSelectedTheme] = useState<ColorTheme>(COLOR_THEMES[0]);
  const [selectedStyle, setSelectedStyle] = useState<PosterStyle>('editorial');
  const [selectedSize, setSelectedSize] = useState<PosterSizeId>('insta-portrait');
  const [customWidth, setCustomWidth] = useState<number>(1080);
  const [customHeight, setCustomHeight] = useState<number>(1350);
  
  // State for text instructions & NLP parsed overrides
  const [instructions, setInstructions] = useState<string>('');
  const [parsedInstructions, setParsedInstructions] = useState<ParsedInstructions>({});
  
  // State for layout composition version switching ("Another Version")
  const [compositionVersion, setCompositionVersion] = useState<number>(0);



  // State for poster generation & validation
  const [isGenerated, setIsGenerated] = useState<boolean>(false);
  const [errors, setErrors] = useState<Record<string, string>>({
    title: '',
    location: '',
    price: '',
    highlights: '',
  });

  // Toast system state
  const [toast, setToast] = useState<{ message: string; type: ToastType } | null>(null);

  const showToast = (message: string, type: ToastType) => {
    setToast({ message, type });
  };

  const handleInputChange = (field: keyof PropertyDetails, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear validation error when typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleSetSample = () => {
    setFormData({
      ...SAMPLE_PROPERTY,
      agentName: 'Prerna Shirsath',
      agentPhone: '+91 XXXXX XXXXX',
      imageFile: '',
      imageUrl: ''
    });
    setErrors({ title: '', location: '', price: '', highlights: '' });
    setSelectedStyle('luxury'); // luxury works incredibly well with sample villa!
    setSelectedTheme(COLOR_THEMES[4]); // Black & Gold
    setCompositionVersion(0);
    showToast("Sample property details loaded. Click Generate Post!", "success");
  };

  const handleOptimizeFromPrompt = (parsed: {
    title: string;
    location: string;
    price: string;
    highlights: string;
    themeId?: string;
    styleId?: string;
  }) => {
    setFormData((prev) => ({
      ...prev,
      title: parsed.title,
      location: parsed.location,
      price: parsed.price,
      highlights: parsed.highlights,
    }));
    if (parsed.themeId) {
      const t = COLOR_THEMES.find(theme => theme.id === parsed.themeId);
      if (t) setSelectedTheme(t);
    }
    if (parsed.styleId) {
      setSelectedStyle(parsed.styleId as PosterStyle);
    }
    setErrors({ title: '', location: '', price: '', highlights: '' });
    setCompositionVersion(0);
    showToast("Prompt optimized. Property details filled!", "success");
    
    confetti({
      particleCount: 35,
      spread: 35,
      origin: { y: 0.8 },
      colors: ['#D4AF37', '#C05C46']
    });
  };

  const validateForm = (): boolean => {
    let isValid = true;
    const newErrors = { title: '', location: '', price: '', highlights: '' };

    if (!formData.title.trim()) {
      newErrors.title = "Property name & type is required.";
      isValid = false;
    }
    if (!formData.location.trim()) {
      newErrors.location = "Location is required.";
      isValid = false;
    }
    if (!formData.price.trim()) {
      newErrors.price = "Listing price is required.";
      isValid = false;
    }
    if (!formData.highlights.trim()) {
      newErrors.highlights = "Highlights features are required.";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleGenerate = () => {
    if (!validateForm()) {
      showToast("Please fill in all four required property fields.", "warning");
      return;
    }

    // Capture and apply design instructions also on post generation
    if (instructions.trim()) {
      const parsed = parseInstructions(instructions);
      setParsedInstructions(parsed);
      
      if (parsed.themeId) {
        const t = COLOR_THEMES.find(theme => theme.id === parsed.themeId);
        if (t) setSelectedTheme(t);
      }
      if (parsed.styleId) {
        setSelectedStyle(parsed.styleId);
      }
    }

    setIsGenerated(true);
    showToast("Your property creative is ready.", "success");
    
    // Sparkle effect on first generation!
    confetti({
      particleCount: 50,
      angle: 60,
      spread: 55,
      origin: { x: 0.1, y: 0.8 },
      colors: ['#C05C46', '#D4AF37', '#1A352B']
    });
    confetti({
      particleCount: 50,
      angle: 120,
      spread: 55,
      origin: { x: 0.9, y: 0.8 },
      colors: ['#C05C46', '#D4AF37', '#1A352B']
    });
  };
  const handleApplyInstructions = () => {
    if (!instructions.trim()) {
      showToast("Please enter design instructions before applying.", "warning");
      return;
    }

    const parsed = parseInstructions(instructions);
    setParsedInstructions(parsed);

    // Sync state theme
    const detailsList: string[] = [];
    if (parsed.themeId) {
      const t = COLOR_THEMES.find(theme => theme.id === parsed.themeId);
      if (t) {
        setSelectedTheme(t);
        detailsList.push(`✓ ${t.name}`);
      }
    }

    // Sync state style
    if (parsed.styleId) {
      setSelectedStyle(parsed.styleId);
      detailsList.push(`✓ ${parsed.styleId.charAt(0).toUpperCase() + parsed.styleId.slice(1)} style`);
    }

    // Output styling details in toast alert (only display detected items)
    if (parsed.priceScale) {
      detailsList.push(`✓ ${parsed.priceScale.charAt(0).toUpperCase() + parsed.priceScale.slice(1)} price`);
    }
    if (parsed.pricePosition) {
      detailsList.push(`✓ Price moved to ${parsed.pricePosition}`);
    }
    if (parsed.titleScale) {
      detailsList.push(`✓ Huge title`);
    }
    if (parsed.titleAlignment) {
      detailsList.push(`✓ ${parsed.titleAlignment.charAt(0).toUpperCase() + parsed.titleAlignment.slice(1)} title`);
    }
    if (parsed.titlePosition) {
      detailsList.push(`✓ Title moved to ${parsed.titlePosition}`);
    }
    if (parsed.imageFilter === 'grayscale') {
      detailsList.push(`✓ Monochrome image`);
    }
    if (parsed.imageOverlay === 'dark') {
      detailsList.push(`✓ Dark image`);
    } else if (parsed.imageOverlay === 'light') {
      detailsList.push(`✓ Light image`);
    }
    if (parsed.showContact === false) {
      detailsList.push(`✓ Contact hidden`);
    } else if (parsed.showContact === true) {
      detailsList.push(`✓ Contact shown`);
    }
    if (parsed.spacing) {
      detailsList.push(`✓ ${parsed.spacing.charAt(0).toUpperCase() + parsed.spacing.slice(1)} spacing`);
    }
    if (parsed.detailsDensity) {
      detailsList.push(`✓ ${parsed.detailsDensity.charAt(0).toUpperCase() + parsed.detailsDensity.slice(1)} details`);
    }

    if (detailsList.length > 0) {
      showToast(`Changes understood:\n${detailsList.join('\n')}`, "success");
    } else {
      showToast("Design instructions applied.", "success");
    }

    if (!isGenerated) {
      setIsGenerated(true);
    }
  };

  const handleStyleChange = (s: PosterStyle) => {
    setSelectedStyle(s);
    setCompositionVersion(0); // Reset version when style changes
  };

  const handleNextVersion = () => {
    setCompositionVersion((prev) => (prev + 1) % 4);
    showToast("Switched layout composition version.", "success");
  };

  const scrollToForm = () => {
    const element = document.getElementById('property-workspace');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] pb-16 flex flex-col font-sans select-text">
      
      {/* Elegance Header */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {/* Intro Landing Section (Compact) */}
      <section className="bg-gradient-to-b from-[#F2ECE4] to-[#FAF8F5] py-10 px-6 border-b border-sand-300/40 text-center select-none">
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-charcoal-900 tracking-tight leading-tight max-w-2xl">
            Turn property details into beautiful marketing creatives.
          </h2>
          
          <p className="text-sm md:text-base text-sand-500 font-sans tracking-wide mt-4 max-w-lg leading-relaxed">
            Create ready-to-share real-estate posts for Instagram, WhatsApp and print media — in seconds. Built for brokers and agency marketers.
          </p>

          <button
            onClick={scrollToForm}
            className="mt-6 flex items-center gap-2 bg-charcoal-900 hover:bg-charcoal-800 text-cream-50 text-xs font-bold tracking-widest uppercase px-6 py-3.5 rounded-sm transition-all duration-200 hover:translate-y-[1px]"
          >
            Create a Post
            <ArrowDown className="h-4.5 w-4.5 text-terracotta-500" />
          </button>
        </div>
      </section>

      {/* Main Workspace Frame */}
      <main id="property-workspace" className="max-w-7xl w-full mx-auto px-4 md:px-8 mt-8 flex-1">
        
        {/* Toggle between Maker and Copilot Views */}
        {activeTab === 'maker' ? (
          
          /* POST MAKER GRID: 2 Column Desktop Layout */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Workspace Panel: 40% Form & Customizer */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Step 1: Input details */}
              <PropertyForm
                formData={formData}
                onChange={handleInputChange}
                onSetSample={handleSetSample}
                errors={errors}
                isGenerated={isGenerated}
                onGenerate={handleGenerate}
                onOptimizeFromPrompt={handleOptimizeFromPrompt}
              />
              
              {/* Step 2: Make it yours Panel */}
              <div className="space-y-4">
                <div className="border-b border-sand-300 pb-2">
                  <h3 className="text-lg font-serif font-semibold text-charcoal-900 tracking-wide uppercase">
                    Make It Yours
                  </h3>
                  <p className="text-xs text-sand-500 font-sans">
                    Personalize themes, layouts, shapes, and directives.
                  </p>
                </div>
                
                <Customizer
                  selectedTheme={selectedTheme}
                  onThemeChange={setSelectedTheme}
                  selectedStyle={selectedStyle}
                  onStyleChange={handleStyleChange}
                  selectedSize={selectedSize}
                  onSizeChange={setSelectedSize}
                  customWidth={customWidth}
                  onCustomWidthChange={setCustomWidth}
                  customHeight={customHeight}
                  onCustomHeightChange={setCustomHeight}
                  instructions={instructions}
                  onInstructionsChange={setInstructions}
                  onApplyInstructions={handleApplyInstructions}
                />
              </div>

            </div>

            {/* Right Live Preview Panel: 60% Visual Centerpiece */}
            <div className="lg:col-span-7 lg:sticky lg:top-24">
              <PosterPreview
                formData={formData}
                theme={selectedTheme}
                style={selectedStyle}
                size={selectedSize}
                customWidth={customWidth}
                customHeight={customHeight}
                instructions={instructions}
                isGenerated={isGenerated}
                onShowToast={showToast}
                onRegenerate={handleGenerate}
                compositionVersion={compositionVersion}
                onNextVersion={handleNextVersion}
                parsedInstructions={parsedInstructions}
              />
            </div>

          </div>
        ) : (
          
          /* MARKETING COPILOT PANEL (Task 2 deliverables) */
          <CopilotTab
            propertyDetails={formData}
            onShowToast={showToast}
            defaultVariation={selectedStyle}
          />
        )}

      </main>

      {/* Toast Alert Popups */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

    </div>
  );
}

export default App;
