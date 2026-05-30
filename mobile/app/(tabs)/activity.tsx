import { TabTransition } from "@/components/navigation/TabTransition";
import { ActivityScreen } from "@/components/screens/ActivityScreen";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";

export default function ActivityRoute() {
  return (
    <ErrorBoundary>
      <TabTransition>
        <ActivityScreen />
      </TabTransition>
    </ErrorBoundary>
  );
}
