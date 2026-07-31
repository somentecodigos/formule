import { Badge } from "@/components/ui";
import { mockUser } from "@/data/mockUser";
import { StyleSheet, Text, View } from "react-native";

export const Header = () => {
    return (
        <View style={styles.header}>
            <View>
                <Text style={styles.greeting}>Bem-vindo(a) de volta 👋</Text>
                <Text style={styles.userName}>{mockUser.nome}</Text>
                <Text style={styles.syncText}>
                    Última sincronização: {mockUser.ultimaSincronizacao}
                </Text>
            </View>
            <Badge visible={true} type="neutral">Offline</Badge>
        </View>
    )
}

const styles = StyleSheet.create({
    header: {
        backgroundColor: "#1F6FEB",
        borderRadius: 20,
        padding: 18,
        marginBottom: 20,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
    },
    greeting: {
        color: "#DCE8FF",
        fontSize: 14,
        marginBottom: 4,
    },
    userName: {
        color: "#FFFFFF",
        fontSize: 24,
        fontWeight: "700",
        marginBottom: 8,
    },
    syncText: {
        color: "#DCE8FF",
        fontSize: 12,
    },
    syncBadge: {
        backgroundColor: "#E8FFF1",
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 999,
    },
    syncBadgeText: {
        color: "#0B8F4D",
        fontSize: 12,
        fontWeight: "600",
    },
});