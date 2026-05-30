import { TextInput, type TextInputProps, View } from "react-native";

import { Text } from "@/components/design-system/Text";
import { radius } from "@/constants/design-system";
import { useDesignTheme } from "@/lib/design-system/useDesignTheme";
import { cn } from "@/lib/cn";

type TextFieldProps = TextInputProps & {
  label?: string;
  hint?: string;
  error?: string;
  className?: string;
};

export function TextField({
  label,
  hint,
  error,
  className = "",
  style,
  ...props
}: TextFieldProps) {
  const { colors } = useDesignTheme();

  return (
    <View className={cn("gap-2", className)}>
      {label ? (
        <Text variant="footnote" muted>
          {label}
        </Text>
      ) : null}
      <TextInput
        placeholderTextColor={colors.inkFaint}
        style={[
          {
            color: colors.ink,
            backgroundColor: colors.surface,
            borderColor: error ? colors.destructive : colors.border,
            borderWidth: 1,
            borderRadius: radius.input,
            paddingHorizontal: 20,
            paddingVertical: 18,
            fontSize: 17,
            lineHeight: 24,
          },
          style,
        ]}
        {...props}
      />
      {error ? (
        <Text variant="caption" style={{ color: colors.destructive }}>
          {error}
        </Text>
      ) : hint ? (
        <Text variant="caption" muted>
          {hint}
        </Text>
      ) : null}
    </View>
  );
}
