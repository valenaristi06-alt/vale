import { TabTransition } from "@/components/navigation/TabTransition";
import { ProfileScreen } from "@/components/screens/ProfileScreen";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";

export default function ProfileRoute() {
  return (
    <ErrorBoundary>
      <TabTransition>
        <ProfileScreen />
      </TabTransition>
    </ErrorBoundary>
  );
}
