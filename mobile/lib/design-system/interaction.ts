import { press } from "@/constants/design-system";

export function pressedOpacity(pressed: boolean) {
  return pressed ? press.opacity : 1;
}

export function pressedScale(pressed: boolean, strong = false) {
  return pressed ? (strong ? press.scaleStrong : press.scale) : 1;
}
