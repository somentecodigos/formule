import { StyleSheet, Text, View } from "react-native";

type BadgeType = "success" | "warning" | "danger" | "info" | "neutral";

type BadgeProps = {
    visible?: boolean;
    type?: BadgeType;
    children: React.ReactNode;
}

const Badge = ({ visible = true, type = "success", children }: BadgeProps) => {
    if (!visible) return null;

    const getStyles = () => {
        switch (type) {
            case 'success': // Sincronizado / Concluído
                return { bg: '#E8FFF1', text: '#0B8F4D' };
            case 'warning': // Pendente / Atenção
                return { bg: '#FFF4E5', text: '#C67A00' };
            case 'danger':  // Erro / Cancelado
                return { bg: '#FFEBEE', text: '#D32F2F' };
            case 'info':    // Informativo / Novo
                return { bg: '#E3F2FD', text: '#1976D2' };
            case 'neutral': // Rascunho / Desativado
                return { bg: '#F5F5F5', text: '#616161' };
            default:
                return { bg: '#F5F5F5', text: '#757575' };
        }
    };

    const colors = getStyles();
    return (
        <View style={[styles.container, { backgroundColor: colors.bg }]}>
            <Text style={[styles.title, { color: colors.text }]}>
                {children}
            </Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 999,
    },
    title: {
        fontSize: 11,
        fontWeight: "700",
    },
    statusSuccess: {
        backgroundColor: "#E8FFF1",
    },
    statusWarning: {
        backgroundColor: "#FFF4E5",
    },
    statusTextSuccess: {
        color: "#0B8F4D",
    },
    statusTextWarning: {
        color: "#C67A00",
    },
});

export { Badge };

