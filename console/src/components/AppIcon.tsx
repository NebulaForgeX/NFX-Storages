import type { PulsoIcon } from "pulsoicon-react";

export type AppIconProps = {
  icon: PulsoIcon;
  size?: number | string;
  strokeWidth?: number;
  className?: string;
  color?: string;
  solid?: boolean;
};

/** PulsoIcon glyph with the console's default size and stroke; it animates when its button, link or menu item is hovered. */
function AppIcon({ icon: Icon, size = 18, strokeWidth = 1.75, className, color = "currentColor", solid }: AppIconProps) {
  return <Icon size={size} strokeWidth={strokeWidth} className={className} color={color} solid={solid} aria-hidden />;
}

AppIcon.displayName = "AppIcon";

export default AppIcon;
