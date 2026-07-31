import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { mockActions } from "@/data/mockActions";

export const QuickActions = () => {
    return (
        <View style={styles.quickActions}>
            {mockActions.map((action) => (
                <TouchableOpacity key={action.id} activeOpacity={0.85} style={styles.quickButton} onPress={action.onPress}>
                    <Text style={styles.quickButtonText}>{action.label}</Text>
                </TouchableOpacity>
            ))}
        </View>
    )
}

const styles = StyleSheet.create({
    quickActions: {
        flexDirection: "row",
        gap: 10,
        marginBottom: 20,
    },
    quickButtonText: {
        fontSize: 13,
        fontWeight: "600",
        color: "#1F6FEB",
    },
    quickButton: {
        flex: 1,
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        paddingVertical: 14,
        paddingHorizontal: 12,
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 1,
        borderColor: "#E5EAF2",
    },
});