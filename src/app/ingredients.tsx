import { ThemedText } from "@/components/themed-text";
import { ingredientsMapper } from "@/database/mappers/ingredient-mapper";
import { IngredientDB } from "@/database/types/ingredient-types";
import { useTheme } from "@/hooks/use-theme";
import { Ingredient } from "@/types/ingredient";
import { useSQLiteContext } from "expo-sqlite";
import React, { useEffect, useMemo, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type SyncStatus = "synced" | "pending" | "local";

type Ingrediente = {
  id: number;
  nome: string;
  categoria: string;
  proteina: number;
  energia: number;
  fibra: number;
  calcio: number;
  custoKg: number;
  syncStatus: SyncStatus;
};

export default function Ingredients() {
  const theme = useTheme();

  const [busca, setBusca] = useState("");
  const database = useSQLiteContext();

  const [ingredients, setIngredients] = useState<Ingredient[]>([]);

  const [ingredientes] = useState<Ingrediente[]>([
    // {
    //   id: 1,
    //   nome: "Milho Moído",
    //   categoria: "Energético",
    //   proteina: 8.5,
    //   energia: 3400,
    //   fibra: 2.1,
    //   calcio: 0.03,
    //   custoKg: 1.85,
    //   syncStatus: "synced",
    // },
    // {
    //   id: 2,
    //   nome: "Farelo de Soja",
    //   categoria: "Proteico",
    //   proteina: 46,
    //   energia: 3100,
    //   fibra: 6.0,
    //   calcio: 0.29,
    //   custoKg: 3.2,
    //   syncStatus: "pending",
    // },
    // {
    //   id: 3,
    //   nome: "Calcário Calcítico",
    //   categoria: "Mineral",
    //   proteina: 0,
    //   energia: 0,
    //   fibra: 0,
    //   calcio: 38,
    //   custoKg: 0.9,
    //   syncStatus: "local",
    // },
    // {
    //   id: 4,
    //   nome: "Farelo de Trigo",
    //   categoria: "Fibroso",
    //   proteina: 16,
    //   energia: 2200,
    //   fibra: 10.5,
    //   calcio: 0.13,
    //   custoKg: 1.65,
    //   syncStatus: "synced",
    // },
  ]);

  const ingredientesFiltrados = useMemo(() => {
    const termo = busca.trim().toLowerCase();

    if (!termo) return ingredientes;

    return ingredientes.filter((item) => {
      return (
        item.nome.toLowerCase().includes(termo) ||
        item.categoria.toLowerCase().includes(termo)
      );
    });
  }, [busca, ingredientes]);

  const resumo = useMemo(() => {
    const total = ingredientes.length;
    const synced = ingredientes.filter((i) => i.syncStatus === "synced").length;
    const pending = ingredientes.filter(
      (i) => i.syncStatus === "pending",
    ).length;
    const local = ingredientes.filter((i) => i.syncStatus === "local").length;

    return { total, synced, pending, local };
  }, [ingredientes]);

  const getStatusLabel = (status: SyncStatus) => {
    switch (status) {
      case "synced":
        return "Sincronizado";
      case "pending":
        return "Pendente";
      case "local":
        return "Local";
      default:
        return "Local";
    }
  };

  const getStatusStyle = (status: SyncStatus) => {
    switch (status) {
      case "synced":
        return {
          container: styles.statusSynced,
          text: styles.statusSyncedText,
        };
      case "pending":
        return {
          container: styles.statusPending,
          text: styles.statusPendingText,
        };
      case "local":
        return {
          container: styles.statusLocal,
          text: styles.statusLocalText,
        };
      default:
        return {
          container: styles.statusLocal,
          text: styles.statusLocalText,
        };
    }
  };

  const handleNovoIngrediente = () => {
    console.log("Ir para tela Novo Ingrediente");
  };

  const handleEditar = (ingredient: Ingredient) => {
    console.log("Editar ingrediente:", ingredient);
  };

  const handleExcluir = (ingredient: Ingredient) => {
    console.log("Excluir ingrediente:", ingredient);
  };

  useEffect(() => {
    const getAllIngredients = async () => {
      const result = await database.getAllAsync<IngredientDB>(
        "SELECT * FROM ingredients;",
      );

      setIngredients(ingredientsMapper(result));
    };
    getAllIngredients();
  }, []);

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: theme.background }]}
    >
      <View style={[styles.wrapper]}>
        <ScrollView contentContainerStyle={styles.container}>
          {/* Cabeçalho */}
          <View style={styles.header}>
            <ThemedText type="subtitle">Ingredientes</ThemedText>

            <ThemedText type="smallBold" themeColor="textSecondary">
              Gerencie os ingredientes utilizados nas formulações de ração.
            </ThemedText>
          </View>

          {/* Busca */}
          <View style={[styles.searchCard]}>
            <TextInput
              style={[
                styles.searchInput,
                {
                  backgroundColor: theme.backgroundElement,
                  borderColor: theme.border,
                },
              ]}
              placeholder="Buscar por nome ou categoria..."
              placeholderTextColor={theme.textSecondary}
              value={busca}
              onChangeText={setBusca}
            />
          </View>

          {/* Resumo */}
          <View style={styles.summaryRow}>
            <View
              style={[
                styles.summaryCard,
                { backgroundColor: theme.backgroundElement },
              ]}
            >
              <Text
                style={[styles.summaryLabel, { color: theme.textSecondary }]}
              >
                Total
              </Text>
              <Text style={[styles.summaryValue, { color: theme.text }]}>
                {ingredients.length}
              </Text>
            </View>

            <View
              style={[
                styles.summaryCard,
                { backgroundColor: theme.backgroundElement },
              ]}
            >
              <Text
                style={[styles.summaryLabel, { color: theme.textSecondary }]}
              >
                Sync
              </Text>
              <Text style={[styles.summaryValue, { color: theme.text }]}>
                {resumo.synced}
              </Text>
            </View>

            <View
              style={[
                styles.summaryCard,
                { backgroundColor: theme.backgroundElement },
              ]}
            >
              <Text
                style={[styles.summaryLabel, { color: theme.textSecondary }]}
              >
                Pendente
              </Text>
              <Text style={[styles.summaryValue, { color: theme.text }]}>
                {resumo.pending}
              </Text>
            </View>

            <View
              style={[
                styles.summaryCard,
                { backgroundColor: theme.backgroundElement },
              ]}
            >
              <Text
                style={[styles.summaryLabel, { color: theme.textSecondary }]}
              >
                Local
              </Text>
              <Text style={[styles.summaryValue, { color: theme.text }]}>
                {resumo.local}
              </Text>
            </View>
          </View>

          {/* Lista */}
          <View style={styles.listContainer}>
            {ingredients.map((ingredient) => {
              const statusStyle = getStatusStyle("synced");
              return (
                <View
                  key={ingredient.id}
                  style={[
                    styles.ingredientCard,
                    { backgroundColor: theme.backgroundElement },
                  ]}
                >
                  <View style={styles.cardTop}>
                    <View style={[styles.cardTitleArea]}>
                      <Text
                        style={[styles.ingredientName, { color: theme.text }]}
                      >
                        {ingredient.name}
                      </Text>
                      <Text
                        style={[
                          styles.ingredientCategory,
                          { color: theme.textSecondary },
                        ]}
                      >
                        Energético
                      </Text>
                    </View>
                    <View style={[styles.statusBadge, statusStyle.container]}>
                      <Text style={[styles.statusText, statusStyle.text]}>
                        {getStatusLabel("synced")}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.metricsGrid}>
                    <View
                      style={[
                        styles.metricItem,
                        {
                          backgroundColor: theme.foregroundElement,
                          borderColor: theme.border,
                        },
                      ]}
                    >
                      <Text style={[styles.metricLabel, { color: theme.text }]}>
                        Proteína
                      </Text>
                      <Text style={[styles.metricValue, { color: theme.text }]}>
                        {ingredient.pricePerKg ?? 0}%
                      </Text>
                    </View>

                    <View
                      style={[
                        styles.metricItem,
                        {
                          backgroundColor: theme.foregroundElement,
                          borderColor: theme.border,
                        },
                      ]}
                    >
                      <Text style={[styles.metricLabel, { color: theme.text }]}>
                        Energia
                      </Text>
                      <Text style={[styles.metricValue, { color: theme.text }]}>
                        {ingredient.pricePerKg ?? 0}
                      </Text>
                    </View>

                    <View
                      style={[
                        styles.metricItem,
                        {
                          backgroundColor: theme.foregroundElement,
                          borderColor: theme.border,
                        },
                      ]}
                    >
                      <Text style={[styles.metricLabel, { color: theme.text }]}>
                        Fibra
                      </Text>
                      <Text style={[styles.metricValue, { color: theme.text }]}>
                        {ingredient.pricePerKg ?? 0}%
                      </Text>
                    </View>

                    <View
                      style={[
                        styles.metricItem,
                        {
                          backgroundColor: theme.foregroundElement,
                          borderColor: theme.border,
                        },
                      ]}
                    >
                      <Text style={[styles.metricLabel, { color: theme.text }]}>
                        Cálcio
                      </Text>
                      <Text style={[styles.metricValue, { color: theme.text }]}>
                        {ingredient.pricePerKg ?? 0}%
                      </Text>
                    </View>
                  </View>
                  <View
                    style={[
                      styles.costRow,
                      { borderColor: theme.textSecondary },
                    ]}
                  >
                    <Text style={[styles.costLabel, { color: theme.text }]}>
                      Custo por kg
                    </Text>
                    <Text style={[styles.costValue, { color: theme.text }]}>
                      R$ {ingredient.pricePerKg?.toFixed(2) ?? (0).toFixed(2)}
                    </Text>
                  </View>

                  <View style={styles.actions}>
                    <TouchableOpacity
                      style={styles.secondaryButton}
                      onPress={() => handleEditar(ingredient)}
                    >
                      <Text style={styles.secondaryButtonText}>Editar</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.dangerButton}
                      onPress={() => handleExcluir(ingredient)}
                    >
                      <Text style={styles.dangerButtonText}>Excluir</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              );
            })}

            {ingredientesFiltrados.map((item) => {
              const statusStyle = getStatusStyle(item.syncStatus);

              return (
                <View key={item.id} style={styles.ingredientCard}>
                  <View style={styles.cardTop}>
                    <View style={styles.cardTitleArea}>
                      <Text style={styles.ingredientName}>{item.nome}</Text>
                      <Text style={styles.ingredientCategory}>
                        {item.categoria}
                      </Text>
                    </View>

                    <View style={[styles.statusBadge, statusStyle.container]}>
                      <Text style={[styles.statusText, statusStyle.text]}>
                        {getStatusLabel(item.syncStatus)}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.metricsGrid}>
                    <View style={styles.metricItem}>
                      <Text style={styles.metricLabel}>Proteína</Text>
                      <Text style={styles.metricValue}>{item.proteina}%</Text>
                    </View>

                    <View style={styles.metricItem}>
                      <Text style={styles.metricLabel}>Energia</Text>
                      <Text style={styles.metricValue}>{item.energia}</Text>
                    </View>

                    <View style={styles.metricItem}>
                      <Text style={styles.metricLabel}>Fibra</Text>
                      <Text style={styles.metricValue}>{item.fibra}%</Text>
                    </View>

                    <View style={styles.metricItem}>
                      <Text style={styles.metricLabel}>Cálcio</Text>
                      <Text style={styles.metricValue}>{item.calcio}%</Text>
                    </View>
                  </View>

                  <View style={styles.costRow}>
                    <Text style={styles.costLabel}>Custo por kg</Text>
                    <Text style={styles.costValue}>
                      R$ {item.custoKg.toFixed(2)}
                    </Text>
                  </View>

                  <View style={styles.actions}>
                    <TouchableOpacity
                      style={styles.secondaryButton}
                      onPress={() => {}}
                    >
                      <Text style={styles.secondaryButtonText}>Editar</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.dangerButton}
                      onPress={() => {}}
                    >
                      <Text style={styles.dangerButtonText}>Excluir</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              );
            })}

            {ingredientesFiltrados.length === 0 && (
              <View
                style={[
                  styles.emptyState,
                  { backgroundColor: theme.backgroundElement },
                ]}
              >
                <Text style={[styles.emptyTitle, { color: theme.text }]}>
                  Nenhum ingrediente encontrado
                </Text>
                <Text
                  style={[styles.emptyText, { color: theme.textSecondary }]}
                >
                  Tente outro termo de busca ou cadastre um novo ingrediente.
                </Text>
              </View>
            )}
          </View>

          <View style={{ height: 90 }} />
        </ScrollView>

        {/* Botão fixo */}
        <View style={styles.floatingContainer}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={handleNovoIngrediente}
          >
            <Text style={styles.primaryButtonText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F4F7FB",
  },
  wrapper: {
    flex: 1,
  },
  container: {
    padding: 20,
    paddingBottom: 20,
  },
  header: {
    marginBottom: 18,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#1E293B",
  },
  subtitle: {
    marginTop: 6,
    fontSize: 14,
    color: "#64748B",
    lineHeight: 20,
  },
  searchCard: {
    marginBottom: 16,
  },
  searchInput: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    color: "#0F172A",
  },
  summaryRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 18,
  },
  summaryCard: {
    flex: 1,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  summaryLabel: {
    fontSize: 12,
    color: "#64748B",
    marginBottom: 4,
  },
  summaryValue: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0F172A",
  },
  listContainer: {
    gap: 14,
  },
  ingredientCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 14,
    gap: 10,
  },
  cardTitleArea: {
    flex: 1,
  },
  ingredientName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1E293B",
  },
  ingredientCategory: {
    marginTop: 4,
    fontSize: 13,
    color: "#64748B",
    fontWeight: "600",
  },
  statusBadge: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "700",
  },
  statusSynced: {
    backgroundColor: "#DCFCE7",
  },
  statusSyncedText: {
    color: "#166534",
  },
  statusPending: {
    backgroundColor: "#FEF3C7",
  },
  statusPendingText: {
    color: "#92400E",
  },
  statusLocal: {
    backgroundColor: "#E2E8F0",
  },
  statusLocalText: {
    color: "#334155",
  },
  metricsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 14,
  },
  metricItem: {
    width: "47%",
    backgroundColor: "#F8FAFC",
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  metricLabel: {
    fontSize: 12,
    color: "#64748B",
    marginBottom: 4,
  },
  metricValue: {
    fontSize: 15,
    fontWeight: "700",
    color: "#0F172A",
  },
  costRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    // borderColor: "#E2E8F0",
  },
  costLabel: {
    fontSize: 14,
    // color: "#475569",
  },
  costValue: {
    fontSize: 15,
    fontWeight: "700",
    // color: "#0F172A",
  },
  actions: {
    flexDirection: "row",
    gap: 12,
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: "#E2E8F0",
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
  },
  secondaryButtonText: {
    color: "#334155",
    fontSize: 14,
    fontWeight: "700",
  },
  dangerButton: {
    flex: 1,
    backgroundColor: "#FEE2E2",
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
  },
  dangerButtonText: {
    color: "#B91C1C",
    fontSize: 14,
    fontWeight: "700",
  },
  emptyState: {
    // backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 24,
    alignItems: "center",
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: "700",
    // color: "#1E293B",
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    // color: "#64748B",
    textAlign: "center",
    lineHeight: 20,
  },
  floatingContainer: {
    position: "absolute",
    right: 20,
    bottom: 20,
  },
  primaryButton: {
    backgroundColor: "#16A34A",
    height: 62,
    width: 62,
    borderRadius: "100%",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 25,
    fontWeight: "700",
  },
});
