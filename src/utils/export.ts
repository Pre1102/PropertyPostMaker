import { toBlob } from 'html-to-image';
import confetti from 'canvas-confetti';

/**
 * Downloads the property poster canvas element as a high-quality PNG.
 * 
 * @param elementId ID of the HTML node to capture
 * @param filename File name for the download
 * @returns Promise resolving to boolean success status
 */
export const downloadPosterAsPNG = async (elementId: string, filename: string): Promise<boolean> => {
  const node = document.getElementById(elementId);
  if (!node) {
    console.error(`Canvas node with ID "${elementId}" not found`);
    return false;
  }

  try {
    // Temporarily remove any scaling/transforms or constraints that html-to-image might trip on,
    // though since it parses details from the actual computed layout, we configure options for high quality.
    
    // We adjust pixel ratio to export high-definition image (2x scale)
    const options = {
      pixelRatio: 2,
      style: {
        transform: 'scale(1)',
        transformOrigin: 'top left',
      },
      cacheBust: true,
    };

    // Export node to binary blob
    const blob = await toBlob(node, options);
    if (!blob) {
      console.error('Failed to generate PNG Blob');
      return false;
    }
    
    const fileUrl = URL.createObjectURL(blob);
    
    // Create temporary link element to trigger browser download
    const link = document.createElement('a');
    link.download = `${filename}.png`;
    link.href = fileUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Clean up memory URL
    URL.revokeObjectURL(fileUrl);

    // Trigger celebratory success feedback!
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#C05C46', '#D4AF37', '#1A352B'] // Terracotta, Gold, Forest Green
    });

    return true;
  } catch (error) {
    console.error('Error exporting canvas as PNG:', error);
    return false;
  }
};
