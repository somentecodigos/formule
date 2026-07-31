import { StyleSheet, View } from "react-native";

export type CardProps = {
    children?: React.ReactNode;
}

const Card = (props: CardProps) => {
    return (
        <View style={styles.container}>
            {props.children}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#FFFFFF",
        borderRadius: 18,
        padding: 12,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: "#E5EAF2",
    },
});

export { Card };

