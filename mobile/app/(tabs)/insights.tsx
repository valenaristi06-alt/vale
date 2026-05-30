import { TabTransition } from "@/components/navigation/TabTransition";
import { InsightsScreen } from "@/components/screens/InsightsScreen";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";

export default function InsightsRoute() {
  return (
    <ErrorBoundary>
      <TabTransition>
        <InsightsScreen />
      </TabTransition>
    </ErrorBoundary>
  );
}
