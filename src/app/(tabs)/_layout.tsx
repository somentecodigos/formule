import { FontAwesome } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function Layout() {
    return (
        <Tabs
            screenOptions={{
                headerShown: false
            }}
        >
            <Tabs.Screen name="index" options={{
                title: "Início",
                tabBarIcon: ({ color, size }) => {
                    return <FontAwesome name="home" size={size} color={color} />;
                }
            }} />
            <Tabs.Screen name="racoes" options={{
                title: "Rações",
                tabBarIcon: ({ color, size }) => {
                    return <FontAwesome name="book" size={size} color={color} />;
                }
            }} />
            <Tabs.Screen name="animais" options={{
                title: "Animais",
                tabBarIcon: ({ color, size }) => {
                    return <FontAwesome name="paw" size={size} color={color} />;
                }
            }} />
            <Tabs.Screen name="ingredientes" options={{
                title: "Ingredientes",
                tabBarIcon: ({ color, size }) => {
                    return <FontAwesome name="leaf" size={size} color={color} />;
                }
            }} />
            <Tabs.Screen name="configuracoes" options={{
                title: "Configurações",
                tabBarIcon: ({ color, size }) => {
                    return <FontAwesome name="cog" size={size} color={color} />;
                }
            }} />
        </Tabs>
    )
}