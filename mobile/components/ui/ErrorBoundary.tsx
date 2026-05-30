import { Component, type ErrorInfo, type ReactNode } from "react";
import { ScrollView, Text, View } from "react-native";

type Props = { children: ReactNode };
type State = { error: Error | null };

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("[Vale ErrorBoundary]", error, info.componentStack);
  }

  render() {
    if (this.state.error) {
      return (
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent: "center",
            padding: 24,
            backgroundColor: "#F6F5F2",
          }}
        >
          <Text style={{ fontSize: 20, fontWeight: "600", marginBottom: 12 }}>
            Algo falló al cargar
          </Text>
          <Text style={{ fontSize: 14, color: "#6B6B70", lineHeight: 22 }}>
            {this.state.error.message}
          </Text>
          <View style={{ marginTop: 16, padding: 12, backgroundColor: "#fff", borderRadius: 12 }}>
            <Text style={{ fontSize: 11, fontFamily: "Menlo", color: "#1A1A1C" }}>
              {this.state.error.stack?.slice(0, 800)}
            </Text>
          </View>
        </ScrollView>
      );
    }

    return this.props.children;
  }
}
