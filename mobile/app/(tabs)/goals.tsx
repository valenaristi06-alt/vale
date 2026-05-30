import { TabTransition } from "@/components/navigation/TabTransition";
import { GoalsScreen } from "@/components/screens/GoalsScreen";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";

export default function GoalsRoute() {
  return (
    <ErrorBoundary>
      <TabTransition>
        <GoalsScreen />
      </TabTransition>
    </ErrorBoundary>
  );
}
