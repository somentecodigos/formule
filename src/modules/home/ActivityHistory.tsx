import { Card } from "@/components/ui"
import { mockActivities } from "@/data/mockActivities"
import { StyleSheet, Text, View } from "react-native"

export const ActivityHistory = () => {
    return (
        <Card>
            {mockActivities.map((activity) => (
                <View key={activity.id} style={styles.activityItem}>
                    <View style={styles.activityDot} />
                    <View style={styles.activityContent}>
                        <Text style={styles.itemTitle}>{activity.descricao}</Text>
                        <Text style={styles.itemSubtitle}>{activity.horario}</Text>
                    </View>
                </View>
            ))}
        </Card>
    )
}

const styles = StyleSheet.create({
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
});