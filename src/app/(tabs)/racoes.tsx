import { router } from "expo-router";
import React, { useMemo, useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type StatusRacao = "Sincronizado" | "Pendente";

type Racao = {
    id: string;
    nome: string;
    animal: string;
    fase: string;
    totalKg: number;
    data: string;
    status: StatusRacao;
    proteina: number;
    energia: number;
    custoKg: number;
};

type FilterType = "todos" | "sincronizado" | "pendente";

const mockRacoes: Racao[] = [
    {
        id: "1",
        nome: "Ração Frango Inicial",
        animal: "Frango de Corte",
        fase: "Inicial",
        totalKg: 100,
        data: "Hoje",
        status: "Sincronizado",
        proteina: 22.8,
        energia: 3050,
        custoKg: 2.45,
    },
    {
        id: "2",
        nome: "Ração Frango Crescimento",
        animal: "Frango de Corte",
        fase: "Crescimento",
        totalKg: 120,
        data: "Ontem",
        status: "Pendente",
        proteina: 20.4,
        energia: 3150,
        custoKg: 2.38,
    },
    {
        id: "3",
        nome: "Ração Suíno Crescimento",
        animal: "Suíno",
        fase: "Crescimento",
        totalKg: 150,
        data: "28/03/2026",
        status: "Sincronizado",
        proteina: 18.7,
        energia: 3250,
        custoKg: 2.92,
    },
    {
        id: "4",
        nome: "Ração Bovino Lactação",
        animal: "Bovino de Leite",
        fase: "Lactação",
        totalKg: 300,
        data: "25/03/2026",
        status: "Pendente",
        proteina: 17.3,
        energia: 2800,
        custoKg: 1.98,
    },
];

export default function RacoesScreen() {
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState<FilterType>("todos");

    const racoesFiltradas = useMemo(() => {
        return mockRacoes.filter((racao) => {
            const matchSearch =
                racao.nome.toLowerCase().includes(search.toLowerCase()) ||
                racao.animal.toLowerCase().includes(search.toLowerCase()) ||
                racao.fase.toLowerCase().includes(search.toLowerCase());

            const matchFilter =
                filter === "todos"
                    ? true
                    : filter === "sincronizado"
                        ? racao.status === "Sincronizado"
                        : racao.status === "Pendente";

            return matchSearch && matchFilter;
        });
    }, [search, filter]);

    const resumo = useMemo(() => {
        const total = mockRacoes.length;
        const pendentes = mockRacoes.filter((r) => r.status === "Pendente").length;
        const animaisUnicos = new Set(mockRacoes.map((r) => r.animal)).size;

        return {
            total,
            pendentes,
            animaisUnicos,
        };
    }, []);

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                {/* HEADER */}
                <View style={styles.header}>
                    <Text style={styles.title}>Rações</Text>
                    <Text style={styles.subtitle}>
                        Gerencie suas fórmulas nutricionais com rapidez.
                    </Text>
                </View>

                <ScrollView
                    contentContainerStyle={styles.content}
                    showsVerticalScrollIndicator={false}
                >
                    {/* BUSCA */}
                    <View style={styles.searchContainer}>
                        <TextInput
                            value={search}
                            onChangeText={setSearch}
                            placeholder="Buscar por nome, animal ou fase..."
                            placeholderTextColor="#8A94A3"
                            style={styles.searchInput}
                        />
                    </View>

                    {/* FILTROS */}
                    <View style={styles.filtersRow}>
                        <FilterButton
                            label="Todos"
                            active={filter === "todos"}
                            onPress={() => setFilter("todos")}
                        />
                        <FilterButton
                            label="Sincronizadas"
                            active={filter === "sincronizado"}
                            onPress={() => setFilter("sincronizado")}
                        />
                        <FilterButton
                            label="Pendentes"
                            active={filter === "pendente"}
                            onPress={() => setFilter("pendente")}
                        />
                    </View>

                    {/* RESUMO */}
                    <Text style={styles.sectionTitle}>Resumo geral</Text>
                    <View style={styles.statsGrid}>
                        <StatCard title="Fórmulas" value={String(resumo.total)} />
                        <StatCard title="Pendentes" value={String(resumo.pendentes)} />
                        <StatCard title="Animais" value={String(resumo.animaisUnicos)} />
                    </View>

                    {/* LISTA */}
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Fórmulas cadastradas</Text>
                        <Text style={styles.sectionCount}>
                            {racoesFiltradas.length} item(ns)
                        </Text>
                    </View>

                    {racoesFiltradas.length === 0 ? (
                        <View style={styles.emptyState}>
                            <Text style={styles.emptyTitle}>Nenhuma fórmula encontrada</Text>
                            <Text style={styles.emptySubtitle}>
                                Ajuste os filtros ou crie uma nova ração.
                            </Text>
                        </View>
                    ) : (
                        <View style={styles.listContainer}>
                            {racoesFiltradas.map((racao) => (
                                <RacaoCard key={racao.id} racao={racao} />
                            ))}
                        </View>
                    )}

                    <View style={{ height: 100 }} />
                </ScrollView>

                {/* BOTÃO FLUTUANTE */}
                <TouchableOpacity activeOpacity={0.85} style={styles.fab} onPress={() => router.push("/racao/novo")}>
                    <Text style={styles.fabText}>+ Nova Ração</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

function FilterButton({
    label,
    active,
    onPress,
}: {
    label: string;
    active: boolean;
    onPress: () => void;
}) {
    return (
        <TouchableOpacity
            activeOpacity={0.85}
            onPress={onPress}
            style={[styles.filterButton, active && styles.filterButtonActive]}
        >
            <Text
                style={[styles.filterButtonText, active && styles.filterButtonTextActive]}
            >
                {label}
            </Text>
        </TouchableOpacity>
    );
}

function StatCard({ title, value }: { title: string; value: string }) {
    return (
        <View style={styles.statCard}>
            <Text style={styles.statTitle}>{title}</Text>
            <Text style={styles.statValue}>{value}</Text>
        </View>
    );
}

function RacaoCard({ racao }: { racao: Racao }) {
    const isSync = racao.status === "Sincronizado";

    return (
        <TouchableOpacity activeOpacity={0.9} style={styles.card}>
            {/* TOPO */}
            <View style={styles.cardTop}>
                <View style={styles.cardTopLeft}>
                    <Text style={styles.cardTitle}>{racao.nome}</Text>
                    <Text style={styles.cardSubtitle}>
                        {racao.animal} • {racao.fase}
                    </Text>
                </View>

                <View
                    style={[
                        styles.statusBadge,
                        isSync ? styles.statusSync : styles.statusPending,
                    ]}
                >
                    <Text
                        style={[
                            styles.statusText,
                            isSync ? styles.statusTextSync : styles.statusTextPending,
                        ]}
                    >
                        {racao.status}
                    </Text>
                </View>
            </View>

            {/* INFO */}
            <View style={styles.infoRow}>
                <InfoPill label="Peso" value={`${racao.totalKg} kg`} />
                <InfoPill label="Proteína" value={`${racao.proteina}%`} />
                <InfoPill label="Energia" value={`${racao.energia}`} />
            </View>

            {/* RESUMO INFERIOR */}
            <View style={styles.bottomRow}>
                <Text style={styles.dateText}>Criada em: {racao.data}</Text>
                <Text style={styles.priceText}>R$ {racao.custoKg.toFixed(2)}/kg</Text>
            </View>

            {/* AÇÕES */}
            <View style={styles.actionsRow}>
                <TouchableOpacity activeOpacity={0.85} style={styles.secondaryButton}>
                    <Text style={styles.secondaryButtonText}>Duplicar</Text>
                </TouchableOpacity>

                <TouchableOpacity activeOpacity={0.85} style={styles.primaryButton}>
                    <Text style={styles.primaryButtonText}>Abrir</Text>
                </TouchableOpacity>
            </View>
        </TouchableOpacity>
    );
}

function InfoPill({ label, value }: { label: string; value: string }) {
    return (
        <View style={styles.infoPill}>
            <Text style={styles.infoPillLabel}>{label}</Text>
            <Text style={styles.infoPillValue}>{value}</Text>
        </View>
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
    header: {
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 8,
    },
    content: {
        paddingHorizontal: 16,
        paddingBottom: 24,
    },
    title: {
        fontSize: 28,
        fontWeight: "700",
        color: "#1B1F24",
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 14,
        color: "#6B7785",
    },
    searchContainer: {
        marginTop: 8,
        marginBottom: 14,
    },
    searchInput: {
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        borderWidth: 1,
        borderColor: "#E5EAF2",
        paddingHorizontal: 14,
        paddingVertical: 14,
        fontSize: 14,
        color: "#1B1F24",
    },
    filtersRow: {
        flexDirection: "row",
        gap: 8,
        marginBottom: 18,
    },
    filterButton: {
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderRadius: 999,
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#E5EAF2",
    },
    filterButtonActive: {
        backgroundColor: "#1F6FEB",
        borderColor: "#1F6FEB",
    },
    filterButtonText: {
        fontSize: 13,
        fontWeight: "600",
        color: "#526070",
    },
    filterButtonTextActive: {
        color: "#FFFFFF",
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: "#1B1F24",
        marginBottom: 12,
    },
    statsGrid: {
        flexDirection: "row",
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
        color: "#6B7785",
        marginBottom: 8,
    },
    statValue: {
        fontSize: 22,
        fontWeight: "700",
        color: "#1B1F24",
    },
    sectionHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 12,
    },
    sectionCount: {
        fontSize: 12,
        color: "#6B7785",
        fontWeight: "600",
    },
    listContainer: {
        gap: 12,
    },
    card: {
        backgroundColor: "#FFFFFF",
        borderRadius: 20,
        padding: 14,
        borderWidth: 1,
        borderColor: "#E5EAF2",
    },
    cardTop: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
        marginBottom: 12,
    },
    cardTopLeft: {
        flex: 1,
        paddingRight: 10,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: "700",
        color: "#1B1F24",
        marginBottom: 4,
    },
    cardSubtitle: {
        fontSize: 13,
        color: "#6B7785",
    },
    statusBadge: {
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 999,
    },
    statusSync: {
        backgroundColor: "#E8FFF1",
    },
    statusPending: {
        backgroundColor: "#FFF4E5",
    },
    statusText: {
        fontSize: 11,
        fontWeight: "700",
    },
    statusTextSync: {
        color: "#0B8F4D",
    },
    statusTextPending: {
        color: "#C67A00",
    },
    infoRow: {
        flexDirection: "row",
        gap: 8,
        marginBottom: 12,
    },
    infoPill: {
        flex: 1,
        backgroundColor: "#F7F9FC",
        borderRadius: 14,
        paddingVertical: 10,
        paddingHorizontal: 10,
    },
    infoPillLabel: {
        fontSize: 11,
        color: "#6B7785",
        marginBottom: 4,
    },
    infoPillValue: {
        fontSize: 13,
        fontWeight: "700",
        color: "#1B1F24",
    },
    bottomRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 14,
    },
    dateText: {
        fontSize: 12,
        color: "#6B7785",
    },
    priceText: {
        fontSize: 13,
        fontWeight: "700",
        color: "#1F6FEB",
    },
    actionsRow: {
        flexDirection: "row",
        gap: 10,
    },
    secondaryButton: {
        flex: 1,
        backgroundColor: "#F7F9FC",
        borderRadius: 14,
        paddingVertical: 12,
        alignItems: "center",
        justifyContent: "center",
    },
    secondaryButtonText: {
        color: "#445261",
        fontSize: 13,
        fontWeight: "700",
    },
    primaryButton: {
        flex: 1,
        backgroundColor: "#1F6FEB",
        borderRadius: 14,
        paddingVertical: 12,
        alignItems: "center",
        justifyContent: "center",
    },
    primaryButtonText: {
        color: "#FFFFFF",
        fontSize: 13,
        fontWeight: "700",
    },
    emptyState: {
        backgroundColor: "#FFFFFF",
        borderRadius: 20,
        padding: 20,
        borderWidth: 1,
        borderColor: "#E5EAF2",
        alignItems: "center",
    },
    emptyTitle: {
        fontSize: 16,
        fontWeight: "700",
        color: "#1B1F24",
        marginBottom: 6,
    },
    emptySubtitle: {
        fontSize: 13,
        color: "#6B7785",
        textAlign: "center",
    },
    fab: {
        position: "absolute",
        right: 16,
        bottom: 20,
        backgroundColor: "#1F6FEB",
        paddingHorizontal: 18,
        paddingVertical: 14,
        borderRadius: 999,
        shadowColor: "#000",
        shadowOpacity: 0.12,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 4 },
        elevation: 4,
    },
    fabText: {
        color: "#FFFFFF",
        fontSize: 14,
        fontWeight: "700",
    },
});