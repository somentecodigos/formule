import React, { useMemo, useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type IngredienteItem = {
    id: number;
    nome: string;
    quantidade: string; // kg
    proteina: number; // % por kg (simulação)
    energia: number; // kcal/kg (simulação)
    fibra: number; // %
    calcio: number; // %
    custoKg: number; // R$/kg
};

export default function NovaRacaoScreen() {
    const [nomeFormula, setNomeFormula] = useState('');
    const [animalSelecionado, setAnimalSelecionado] = useState('Bovino Corte - Lote A');

    const [ingredientes, setIngredientes] = useState<IngredienteItem[]>([
        {
            id: 1,
            nome: 'Milho Moído',
            quantidade: '25',
            proteina: 8.5,
            energia: 3400,
            fibra: 2.1,
            calcio: 0.03,
            custoKg: 1.85,
        },
        {
            id: 2,
            nome: 'Farelo de Soja',
            quantidade: '10',
            proteina: 46,
            energia: 3100,
            fibra: 6.0,
            calcio: 0.29,
            custoKg: 3.20,
        },
    ]);

    const adicionarIngrediente = () => {
        const novo: IngredienteItem = {
            id: Date.now(),
            nome: '',
            quantidade: '',
            proteina: 0,
            energia: 0,
            fibra: 0,
            calcio: 0,
            custoKg: 0,
        };

        setIngredientes((prev) => [...prev, novo]);
    };

    const removerIngrediente = (id: number) => {
        setIngredientes((prev) => prev.filter((item) => item.id !== id));
    };

    const atualizarIngrediente = (
        id: number,
        campo: keyof IngredienteItem,
        valor: string | number
    ) => {
        setIngredientes((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, [campo]: valor } : item
            )
        );
    };

    const resumo = useMemo(() => {
        let totalKg = 0;
        let proteinaTotal = 0;
        let energiaTotal = 0;
        let fibraTotal = 0;
        let calcioTotal = 0;
        let custoTotal = 0;

        ingredientes.forEach((item) => {
            const qtd = Number(item.quantidade) || 0;
            totalKg += qtd;

            proteinaTotal += (item.proteina * qtd) / 100;
            energiaTotal += item.energia * qtd;
            fibraTotal += (item.fibra * qtd) / 100;
            calcioTotal += (item.calcio * qtd) / 100;
            custoTotal += item.custoKg * qtd;
        });

        const custoPorKg = totalKg > 0 ? custoTotal / totalKg : 0;

        return {
            totalKg,
            proteinaTotal,
            energiaTotal,
            fibraTotal,
            calcioTotal,
            custoTotal,
            custoPorKg,
        };
    }, [ingredientes]);

    const handleCalcular = () => {
        console.log('Calculando fórmula...');
        console.log({ nomeFormula, animalSelecionado, ingredientes, resumo });
    };

    const handleSalvar = () => {
        const formula = {
            nomeFormula,
            animalSelecionado,
            ingredientes,
            resumo,
            createdAt: new Date().toISOString(),
        };

        console.log('Fórmula salva:', formula);

        // Futuro:
        // 1. Salvar localmente (AsyncStorage / SQLite)
        // 2. Marcar como pendente de sync
        // 3. Sincronizar com API PHP
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.container}>
                {/* Cabeçalho */}
                <View style={styles.header}>
                    <Text style={styles.title}>Nova Ração</Text>
                    <Text style={styles.subtitle}>
                        Monte uma nova fórmula com base no animal e nos ingredientes selecionados.
                    </Text>
                </View>

                {/* Dados da Fórmula */}
                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>Dados da Fórmula</Text>

                    <Text style={styles.label}>Nome da fórmula</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Ex: Ração Engorda Premium"
                        placeholderTextColor="#8A8A8A"
                        value={nomeFormula}
                        onChangeText={setNomeFormula}
                    />

                    <Text style={styles.label}>Animal selecionado</Text>
                    <TouchableOpacity style={styles.selectBox}>
                        <Text style={styles.selectText}>{animalSelecionado}</Text>
                        <Text style={styles.selectArrow}>▼</Text>
                    </TouchableOpacity>
                </View>

                {/* Ingredientes */}
                <View style={styles.card}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Ingredientes</Text>
                        <Text style={styles.sectionInfo}>
                            {ingredientes.length} item(ns)
                        </Text>
                    </View>

                    {ingredientes.map((item, index) => (
                        <View key={item.id} style={styles.ingredientCard}>
                            <View style={styles.ingredientTop}>
                                <Text style={styles.ingredientTitle}>
                                    Ingrediente {index + 1}
                                </Text>
                                <TouchableOpacity onPress={() => removerIngrediente(item.id)}>
                                    <Text style={styles.removeText}>Remover</Text>
                                </TouchableOpacity>
                            </View>

                            <Text style={styles.label}>Nome do ingrediente</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Ex: Milho Moído"
                                placeholderTextColor="#8A8A8A"
                                value={item.nome}
                                onChangeText={(text) =>
                                    atualizarIngrediente(item.id, 'nome', text)
                                }
                            />

                            <Text style={styles.label}>Quantidade (kg)</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Ex: 10"
                                placeholderTextColor="#8A8A8A"
                                keyboardType="numeric"
                                value={item.quantidade}
                                onChangeText={(text) =>
                                    atualizarIngrediente(item.id, 'quantidade', text)
                                }
                            />

                            <View style={styles.inlineGrid}>
                                <View style={styles.inlineField}>
                                    <Text style={styles.label}>Proteína (%)</Text>
                                    <TextInput
                                        style={styles.input}
                                        placeholder="0"
                                        placeholderTextColor="#8A8A8A"
                                        keyboardType="numeric"
                                        value={String(item.proteina || '')}
                                        onChangeText={(text) =>
                                            atualizarIngrediente(item.id, 'proteina', Number(text) || 0)
                                        }
                                    />
                                </View>

                                <View style={styles.inlineField}>
                                    <Text style={styles.label}>Fibra (%)</Text>
                                    <TextInput
                                        style={styles.input}
                                        placeholder="0"
                                        placeholderTextColor="#8A8A8A"
                                        keyboardType="numeric"
                                        value={String(item.fibra || '')}
                                        onChangeText={(text) =>
                                            atualizarIngrediente(item.id, 'fibra', Number(text) || 0)
                                        }
                                    />
                                </View>
                            </View>

                            <View style={styles.inlineGrid}>
                                <View style={styles.inlineField}>
                                    <Text style={styles.label}>Energia (kcal/kg)</Text>
                                    <TextInput
                                        style={styles.input}
                                        placeholder="0"
                                        placeholderTextColor="#8A8A8A"
                                        keyboardType="numeric"
                                        value={String(item.energia || '')}
                                        onChangeText={(text) =>
                                            atualizarIngrediente(item.id, 'energia', Number(text) || 0)
                                        }
                                    />
                                </View>

                                <View style={styles.inlineField}>
                                    <Text style={styles.label}>Cálcio (%)</Text>
                                    <TextInput
                                        style={styles.input}
                                        placeholder="0"
                                        placeholderTextColor="#8A8A8A"
                                        keyboardType="numeric"
                                        value={String(item.calcio || '')}
                                        onChangeText={(text) =>
                                            atualizarIngrediente(item.id, 'calcio', Number(text) || 0)
                                        }
                                    />
                                </View>
                            </View>

                            <Text style={styles.label}>Custo por kg (R$)</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Ex: 2.50"
                                placeholderTextColor="#8A8A8A"
                                keyboardType="numeric"
                                value={String(item.custoKg || '')}
                                onChangeText={(text) =>
                                    atualizarIngrediente(item.id, 'custoKg', Number(text) || 0)
                                }
                            />
                        </View>
                    ))}

                    <TouchableOpacity style={styles.addButton} onPress={adicionarIngrediente}>
                        <Text style={styles.addButtonText}>+ Adicionar Ingrediente</Text>
                    </TouchableOpacity>
                </View>

                {/* Resumo Nutricional */}
                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>Resumo Nutricional</Text>

                    <View style={styles.metricsGrid}>
                        <View style={styles.metricCard}>
                            <Text style={styles.metricLabel}>Total (kg)</Text>
                            <Text style={styles.metricValue}>{resumo.totalKg.toFixed(2)}</Text>
                        </View>

                        <View style={styles.metricCard}>
                            <Text style={styles.metricLabel}>Proteína</Text>
                            <Text style={styles.metricValue}>
                                {resumo.proteinaTotal.toFixed(2)} kg
                            </Text>
                        </View>

                        <View style={styles.metricCard}>
                            <Text style={styles.metricLabel}>Energia</Text>
                            <Text style={styles.metricValue}>
                                {resumo.energiaTotal.toFixed(0)}
                            </Text>
                        </View>

                        <View style={styles.metricCard}>
                            <Text style={styles.metricLabel}>Fibra</Text>
                            <Text style={styles.metricValue}>
                                {resumo.fibraTotal.toFixed(2)} kg
                            </Text>
                        </View>

                        <View style={styles.metricCard}>
                            <Text style={styles.metricLabel}>Cálcio</Text>
                            <Text style={styles.metricValue}>
                                {resumo.calcioTotal.toFixed(2)} kg
                            </Text>
                        </View>
                    </View>
                </View>

                {/* Resumo Financeiro */}
                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>Resumo Financeiro</Text>

                    <View style={styles.financeRow}>
                        <Text style={styles.financeLabel}>Custo total da fórmula</Text>
                        <Text style={styles.financeValue}>
                            R$ {resumo.custoTotal.toFixed(2)}
                        </Text>
                    </View>

                    <View style={styles.financeRow}>
                        <Text style={styles.financeLabel}>Custo médio por kg</Text>
                        <Text style={styles.financeValue}>
                            R$ {resumo.custoPorKg.toFixed(2)}
                        </Text>
                    </View>
                </View>

                {/* Ações */}
                <View style={styles.actions}>
                    <TouchableOpacity style={styles.calculateButton} onPress={handleCalcular}>
                        <Text style={styles.calculateButtonText}>Calcular Fórmula</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.saveButton} onPress={handleSalvar}>
                        <Text style={styles.saveButtonText}>Salvar Ração</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#F4F7FB',
    },
    container: {
        padding: 20,
        paddingBottom: 40,
    },
    header: {
        marginBottom: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
        color: '#1E293B',
    },
    subtitle: {
        marginTop: 6,
        fontSize: 14,
        color: '#64748B',
        lineHeight: 20,
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 18,
        padding: 18,
        marginBottom: 18,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 4 },
        elevation: 3,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1E293B',
        marginBottom: 14,
    },
    sectionInfo: {
        fontSize: 13,
        fontWeight: '600',
        color: '#64748B',
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#334155',
        marginBottom: 8,
        marginTop: 12,
    },
    input: {
        backgroundColor: '#F8FAFC',
        borderWidth: 1,
        borderColor: '#E2E8F0',
        borderRadius: 14,
        paddingHorizontal: 14,
        paddingVertical: 14,
        fontSize: 15,
        color: '#0F172A',
    },
    selectBox: {
        backgroundColor: '#F8FAFC',
        borderWidth: 1,
        borderColor: '#E2E8F0',
        borderRadius: 14,
        paddingHorizontal: 14,
        paddingVertical: 16,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    selectText: {
        fontSize: 15,
        color: '#0F172A',
    },
    selectArrow: {
        fontSize: 12,
        color: '#64748B',
    },
    ingredientCard: {
        backgroundColor: '#F8FAFC',
        borderRadius: 16,
        padding: 14,
        marginBottom: 14,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    ingredientTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    ingredientTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: '#1E293B',
    },
    removeText: {
        fontSize: 13,
        fontWeight: '700',
        color: '#DC2626',
    },
    inlineGrid: {
        flexDirection: 'row',
        gap: 12,
    },
    inlineField: {
        flex: 1,
    },
    addButton: {
        backgroundColor: '#E8F5E9',
        borderWidth: 1,
        borderColor: '#BBF7D0',
        borderRadius: 14,
        paddingVertical: 14,
        alignItems: 'center',
        marginTop: 6,
    },
    addButtonText: {
        color: '#15803D',
        fontSize: 15,
        fontWeight: '700',
    },
    metricsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    metricCard: {
        width: '47%',
        backgroundColor: '#F8FAFC',
        borderRadius: 14,
        padding: 14,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    metricLabel: {
        fontSize: 13,
        color: '#64748B',
        marginBottom: 6,
    },
    metricValue: {
        fontSize: 16,
        fontWeight: '700',
        color: '#0F172A',
    },
    financeRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 14,
        paddingBottom: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#E2E8F0',
    },
    financeLabel: {
        fontSize: 14,
        color: '#475569',
    },
    financeValue: {
        fontSize: 15,
        fontWeight: '700',
        color: '#0F172A',
    },
    actions: {
        gap: 12,
    },
    calculateButton: {
        backgroundColor: '#2563EB',
        paddingVertical: 16,
        borderRadius: 14,
        alignItems: 'center',
    },
    calculateButtonText: {
        color: '#FFFFFF',
        fontWeight: '700',
        fontSize: 15,
    },
    saveButton: {
        backgroundColor: '#16A34A',
        paddingVertical: 16,
        borderRadius: 14,
        alignItems: 'center',
    },
    saveButtonText: {
        color: '#FFFFFF',
        fontWeight: '700',
        fontSize: 15,
    },
});