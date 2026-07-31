import { StyleSheet, Text, View } from "react-native";

type SectionProps = {
    title?: string | null;
    children: React.ReactNode;
}
const Section = (props: SectionProps) => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>{props.title}</Text>
            <View>
                {props.children}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 5
    },
    title: {
        fontSize: 18,
        fontWeight: "700",
        color: "#1B1F24",
        marginTop: 4,
        marginBottom: 12
    },
});

export { Section };
