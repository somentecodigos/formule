import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function NovoAnimalScreen() {
    const [nome, setNome] = useState('');
    const [tipo, setTipo] = useState('');
    const [categoria, setCategoria] = useState('');
    const [peso, setPeso] = useState('');
    const [idade, setIdade] = useState('');
    const [objetivo, setObjetivo] = useState('');
    const [observacoes, setObservacoes] = useState('');

    const handleSalvar = () => {
        const novoAnimal = {
            nome,
            tipo,
            categoria,
            peso,
            idade,
            objetivo,
            observacoes,
        };

        console.log('Animal salvo:', novoAnimal);

        // Aqui futuramente você pode:
        // 1. Salvar no AsyncStorage / SQLite
        // 2. Enviar para API PHP
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.container}>
                {/* Cabeçalho */}
                <View style={styles.header}>
                    <Text style={styles.title}>Novo Animal</Text>
                    <Text style={styles.subtitle}>
                        Cadastre um novo animal para usar nas formulações de ração.
                    </Text>
                </View>

                {/* Formulário */}
                <View style={styles.formCard}>
                    <Text style={styles.label}>Nome do animal</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Ex: Boi Nelore 01"
                        placeholderTextColor="#8A8A8A"
                        value={nome}
                        onChangeText={setNome}
                    />

                    <Text style={styles.label}>Tipo / Espécie</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Ex: Bovino, Suíno, Aves, Equino..."
                        placeholderTextColor="#8A8A8A"
                        value={tipo}
                        onChangeText={setTipo}
                    />

                    <Text style={styles.label}>Categoria</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Ex: Corte, Leite, Postura, Engorda..."
                        placeholderTextColor="#8A8A8A"
                        value={categoria}
                        onChangeText={setCategoria}
                    />

                    <Text style={styles.label}>Peso atual (kg)</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Ex: 450"
                        placeholderTextColor="#8A8A8A"
                        keyboardType="numeric"
                        value={peso}
                        onChangeText={setPeso}
                    />

                    <Text style={styles.label}>Idade</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Ex: 18 meses"
                        placeholderTextColor="#8A8A8A"
                        value={idade}
                        onChangeText={setIdade}
                    />

                    <Text style={styles.label}>Objetivo nutricional</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Ex: Ganho de peso, manutenção, lactação..."
                        placeholderTextColor="#8A8A8A"
                        value={objetivo}
                        onChangeText={setObjetivo}
                    />

                    <Text style={styles.label}>Observações</Text>
                    <TextInput
                        style={[styles.input, styles.textArea]}
                        placeholder="Informações adicionais sobre o animal..."
                        placeholderTextColor="#8A8A8A"
                        multiline
                        numberOfLines={5}
                        textAlignVertical="top"
                        value={observacoes}
                        onChangeText={setObservacoes}
                    />
                </View>

                {/* Botões */}
                <View style={styles.actions}>
                    <TouchableOpacity style={styles.secondaryButton} onPress={() => router.back()}>
                        <Text style={styles.secondaryButtonText}>Cancelar</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.primaryButton} onPress={handleSalvar}>
                        <Text style={styles.primaryButtonText}>Salvar Animal</Text>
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
    formCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 18,
        padding: 18,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 4 },
        elevation: 3,
        marginBottom: 20,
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
    textArea: {
        minHeight: 120,
    },
    actions: {
        flexDirection: 'row',
        gap: 12,
    },
    secondaryButton: {
        flex: 1,
        backgroundColor: '#E2E8F0',
        paddingVertical: 16,
        borderRadius: 14,
        alignItems: 'center',
    },
    secondaryButtonText: {
        color: '#334155',
        fontWeight: '700',
        fontSize: 15,
    },
    primaryButton: {
        flex: 1,
        backgroundColor: '#16A34A',
        paddingVertical: 16,
        borderRadius: 14,
        alignItems: 'center',
    },
    primaryButtonText: {
        color: '#FFFFFF',
        fontWeight: '700',
        fontSize: 15,
    },
});