
// app/(tabs)/_layout.tsx
import { useThemeCustom } from "@/contexts/theme-context";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  //  this works because we're already inside ThemeProviderCustom
  const { theme } = useThemeCustom();

  return (
    <Tabs
      screenOptions={{
        headerStyle: {
          backgroundColor: theme === "dark" ? "#000" : "#fff",
        },
        headerTintColor: theme === "dark" ? "#fff" : "#000",
      }}
    >
      <Tabs.Screen name="index" options={{ title: "Home" , headerShown:false}} />
      <Tabs.Screen name="settings" options={{ title: "Settings"}} />
    </Tabs>
  );
}
