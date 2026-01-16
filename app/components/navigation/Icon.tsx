/**
 * Icon Component
 * Renders Material Symbols icons with configurable size, weight, and color.
 */

export type IconProps = {
  name: string;
  size?: number;
  weight?: "light" | "regular";
  className?: string;
};

export default function Icon({ name, size = 20, weight = "regular", className = "" }: IconProps) {
  const fontFamily = weight === "light" ? "Material Symbols Outlined" : "Material Symbols Outlined";
  const fontWeight = weight === "light" ? 300 : 400;

  return (
    <span
      className={`flex items-center justify-center leading-none ${className}`}
      style={{
        fontFamily: `"${fontFamily}"`,
        fontSize: size * 0.9,
        fontWeight,
        width: size,
        height: size,
        fontVariationSettings: weight === "light" ? "'wght' 300" : "'wght' 400",
      }}
    >
      {name}
    </span>
  );
}
