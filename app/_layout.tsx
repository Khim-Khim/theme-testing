import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { CartProvider } from "@/contexts/CartContext";
import "@/global.css";
import { ProductProvider } from "@/queries/useQueryProduct";
import { Stack } from "expo-router";
import "react-native-reanimated";
import { ThemeProviderCustom } from "../contexts/theme-context";
// import { ThemeProviderCustom } from "@/contexts/theme-context";

export const unstable_settings = {
  anchor: "(tabs)",
};

export default function RootLayout() {
  return (
    <AuthProvider>
      <ProductProvider>
        <CartProvider>
          <ThemeProvider />
        </CartProvider>
      </ProductProvider>
    </AuthProvider>
  );
}

function ThemeProvider() {
  const { isLoggedIn } = useAuth();
  return (
    <ThemeProviderCustom>
      <Stack>
        <Stack.Protected guard={isLoggedIn}>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        </Stack.Protected>
        <Stack.Protected guard={!isLoggedIn}>
          <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        </Stack.Protected>

        <Stack.Screen
          name="modal"
          options={{ presentation: "modal", title: "Modal" }}
        />
      </Stack>
    </ThemeProviderCustom>

    // <StatusBar style="auto" />
  );
}
