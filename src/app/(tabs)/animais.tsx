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

type StatusAnimal = "Sincronizado" | "Pendente";

type PerfilAnimal = {
    id: string;
    nome: string;
    especie: string;
    fase: string;
    data: string;
    status: StatusAnimal;
    proteinaMin: number;
    energiaMin: number;
    calcioMin: number;
};

type FilterType = "todos" | "sincronizado" | "pendente";

const mockAnimais: PerfilAnimal[] = [
    {
        id: "1",
        nome: "Frango Inicial",
        especie: "Frango de Corte",
        fase: "Inicial",
        data: "Hoje",
        status: "Sincronizado",
        proteinaMin: 22,
        energiaMin: 3050,
        calcioMin: 0.95,
    },
    {
        id: "2",
        nome: "Frango Crescimento",
        especie: "Frango de Corte",
        fase: "Crescimento",
        data: "Ontem",
        status: "Pendente",
        proteinaMin: 20,
        energiaMin: 3150,
        calcioMin: 0.88,
    },
    {
        id: "3",
        nome: "Suíno Crescimento",
        especie: "Suíno",
        fase: "Crescimento",
        data: "28/03/2026",
        status: "Sincronizado",
        proteinaMin: 18,
        energiaMin: 3250,
        calcioMin: 0.72,
    },
    {
        id: "4",
        nome: "Bovino Lactação",
        especie: "Bovino de Leite",
        fase: "Lactação",
        data: "25/03/2026",
        status: "Pendente",
        proteinaMin: 17,
        energiaMin: 2800,
        calcioMin: 0.65,
    },
];

export default function AnimaisScreen() {
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState<FilterType>("todos");

    const animaisFiltrados = useMemo(() => {
        return mockAnimais.filter((animal) => {
            const matchSearch =
                animal.nome.toLowerCase().includes(search.toLowerCase()) ||
                animal.especie.toLowerCase().includes(search.toLowerCase()) ||
                animal.fase.toLowerCase().includes(search.toLowerCase());

            const matchFilter =
                filter === "todos"
                    ? true
                    : filter === "sincronizado"
                        ? animal.status === "Sincronizado"
                        : animal.status === "Pendente";

            return matchSearch && matchFilter;
        });
    }, [search, filter]);

    const resumo = useMemo(() => {
        const total = mockAnimais.length;
        const pendentes = mockAnimais.filter((a) => a.status === "Pendente").length;
        const especiesUnicas = new Set(mockAnimais.map((a) => a.especie)).size;

        return {
            total,
            pendentes,
            especiesUnicas,
        };
    }, []);

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                {/* HEADER */}
                <View style={styles.header}>
                    <Text style={styles.title}>Animais</Text>
                    <Text style={styles.subtitle}>
                        Gerencie perfis e exigências nutricionais por espécie e fase.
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
                            placeholder="Buscar por nome, espécie ou fase..."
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
                            label="Sincronizados"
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
                        <StatCard title="Perfis" value={String(resumo.total)} />
                        <StatCard title="Pendentes" value={String(resumo.pendentes)} />
                        <StatCard title="Espécies" value={String(resumo.especiesUnicas)} />
                    </View>

                    {/* LISTA */}
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Perfis cadastrados</Text>
                        <Text style={styles.sectionCount}>
                            {animaisFiltrados.length} item(ns)
                        </Text>
                    </View>

                    {animaisFiltrados.length === 0 ? (
                        <View style={styles.emptyState}>
                            <Text style={styles.emptyTitle}>Nenhum perfil encontrado</Text>
                            <Text style={styles.emptySubtitle}>
                                Ajuste os filtros ou cadastre um novo perfil animal.
                            </Text>
                        </View>
                    ) : (
                        <View style={styles.listContainer}>
                            {animaisFiltrados.map((animal) => (
                                <AnimalCard key={animal.id} animal={animal} />
                            ))}
                        </View>
                    )}

                    <View style={{ height: 100 }} />
                </ScrollView>

                {/* FAB */}
                <TouchableOpacity activeOpacity={0.85} style={styles.fab} onPress={() => router.push(`/animal/novo`)}>
                    <Text style={styles.fabText}>+ Novo Animal</Text>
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

function AnimalCard({ animal }: { animal: PerfilAnimal }) {
    const isSync = animal.status === "Sincronizado";

    return (
        <TouchableOpacity activeOpacity={0.9} style={styles.card}>
            {/* TOPO */}
            <View style={styles.cardTop}>
                <View style={styles.cardTopLeft}>
                    <Text style={styles.cardTitle}>{animal.nome}</Text>
                    <Text style={styles.cardSubtitle}>
                        {animal.especie} • {animal.fase}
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
                        {animal.status}
                    </Text>
                </View>
            </View>

            {/* EXIGÊNCIAS */}
            <View style={styles.infoRow}>
                <InfoPill label="Proteína mín." value={`${animal.proteinaMin}%`} />
                <InfoPill label="Energia mín." value={`${animal.energiaMin}`} />
                <InfoPill label="Cálcio mín." value={`${animal.calcioMin}%`} />
            </View>

            {/* RODAPÉ */}
            <View style={styles.bottomRow}>
                <Text style={styles.dateText}>Atualizado em: {animal.data}</Text>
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