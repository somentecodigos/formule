import { Section } from "@/components/ui";
import { ActivityHistory, Header, HistoryOfFormulas, QuickActions, Recommendations, Summary } from "@/modules/home";

import React from "react";
import {
    ScrollView,
    StyleSheet,
    View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
    return (
        <SafeAreaView style={styles.safeArea} edges={["top"]}>
            <ScrollView
                style={styles.container}
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                {/* HEADER */}
                <Header />

                {/* AÇÕES RÁPIDAS */}
                <Section title={"Ações rápidas"}>
                    <QuickActions />
                </Section>

                {/* RESUMO */}
                <Section title={"Resumo geral"}>
                    <Summary />
                </Section>

                {/* HISTÓRICO DE FÓRMULAS */}
                <Section title={"Histórico de fórmulas"}>
                    <HistoryOfFormulas />
                </Section>

                {/* HISTÓRICO DE ATIVIDADES */}
                <Section title={"Histórico de atividades"}>
                    <ActivityHistory />
                </Section>

                {/* RECOMENDAÇÕES */}
                <Section title={"Ingredientes recomendados"}>
                    <Recommendations />
                </Section>

                <View style={{ height: 10 }} />
            </ScrollView>
        </SafeAreaView >
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: "#F4F7FB",
    },
    container: {
        flex: 1,
        backgroundColor: "#F4F7FB",
    },
    content: {
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 32,
    },
});