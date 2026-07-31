import { mockSummaries } from "@/data/mockSummaries";
import { StyleSheet, Text, View } from "react-native";

export const Summary = () => {
    return (
        <View style={styles.statsGrid}>
            {mockSummaries.map((summary) => (
                <View key={summary.id} style={styles.statCard} >
                    <Text style={styles.statTitle}>{summary.title}</Text>
                    <Text style={styles.statValue}>{summary.value}</Text>
                    <Text style={styles.statSubtitle}>{summary.subtitle}</Text>
                </View>
            ))
            }
        </View >
    );
}

const styles = StyleSheet.create({
    statsGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 10,
        marginBottom: 20,
    },
    statCard: {
        flex: 1,
        backgroundColor: "#FFFFFF",
        borderRadius: 18,
        padding: 14,
        borderWidth: 1,
        borderColor: "#E5EAF2",
    },
    statTitle: {
        fontSize: 12,
        color: "#5F6B7A",
        marginBottom: 8,
    },
    statValue: {
        fontSize: 22,
        fontWeight: "700",
        color: "#1B1F24",
        marginBottom: 4,
    },
    statSubtitle: {
        fontSize: 11,
        color: "#7B8794",
    },
});