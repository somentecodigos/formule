import { Link } from "expo-router";
import { ScrollView, Text, useColorScheme, View } from "react-native";

export default function Index() {
  const isDarkTheme = useColorScheme() === "dark";

  return (
    <View style={{
      flex: 1,
      backgroundColor: isDarkTheme ? "#1B1B1D" : "#fff",
    }}>
      <ScrollView contentContainerStyle={{ flex: 1 }}>
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Link href={"/about"}>
            <Text style={{
              color: isDarkTheme ? "#fff" : "#1B1B1D"
            }}>Edit app/index.tsx to edit this screen.</Text>
          </Link>
        </View>
      </ScrollView>
    </View>
  );
}
