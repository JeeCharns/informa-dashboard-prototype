/**
 * MenuTooltip Component
 * Tooltip that appears on hover for menu items, showing the label text.
 */

export interface MenuTooltipProps {
  label: string;
  visible?: boolean;
}

export default function MenuTooltip({ label, visible = true }: MenuTooltipProps) {
  if (!visible) return null;

  return (
    <div
      className={`
        absolute left-16 top-1/2 -translate-y-1/2 z-50
        flex items-center gap-0 px-3 py-2 rounded-sm
        bg-neutral-950
        transition-opacity
        ${visible ? "opacity-100" : "opacity-0"}
      `}
    >
      {/* Arrow pointer */}
      <div
        className="absolute -left-1.5 top-1/2 -translate-y-1/2 w-3 h-3 bg-neutral-950"
        style={{
          clipPath: "polygon(100% 0, 100% 100%, 0 50%)",
        }}
      />

      <span className="text-body-5 text-white/90 whitespace-nowrap">{label}</span>
    </div>
  );
}
