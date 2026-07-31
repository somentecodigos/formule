
import { Badge, Card } from "@/components/ui";
import { mockFormulas } from "@/data/mockFormulas";
import { StyleSheet, Text, View } from "react-native";

export const HistoryOfFormulas = () => {
    return (
        <Card>
            {mockFormulas.map((formula) => (
                <View key={formula.id} style={styles.listItem}>
                    <View style={styles.listItemLeft}>
                        <Text style={styles.itemTitle}>{formula.nome}</Text>
                        <Text style={styles.itemSubtitle}>
                            {formula.animal} • {formula.data}
                        </Text>
                    </View>

                    <Badge visible={true} type={formula.status === "Sincronizado" ? "success" : "warning"} >{formula.status}</Badge>
                </View>
            ))}
        </Card>
    )
}

const styles = StyleSheet.create({
    listItem: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: "#EEF2F7",
    },
    listItemLeft: {
        flex: 1,
        paddingRight: 12,
    },
    itemTitle: {
        fontSize: 14,
        fontWeight: "600",
        color: "#1B1F24",
        marginBottom: 4,
    },
    itemSubtitle: {
        fontSize: 12,
        color: "#6B7785",
    },
    activityItem: {
        flexDirection: "row",
        alignItems: "flex-start",
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: "#EEF2F7",
    },
    activityDot: {
        width: 10,
        height: 10,
        borderRadius: 999,
        backgroundColor: "#1F6FEB",
        marginTop: 5,
        marginRight: 10,
    },
    activityContent: {
        flex: 1,
    },
});