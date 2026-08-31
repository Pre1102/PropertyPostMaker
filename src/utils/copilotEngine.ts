import type { PropertyDetails, TargetAudienceId, PosterStyle, MarketingPackage } from '../types';

/**
 * Client-side "AI" generator for real-estate marketing copy packages.
 * Adapts to Target Audience segmentations and selected Creative Style variations.
 */
export const generateMarketingPackage = (
  property: PropertyDetails,
  audience: TargetAudienceId,
  variation: PosterStyle
): MarketingPackage => {
  const { title, location, price, highlights } = property;
  
  // Format details for fallback placeholders if inputs are blank
  const cleanTitle = title || "4 BHK Luxury Villa, Ansal Golf City";
  const cleanLocation = location || "Sushant Golf City, Lucknow";
  const cleanPrice = price || "₹2.5 Cr onwards";
  const cleanHighlights = highlights || "3000 sq.ft · Corner Plot · Ready to Move";

  // Parse city name dynamically from cleanLocation
  const locationParts = cleanLocation.split(',');
  const city = (locationParts[locationParts.length - 1] || "Lucknow").trim();
  const cityUpper = city.toUpperCase();

  // 1. DYNAMIC INSTAGRAM CAPTION
  let instagram = "";
  const instaHooks = {
    families: `🏡 The Perfect Place for Your Family to Grow! Discover this incredible home designed for beautiful memories.`,
    luxury: `👑 Unmatched elegance. Pre-launch details for an elite lifestyle statement. Experience luxury like never before.`,
    investors: `📈 High-Yield Opportunity Alert! A stellar addition to your premium real estate portfolio.`,
    'first-time': `🔑 Stop Renting, Start Owning! Step into your absolute dream home with this exceptional modern property.`,
    nris: `🇮🇳 Secure Your Roots. A premium lifestyle investment back home in India with world-class amenities.`
  }[audience];

  const instaBody = {
    editorial: `Elegantly designed and featuring premium finishes, this property makes an publication-worthy statement. Located at ${cleanLocation}, it offers a sophisticated balance of design, space, and premium convenience.\n\n✨ Features:\n📐 ${cleanHighlights}\n💰 Investment: ${cleanPrice}`,
    luxury: `Indulge in absolute grandeur. Situated in the ultra-prestigious hub of ${cleanLocation}, this magnificent property redefines high-end living. Crafted for those who accept nothing but the finest.\n\n✨ Elite Highlights:\n💎 Premium Specs: ${cleanHighlights}\n💎 Price: Exclusive Quote of ${cleanPrice}`,
    modern: `Sleek architecture meets urban lifestyle. This fresh property at ${cleanLocation} checkmarks all boxes for contemporary luxury. Highly functional split layouts and state-of-the-art styling.\n\n⚡ Property Details:\n▪️ Highlights: ${cleanHighlights}\n▪️ Value: ${cleanPrice}`,
    minimal: `Designed around the beauty of whitespace and clean geometry. Nestled privately in ${cleanLocation}, this home is a serene sanctuary away from the elements. Quiet prestige at its best.\n\n💬 Essentials:\n▫️ Details: ${cleanHighlights}\n▫️ Listing price: ${cleanPrice}`,
    elegant: `A classic masterpiece awaits. Set in a tree-lined avenue in ${cleanLocation}, this graceful residence captures timeless charm with all modern luxuries you expect.\n\n🌟 Signature Details:\n📜 Highlights: ${cleanHighlights}\n📜 Pricing: ${cleanPrice}`,
    bold: `💥 ATTENTION BUYERS: This is the hot deal you have been waiting for! Located in the booming corridor of ${cleanLocation}, this property features massive square footage and prime convenience.\n\n📞 Highlights: ${cleanHighlights}\n💰 Price: ${cleanPrice} ONLY!`,
    premium: `Presenting a premium market release at ${cleanLocation}. A rare combination of flawless construction quality, pristine landscaping, and top-tier connectivity. Built to highest standards.\n\n🔑 Property Overview:\n💎 Specs: ${cleanHighlights}\n💎 Value segment: ${cleanPrice}`
  }[variation];

  const instaCTA = {
    families: `💬 DM us now to schedule an exclusive walk-through with your family!\n📞 Call: +91 XXXXX XXXXX`,
    luxury: `💬 Serious inquiries only. DM for private previews and VIP inspection requests.\n📞 Hotline: +91 XXXXX XXXXX`,
    investors: `💬 DM for detailed financial sheets, projected rental yields, and booking schedules.\n📞 Call: +91 XXXXX XXXXX`,
    'first-time': `💬 Low downpayment calculations and home loan options available. DM to get started!\n📞 Call: +91 XXXXX XXXXX`,
    nris: `💬 Seamless digital tours, virtual closings, and legal assistance provided for NRIs. DM us today.\n📞 Call: +91 XXXXX XXXXX`
  }[audience];

  instagram = `${instaHooks}\n\n${instaBody}\n\n${instaCTA}`;

  // 2. WHATSAPP MARKETING MESSAGE
  let whatsapp = "";
  const whatsappHeadline = {
    families: `*🏡 FAMILY DREAM HOME IN ${cityUpper} 🏡*`,
    luxury: `*✨ EXCLUSIVE LUXURY RELEASE | ESTATE PROPERTIES ✨*`,
    investors: `*📈 PRIME INVESTMENT IN ${cityUpper} | 10%+ ROI POTENTIAL*`,
    'first-time': `*🔑 FIRST HOME OPPORTUNITY | EASY BOOKING*`,
    nris: `*🇮🇳 ELITE REAL ESTATE FOR NRI BUYERS | SPECIAL DEALS*`
  }[audience];

  whatsapp = `${whatsappHeadline}\n\nLooking for a premium property? Check out this brand new listing!\n\n🔹 *Property:* ${cleanTitle}\n📍 *Location:* ${cleanLocation}\n💰 *Price:* ${cleanPrice}\n✨ *Highlights:* ${cleanHighlights}\n\n_Why it suits you:_ \n`;

  const whatsappReason = {
    families: `✔️ Close to top CBSE schools, clinics, and landscaped parks.\n✔️ Gated community with 24/7 security and family-friendly recreation facilities.`,
    luxury: `✔️ Breathtaking premium designer interiors, Italian marble, and private lawn.\n✔️ High-status zip code with elite gentry and personalized concierge access.`,
    investors: `✔️ Located in rapid-apprentiation zone with high occupancy demand.\n✔️ Strong rental yields and massive capital appreciation expected in 2-3 years.`,
    'first-time': `✔️ Affordable luxury with flexible post-handover payment plans.\n✔️ Zero documentation hassle; comprehensive banking support with pre-approved loans.`,
    nris: `✔️ Completely hassle-free remote management and NRI-compliant process.\n✔️ Premium security, power backups, and capital appreciation shield for NRI wealth.`
  }[audience];

  whatsapp += `${whatsappReason}\n\n📞 _Get details: +91 XXXXX XXXXX (Estate Properties Brokerage)_`;

  // 3. SHORT DESCRIPTION
  let shortDesc = {
    families: `A spacious and secure community home at ${cleanLocation} offering ${cleanHighlights} at ${cleanPrice}. Ideal for families desiring luxury and comfort.`,
    luxury: `An ultra-private premium estate located in the highly exclusive ${cleanLocation}. Showcasing ${cleanHighlights} at a value of ${cleanPrice}, tailored for high-net-worth buyers.`,
    investors: `High-growth commercial-residential asset in ${cleanLocation}. Offered at ${cleanPrice} with premium specs of ${cleanHighlights}. Exceptional location with guaranteed appreciation.`,
    'first-time': `A wonderful entry-level luxury property in ${cleanLocation}. Featuring ${cleanHighlights} at a realistic ${cleanPrice}. Ready to move in with complete financial support.`,
    nris: `A premier Indian investment property at ${cleanLocation}. Blending ${cleanHighlights} with trusted branding at ${cleanPrice}. Effortless legal setups and remote management ready.`
  }[audience];

  // 4. LISTING DESCRIPTION (LONG)
  let listingDesc = "";
  const listingIntro = {
    families: `Estate Properties is proud to present a home tailored to complete family living. Located in the peaceful green avenues of ${cleanLocation}, this property provides the space, security, and warmth your family deserves.`,
    luxury: `Set within a gated private retreat at ${cleanLocation}, this magnificent residential marvel reflects the heights of prestige branding. Styled with editorial elegance, the property is designed to cater to high-society lifestyle standards.`,
    investors: `Presenting a high-demand investment asset in ${city}'s most promising real estate corridor. Strategically positioned at ${cleanLocation}, this property guarantees consistent market appreciation and immediate tenant appeal.`,
    'first-time': `Launch your homeownership journey in style. Located in the highly sought-after ${cleanLocation}, this residence gives you high-end amenities without the prohibitive price tag.`,
    nris: `Designed specifically to match overseas standards of luxury and infrastructure, this premium home in ${cleanLocation} offers NRIs the ultimate domestic base or asset holding.`
  }[audience];

  const listingHighlights = `This remarkable property features a layout of ${cleanTitle}. Crafted with precise attention to design, it offers a grand carpet area, premium fittings, and stunning ambient light. Highlights include:\n- ${cleanHighlights}\n- Uncompromised security structures\n- Premium fixtures and aesthetic finishes\n- Fast connectivity to expressways and medical networks.`;

  const listingOutro = `Priced competitively at ${cleanPrice}, this is a limited-time opportunity to invest in ${city}'s finest. Marketed by Estate Properties under agent Prerna Shirsath. Contact us at +91 XXXXX XXXXX to schedule a private tour today. All compliance and documentation legalities handled seamlessly.`;

  listingDesc = `${listingIntro}\n\n${listingHighlights}\n\n${listingOutro}`;

  // 5. HASHTAGS
  const baseHashtags = ['#EstateProperties', `#${city.replace(/\s+/g, '')}RealEstate`, '#PropertyPostMaker', '#PrernaShirsath', '#DreamHome'];
  const audienceHashtags = {
    families: ['#FamilyLiving', '#HomeSweetHome', '#SuburbanLife', '#GatedCommunity', '#HomesForFamilies'],
    luxury: ['#LuxuryRealEstate', '#LuxuryHome', '#ExclusiveLiving', '#MillionDollarListing', '#EliteHomes'],
    investors: ['#RealEstateInvestment', '#ROI', '#PropertyInvestor', '#CapitalAppreciation', '#InvestmentOpportunity'],
    'first-time': ['#FirstTimeHomeBuyer', '#OwnYourHome', '#AffordableLuxury', '#HomeBuying', '#NewListing'],
    nris: ['#NRIInvestment', '#NRILuxury', '#InvestInIndia', '#HomeInIndia', '#HeritageRealEstate']
  }[audience];

  const hashtags = [...baseHashtags, ...audienceHashtags];

  return {
    caption: instagram,
    whatsapp,
    shortDesc,
    listingDesc,
    hashtags
  };
};
