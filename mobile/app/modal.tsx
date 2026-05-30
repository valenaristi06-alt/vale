import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useMemo, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { SymbolIcon } from "@/components/ui/SymbolIcon";
import { palette } from "@/constants/theme";
import { useColorScheme } from "@/components/useColorScheme";
import { lightTap, mediumTap, softSuccess } from "@/lib/haptics";

type ParsedExpense = {
  merchant: string;
  amount: number | null;
  category: string;
  paymentType: string;
  pattern: string;
  confidence: number;
};

const categoryRules = [
  { category: "Transporte", icon: "car.fill", words: ["uber", "taxi", "didi", "cabify"] },
  { category: "Café", icon: "cup.and.saucer.fill", words: ["cafe", "café", "coffee", "starbucks"] },
  { category: "Super", icon: "basket.fill", words: ["groceries", "super", "soriana", "walmart", "mercado"] },
  { category: "Comida", icon: "restaurant", words: ["sushi", "tacos", "pizza", "restaurant", "restaurante"] },
];

const examples = ["Uber 350", "Café 180", "Sushi 800", "Groceries 2400"];

export default function QuickAddModal() {
  const insets = useSafeAreaInsets();
  const scheme = useColorScheme() ?? "light";
  const colors = palette[scheme];
  const [value, setValue] = useState("");
  const [saved, setSaved] = useState(false);
  const [captureMode, setCaptureMode] = useState<"typing" | "voice" | "receipt">("typing");
  const parsed = useMemo(() => parseExpense(value), [value]);
  const canSave = Boolean(parsed.amount && parsed.merchant);

  const close = () => {
    void mediumTap();
    router.back();
  };

  const save = () => {
    if (!canSave) return;
    void softSuccess();
    setSaved(true);
    setTimeout(() => router.back(), 650);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={[styles.root, { backgroundColor: colors.canvas, paddingTop: insets.top + 12 }]}
    >
      <StatusBar style={scheme === "dark" ? "light" : "dark"} />
      <View style={styles.handle} />

      <View style={styles.header}>
        <Text style={[styles.kicker, { color: colors.sage }]}>Gasto rápido</Text>
        <Text style={[styles.title, { color: colors.ink }]}>
          Escribe como hablas.
        </Text>
        <Text style={[styles.subtitle, { color: colors.inkMuted }]}>
          Menos de 2 segundos. Vale detecta monto, categoría y patrón.
        </Text>
      </View>

      <View style={[styles.inputShell, { backgroundColor: colors.surface }, shadow(colors.ink)]}>
        <TextInput
          value={value}
          onChangeText={(text) => {
            setSaved(false);
            setCaptureMode("typing");
            setValue(text);
          }}
          placeholder={captureMode === "voice" ? "Escuchando..." : "Uber 350"}
          placeholderTextColor={colors.inkFaint}
          autoFocus
          returnKeyType="done"
          keyboardType="default"
          onSubmitEditing={save}
          style={[styles.input, { color: colors.ink }]}
        />
        <Pressable
          onPress={() => {
            void lightTap();
            setSaved(false);
            setCaptureMode("voice");
          }}
          style={[
            styles.voiceButton,
            {
              backgroundColor:
                captureMode === "voice" ? colors.sage : colors.sageSoft,
            },
          ]}
        >
          <SymbolIcon
            name="mic"
            size={20}
            color={captureMode === "voice" ? "#FFFFFF" : colors.sage}
          />
        </Pressable>
      </View>

      <View style={styles.quickRow}>
        {examples.map((example) => (
          <Pressable
            key={example}
            onPress={() => {
              void lightTap();
              setCaptureMode("typing");
              setValue(example);
            }}
            style={[styles.chip, { backgroundColor: colors.surface }]}
          >
            <Text style={[styles.chipText, { color: colors.inkMuted }]}>
              {example}
            </Text>
          </Pressable>
        ))}
      </View>

      <View style={[styles.detectCard, { backgroundColor: colors.insightTint }]}>
        <View style={[styles.detectIcon, { backgroundColor: colors.sageSoft }]}>
          <SymbolIcon name={categoryIcon(parsed.category)} size={20} color={colors.sage} />
        </View>
        <View style={styles.detectCopy}>
          <Text style={[styles.detectLabel, { color: colors.sage }]}>
            Detección inteligente
          </Text>
          <Text style={[styles.detectTitle, { color: colors.ink }]}>
            {captureMode === "voice" && !parsed.amount
              ? "Escuchando tu gasto"
              : captureMode === "receipt" && !parsed.amount
                ? "Listo para escanear ticket"
                : parsed.amount
              ? `${parsed.merchant} · ${formatAmount(parsed.amount)}`
              : "Esperando gasto"}
          </Text>
          <Text style={[styles.detectMeta, { color: colors.inkMuted }]}>
            {captureMode === "voice" && !parsed.amount
              ? "Di algo como: “Uber 350”"
              : captureMode === "receipt" && !parsed.amount
                ? "OCR pendiente de conectar"
                : `${parsed.category} · ${parsed.paymentType} · ${parsed.pattern}`}
          </Text>
        </View>
        <Text style={[styles.confidence, { color: colors.sage }]}>
          {parsed.confidence}%
        </Text>
      </View>

      <View style={styles.actionsGrid}>
        <ActionTile
          label="Voz"
          caption="“Gasté 800 en sushi”"
          icon="mic"
          color={colors.sage}
          bg={colors.surface}
          onPress={() => {
            void lightTap();
            setSaved(false);
            setCaptureMode("voice");
          }}
        />
        <ActionTile
          label="Ticket"
          caption="OCR con cámara"
          icon="camera"
          color={colors.sage}
          bg={colors.surface}
          onPress={() => {
            void lightTap();
            setSaved(false);
            setCaptureMode("receipt");
          }}
        />
      </View>

      <View style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>
        <Pressable onPress={close} style={styles.cancelButton}>
          <Text style={[styles.cancelText, { color: colors.inkMuted }]}>Cancelar</Text>
        </Pressable>
        <Pressable
          onPress={save}
          disabled={!canSave}
          style={[
            styles.saveButton,
            {
              backgroundColor: saved ? colors.sage : colors.ink,
              opacity: canSave ? 1 : 0.35,
            },
          ]}
        >
          <SymbolIcon
            name={saved ? "checkmark" : "plus"}
            size={18}
            color="#FFFFFF"
          />
          <Text style={styles.saveText}>
            {saved ? "Guardado" : "Guardar"}
          </Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

function parseExpense(text: string): ParsedExpense {
  const normalized = text.trim();
  const amountMatch = normalized.match(/(\d+(?:[.,]\d+)?)/);
  const amount = amountMatch ? Number(amountMatch[1].replace(",", ".")) : null;
  const merchant = normalized
    .replace(/(\d+(?:[.,]\d+)?)/, "")
    .replace(/spent|gast[eé]|pesos|on|en/gi, "")
    .trim();
  const lower = normalized.toLowerCase();
  const rule = categoryRules.find((item) =>
    item.words.some((word) => lower.includes(word)),
  );

  return {
    merchant: merchant || (amount ? "Gasto" : ""),
    amount,
    category: rule?.category ?? (amount ? "General" : "Categoría"),
    paymentType: amount && amount > 1000 ? "Tarjeta probable" : "Pago habitual",
    pattern: rule ? "Patrón conocido" : amount ? "Nuevo patrón" : "Sin datos",
    confidence: amount ? (rule ? 96 : 82) : 0,
  };
}

function categoryIcon(category: string) {
  return categoryRules.find((item) => item.category === category)?.icon ?? "sparkles";
}

function formatAmount(amount: number) {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0,
  }).format(amount);
}

function ActionTile({
  label,
  caption,
  icon,
  color,
  bg,
  onPress,
}: {
  label: string;
  caption: string;
  icon: string;
  color: string;
  bg: string;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={[styles.actionTile, { backgroundColor: bg }]}>
      <SymbolIcon name={icon} size={21} color={color} />
      <Text style={styles.actionLabel}>{label}</Text>
      <Text style={styles.actionCaption}>{caption}</Text>
    </Pressable>
  );
}

function shadow(color: string) {
  return {
    shadowColor: color,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.08,
    shadowRadius: 32,
    elevation: 8,
  };
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    paddingHorizontal: 24,
  },
  handle: {
    alignSelf: "center",
    width: 38,
    height: 5,
    borderRadius: 999,
    backgroundColor: "rgba(28,28,30,0.12)",
    marginBottom: 28,
  },
  header: {
    marginBottom: 28,
  },
  kicker: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.1,
    textTransform: "uppercase",
    marginBottom: 10,
  },
  title: {
    fontSize: 34,
    lineHeight: 40,
    fontWeight: "600",
    letterSpacing: -0.8,
  },
  subtitle: {
    marginTop: 10,
    fontSize: 16,
    lineHeight: 23,
  },
  inputShell: {
    minHeight: 78,
    borderRadius: 28,
    paddingLeft: 22,
    paddingRight: 12,
    flexDirection: "row",
    alignItems: "center",
  },
  input: {
    flex: 1,
    fontSize: 28,
    lineHeight: 34,
    fontWeight: "600",
    letterSpacing: -0.5,
    paddingVertical: 18,
  },
  voiceButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  quickRow: {
    marginTop: 14,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  chip: {
    borderRadius: 999,
    paddingHorizontal: 13,
    paddingVertical: 8,
  },
  chipText: {
    fontSize: 13,
    fontWeight: "500",
  },
  detectCard: {
    marginTop: 22,
    borderRadius: 26,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  detectIcon: {
    width: 44,
    height: 44,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  detectCopy: {
    flex: 1,
  },
  detectLabel: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  detectTitle: {
    marginTop: 5,
    fontSize: 17,
    fontWeight: "600",
  },
  detectMeta: {
    marginTop: 4,
    fontSize: 13,
    lineHeight: 18,
  },
  confidence: {
    fontSize: 13,
    fontWeight: "700",
  },
  actionsGrid: {
    marginTop: 14,
    flexDirection: "row",
    gap: 12,
  },
  actionTile: {
    flex: 1,
    minHeight: 112,
    borderRadius: 24,
    padding: 16,
    justifyContent: "space-between",
  },
  actionLabel: {
    marginTop: 12,
    fontSize: 16,
    fontWeight: "600",
    color: "#1C1C1E",
  },
  actionCaption: {
    marginTop: 4,
    fontSize: 12,
    lineHeight: 17,
    color: "#6E6E73",
  },
  footer: {
    marginTop: "auto",
    flexDirection: "row",
    gap: 12,
    paddingTop: 20,
  },
  cancelButton: {
    flex: 1,
    height: 54,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
  },
  cancelText: {
    fontSize: 16,
    fontWeight: "600",
  },
  saveButton: {
    flex: 1.4,
    height: 54,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
  },
  saveText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
});
