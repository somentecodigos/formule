import { initializeDatabase } from "@/database";
import "@/global.css";
import { Stack } from "expo-router";
import { SQLiteProvider } from "expo-sqlite";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <SQLiteProvider databaseName="farm.db" onInit={initializeDatabase}>
      <Stack>
        <Stack.Screen name="ingredients" options={{ headerShown: false }} />
      </Stack>
      <StatusBar style="auto" />
    </SQLiteProvider>
  );
}
