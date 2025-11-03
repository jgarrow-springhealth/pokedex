import { useState, useEffect } from "react";

/**
 * Custom hook to handle Pokemon image loading with fallback support
 * @param imageUrl - The primary image URL (from pokemon.image)
 * @param pokemonId - The Pokemon ID to construct fallback URL
 * @returns Object containing the current image source and error handler
 */
export function usePokemonImage(imageUrl: string | null | undefined, pokemonId: number | null | undefined) {
  // image id needs to be 3 digits, so we need to pad with 0s
  const imageId = pokemonId?.toString().padStart(3, "0");
  
  // Fallback URL
  const fallbackImageUrl = `https://raw.githubusercontent.com/HybridShivam/Pokemon/master/assets/images/${imageId}.png`;
  
  // Track the current image URL and handle errors
  const [imgSrc, setImgSrc] = useState<string>(
    imageUrl ?? fallbackImageUrl
  );

  // Update image source when imageUrl or pokemonId changes
  useEffect(() => {
    setImgSrc(imageUrl ?? fallbackImageUrl);
  }, [imageUrl, fallbackImageUrl]);

  const handleImageError = () => {
    // Only switch to fallback if we're not already using it
    if (imgSrc !== fallbackImageUrl) {
      setImgSrc(fallbackImageUrl);
    }
  };

  return {
    src: imgSrc,
    onError: handleImageError,
  };
}
