import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { mockRecommended } from "@/data/mockRecommended";

export const Recommendations = () => {
    return (
        <View style={styles.recommendationsContainer}>
            {mockRecommended.map((recommendation) => (
                <View key={recommendation.id} style={styles.recommendationCard}>
                    <Text style={styles.recommendationAnimal}>
                        {recommendation.animal}
                    </Text>

                    <View style={styles.tagsContainer}>
                        {recommendation.ingredient.map((recommendedIngredient) => (
                            <Link href={`/ingredient/${recommendedIngredient.id}`} key={recommendedIngredient.id} style={styles.tag}>
                                <Text style={styles.tagText}>{recommendedIngredient.name}</Text>
                            </Link>
                        ))}
                    </View>
                </View>
            ))}
        </View>
    )
}

const styles = StyleSheet.create({
    recommendationsContainer: {
        gap: 12,
    },
    recommendationCard: {
        backgroundColor: "#FFFFFF",
        borderRadius: 18,
        padding: 14,
        borderWidth: 1,
        borderColor: "#E5EAF2",
    },
    recommendationAnimal: {
        fontSize: 15,
        fontWeight: "700",
        color: "#1B1F24",
        marginBottom: 10,
    },
    tagsContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 8,
    },
    tag: {
        backgroundColor: "#EEF5FF",
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 999,
    },
    tagText: {
        fontSize: 12,
        color: "#1F6FEB",
        fontWeight: "600",
    },
});