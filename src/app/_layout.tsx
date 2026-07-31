
import "@/global.css";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { initializeDatabase } from "@/database";
import { SQLiteProvider } from "expo-sqlite";

export default function RootLayout() {
  return (
    <SQLiteProvider databaseName="formule.db" onInit={initializeDatabase}>
      <SafeAreaProvider>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="animal/novo" options={{ headerShown: false, presentation: "pageSheet" }} />
          <Stack.Screen name="racao/novo" options={{ headerShown: false, presentation: "fullScreenModal" }} />
        </Stack>
        <StatusBar style="dark" animated={true} />
      </SafeAreaProvider>
    </SQLiteProvider>
  );
}
