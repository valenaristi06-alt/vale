import { Ionicons } from "@expo/vector-icons";
import { type StyleProp, type TextStyle } from "react-native";

export type SymbolName =
  | string
  | { ios: string; android: string; web: string };

const iconMap: Record<string, keyof typeof Ionicons.glyphMap> = {
  sparkles: "sparkles-outline",
  plus: "add",
  add: "add",
  car: "car-outline",
  "car.fill": "car",
  "cup.and.saucer.fill": "cafe-outline",
  local_cafe: "cafe-outline",
  basket: "basket-outline",
  "basket.fill": "basket",
  shopping_basket: "basket-outline",
  airplane: "airplane-outline",
  flight: "airplane-outline",
  leaf: "leaf-outline",
  "leaf.fill": "leaf",
  eco: "leaf-outline",
  flame: "flame",
  "flame.fill": "flame",
  local_fire_department: "flame",
  "wand.and.stars": "sparkles-outline",
  auto_awesome: "sparkles-outline",
  directions_car: "car-outline",
  mic: "mic-outline",
  camera: "camera-outline",
  checkmark: "checkmark",
  restaurant: "restaurant-outline",
  card: "card-outline",
  cash: "cash-outline",
};

type SymbolIconProps = {
  name: SymbolName;
  size?: number;
  color: string;
  style?: StyleProp<TextStyle>;
};

export function SymbolIcon({ name, size = 20, color, style }: SymbolIconProps) {
  const key = typeof name === "string" ? name : name.ios;
  const ionName = iconMap[key] ?? "ellipse-outline";

  return <Ionicons name={ionName} size={size} color={color} style={style} />;
}
