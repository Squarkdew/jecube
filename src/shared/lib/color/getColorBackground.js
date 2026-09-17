export function getColorBackground(colors) {
  if (!Array.isArray(colors) || colors.length === 0) {
    return "transparent";
  }

  const validColors = colors.filter((color) => color?.hex);

  if (validColors.length === 0) {
    return "transparent";
  }

  if (validColors.length === 1) {
    return validColors[0].hex;
  }

  return `linear-gradient(
      135deg,
      ${validColors[0].hex} 0%,
      ${validColors[0].hex} 50%,
      ${validColors[1].hex} 50%,
      ${validColors[1].hex} 100%
    )`;
}
