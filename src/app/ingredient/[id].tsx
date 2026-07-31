import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

export default function IngredientScreen() {
    const { id } = useLocalSearchParams(); // 'id' virá do nome da rota [id]

    return (
        <View>
            <Text>Detalhes do ingrediente: {id}</Text>
        </View>
    );
}