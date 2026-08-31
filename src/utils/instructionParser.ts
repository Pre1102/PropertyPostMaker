import type { ParsedInstructions } from '../types';

/**
 * Deterministic layout parser that decodes natural-language visual styling directives
 * into configuration states. Client-side, zero external API dependencies.
 */
export const parseInstructions = (text: string): ParsedInstructions => {
  const instr: ParsedInstructions = {};
  const lower = text.toLowerCase();

  // Helper to check if a color is applied globally
  const isGlobalColor = (synonyms: string[]): boolean => {
    // If the sentence strictly matches a synonym or says "make it <synonym>", "make background <synonym>", etc.
    for (const syn of synonyms) {
      if (lower.includes(syn)) {
        // Exclude local styling, e.g. "title is green" or "price is gold"
        // If they specifically targeted title/price, it's not a global layout theme
        if (syn === 'green' && (lower.includes('title green') || lower.includes('heading green') || lower.includes('price green') || lower.includes('highlights green') || lower.includes('text green'))) {
          continue;
        }
        if (syn === 'gold' && (lower.includes('title gold') || lower.includes('heading gold') || lower.includes('price gold') || lower.includes('highlights gold') || lower.includes('text gold'))) {
          continue;
        }
        if (syn === 'pink' && (lower.includes('title pink') || lower.includes('heading pink') || lower.includes('price pink') || lower.includes('highlights pink') || lower.includes('text pink'))) {
          continue;
        }
        if (syn === 'orange' && (lower.includes('title orange') || lower.includes('heading orange') || lower.includes('price orange') || lower.includes('highlights orange') || lower.includes('text orange'))) {
          continue;
        }
        if (syn === 'red' && (lower.includes('title red') || lower.includes('heading red') || lower.includes('price red') || lower.includes('highlights red') || lower.includes('text red'))) {
          continue;
        }
        if (syn === 'mustard' && (lower.includes('title mustard') || lower.includes('heading mustard') || lower.includes('price mustard') || lower.includes('highlights mustard') || lower.includes('text mustard'))) {
          continue;
        }
        if (syn === 'plum' && (lower.includes('title plum') || lower.includes('heading plum') || lower.includes('price plum') || lower.includes('highlights plum') || lower.includes('text plum'))) {
          continue;
        }
        if (syn === 'wine' && (lower.includes('title wine') || lower.includes('heading wine') || lower.includes('price wine') || lower.includes('highlights wine') || lower.includes('text wine'))) {
          continue;
        }
        if (syn === 'burgundy' && (lower.includes('title burgundy') || lower.includes('heading burgundy') || lower.includes('price burgundy') || lower.includes('highlights burgundy') || lower.includes('text burgundy'))) {
          continue;
        }
        if (syn === 'charcoal' && (lower.includes('title charcoal') || lower.includes('heading charcoal') || lower.includes('price charcoal') || lower.includes('highlights charcoal') || lower.includes('text charcoal'))) {
          continue;
        }

        return true;
      }
    }
    return false;
  };

  // 1. Color Themes mapping
  if (isGlobalColor(['black and gold', 'black & gold', 'dark luxury', 'gold luxury'])) {
    instr.themeId = 'black-gold';
  } else if (isGlobalColor(['deep green', 'forest green', 'earthy green', 'green theme', 'green background', 'green poster', 'green design', 'green layout', 'green palette'])) {
    // If just "green" is mentioned but not specifically excluded
    if (lower.includes('green') && !lower.includes('title green') && !lower.includes('price green') && !lower.includes('text green') && !lower.includes('heading green')) {
      instr.themeId = 'forest-cream';
    }
  } else if (isGlobalColor(['warm terracotta', 'warm orange', 'warm red', 'orange background', 'orange theme', 'red background', 'red theme', 'terracotta', 'orange poster', 'red poster', 'cream background', 'off white background', 'ivory background'])) {
    instr.themeId = 'terracotta-cream';
  } else if (isGlobalColor(['warm mustard', 'golden mustard', 'mustard theme', 'mustard background', 'mustard poster', 'mustard layout', 'charcoal background', 'charcoal theme'])) {
    instr.themeId = 'mustard-charcoal';
  } else if (isGlobalColor(['deep plum', 'wine', 'burgundy', 'plum theme', 'plum background', 'wine theme', 'burgundy theme', 'sand theme'])) {
    instr.themeId = 'plum-sand';
  } else if (isGlobalColor(['pink background', 'pink theme', 'pink poster', 'pink blush', 'pink color', 'pinkish background'])) {
    // If just "pink" is mentioned
    if (lower.includes('pink') && !lower.includes('title pink') && !lower.includes('price pink') && !lower.includes('text pink') && !lower.includes('heading pink')) {
      instr.themeId = 'pink-blush';
    }
  } else if (lower.includes('theme custom') || lower.includes('custom theme')) {
    instr.themeId = 'custom';
  }

  // 2. Poster Styles mapping
  // "premium real estate magazine", "real estate magazine", "editorial", "magazine cover", "high-end magazine", "luxury magazine" => premium + spacing=spacious
  if (
    lower.includes('real estate magazine') ||
    lower.includes('editorial') ||
    lower.includes('magazine cover') ||
    lower.includes('high-end magazine') ||
    lower.includes('luxury magazine') ||
    lower.includes('premium magazine')
  ) {
    instr.styleId = 'premium';
    instr.spacing = 'spacious';
  } else if (lower.includes('luxury style') || lower.includes('luxury layout') || lower.includes('expensive') || lower.includes('luxurious')) {
    instr.styleId = 'luxury';
  } else if (lower.includes('modern style') || lower.includes('modern layout') || lower.includes('contemporary') || (lower.includes('modern') && !lower.includes('moderately'))) {
    instr.styleId = 'modern';
  } else if (lower.includes('minimal style') || lower.includes('minimal layout') || lower.includes('empty space') || lower.includes('minimal design') || lower.includes('minimalist') || (lower.includes('minimal') && !lower.includes('minimal details'))) {
    instr.styleId = 'minimal';
  } else if (lower.includes('elegant style') || lower.includes('elegant layout') || lower.includes('classy') || lower.includes('sophisticated') || lower.includes('elegant')) {
    instr.styleId = 'elegant';
  } else if (lower.includes('bold style') || lower.includes('bold layout') || lower.includes('dramatic') || lower.includes('attention grabbing') || lower.includes('bold')) {
    instr.styleId = 'bold';
  } else if (lower.includes('premium style') || lower.includes('premium layout')) {
    instr.styleId = 'premium';
  }

  // 3. Layout Options mapping
  // Title Alignment & Scale
  if (lower.includes('center the title') || lower.includes('put title in the middle') || lower.includes('center title') || lower.includes('center heading') || lower.includes('centered title') || lower.includes('title centered')) {
    instr.titleAlignment = 'center';
  } else if (lower.includes('left align title') || lower.includes('align title left') || lower.includes('title left') || lower.includes('left title') || lower.includes('title left align')) {
    instr.titleAlignment = 'left';
  } else if (lower.includes('right align title') || lower.includes('align heading right') || lower.includes('title right') || lower.includes('right title') || lower.includes('title right align')) {
    instr.titleAlignment = 'right';
  }

  // Title Position
  if (lower.includes('title at top') || lower.includes('put title on top') || lower.includes('move title to top') || lower.includes('title at the top')) {
    instr.titlePosition = 'top';
  } else if (lower.includes('title at bottom') || lower.includes('put title below') || lower.includes('move title down')) {
    instr.titlePosition = 'bottom';
  }

  // Title Scale
  if (
    lower.includes('large title') ||
    lower.includes('huge title') ||
    lower.includes('big heading') ||
    lower.includes('make the property name bigger') ||
    lower.includes('emphasize the title') ||
    lower.includes('make the heading stand out') ||
    lower.includes('big title') ||
    lower.includes('bigger title')
  ) {
    instr.titleScale = 'xlarge';
  }

  // Price Scale
  if (
    lower.includes('make price huge') ||
    lower.includes('make the price big') ||
    lower.includes('large price') ||
    lower.includes('huge price') ||
    lower.includes('price should stand out') ||
    lower.includes('emphasize the price') ||
    lower.includes('highlight the price') ||
    lower.includes('make price prominent') ||
    lower.includes('show the price bigger') ||
    lower.includes('price huge') ||
    lower.includes('big price') ||
    lower.includes('price is huge') ||
    lower.includes('price becomes larger') ||
    lower.includes('price bigger')
  ) {
    instr.priceScale = 'huge';
  } else if (lower.includes('small price') || lower.includes('subtle price') || lower.includes('make the price less prominent') || lower.includes('less prominent price') || lower.includes('price smaller')) {
    instr.priceScale = 'subtle';
  }

  // Price Position
  if (lower.includes('price at top') || lower.includes('put price on top') || lower.includes('move price to the top') || lower.includes('price should be at the top') || lower.includes('price top') || lower.includes('price on top')) {
    instr.pricePosition = 'top';
  } else if (lower.includes('price at bottom') || lower.includes('put price below') || lower.includes('move price down') || lower.includes('price below') || lower.includes('price bottom') || lower.includes('price down')) {
    instr.pricePosition = 'bottom';
  }

  // Toggles
  if (
    lower.includes('hide contact') ||
    lower.includes('hide phone') ||
    lower.includes('don\'t show phone') ||
    lower.includes('remove contact') ||
    lower.includes('remove my number') ||
    lower.includes('don\'t display the phone number') ||
    lower.includes('hide the phone number') ||
    lower.includes('clean footer') ||
    lower.includes('no contact')
  ) {
    instr.showContact = false;
  } else if (
    lower.includes('show contact') ||
    lower.includes('keep phone number') ||
    lower.includes('show my number') ||
    lower.includes('show phone') ||
    lower.includes('with contact')
  ) {
    instr.showContact = true;
  }

  // Image Filter
  if (lower.includes('black and white image') || lower.includes('grayscale photo') || lower.includes('make photo monochrome') || lower.includes('monochrome photo') || lower.includes('monochrome image') || lower.includes('grayscale') || lower.includes('b&w')) {
    instr.imageFilter = 'grayscale';
  } else if (lower.includes('high contrast image') || lower.includes('contrast image') || lower.includes('contrasty photo')) {
    instr.imageFilter = 'contrast';
  }

  // Image Overlay
  if (lower.includes('make image darker') || lower.includes('darken the photo') || lower.includes('dark image') || lower.includes('add dark overlay') || lower.includes('dark overlay') || lower.includes('darken image') || lower.includes('dim image')) {
    instr.imageOverlay = 'dark';
  } else if (lower.includes('make image lighter') || lower.includes('bright image') || lower.includes('lighten the photo') || lower.includes('lighten image') || lower.includes('bright photo') || lower.includes('light overlay')) {
    instr.imageOverlay = 'light';
  } else if (lower.includes('gradient image') || lower.includes('gradient overlay')) {
    instr.imageOverlay = 'gradient';
  }

  // Image Size
  if (lower.includes('large image') || lower.includes('hero image') || lower.includes('make the photo dominant') || lower.includes('dominant image') || lower.includes('image dominant') || lower.includes('big image') || lower.includes('hero photo')) {
    instr.imageSize = 'large';
  }

  // Spacing
  if (lower.includes('more whitespace') || lower.includes('lots of whitespace') || lower.includes('airy') || lower.includes('spacious') || lower.includes('clean and open') || lower.includes('more empty space') || lower.includes('spacious layout')) {
    instr.spacing = 'spacious';
  } else if (lower.includes('compact') || lower.includes('fit more information') || lower.includes('less whitespace') || lower.includes('tighter layout') || lower.includes('tight spacing') || lower.includes('compact spacing')) {
    instr.spacing = 'compact';
  }

  // Details Density
  if (lower.includes('minimal details') || lower.includes('show fewer details') || lower.includes('keep it simple') || lower.includes('remove unnecessary information') || lower.includes('fewer details') || lower.includes('simple details')) {
    instr.detailsDensity = 'minimal';
  } else if (lower.includes('show all details') || lower.includes('more information') || lower.includes('detailed') || lower.includes('full details') || lower.includes('verbose details')) {
    instr.detailsDensity = 'detailed';
  }

  return instr;
};
