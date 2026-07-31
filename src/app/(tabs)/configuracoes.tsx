import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SettingsScreen() {
  const [sincronizacaoAutomatica, setSincronizacaoAutomatica] = useState(true);
  const [usarModoOffline, setUsarModoOffline] = useState(true);
  const [notificacoes, setNotificacoes] = useState(false);
  const [mostrarCustos, setMostrarCustos] = useState(true);
  const [salvarHistoricoCalculos, setSalvarHistoricoCalculos] = useState(true);

  const renderSectionTitle = (title: string) => (
    <Text style={styles.sectionTitle}>{title}</Text>
  );

  const renderRow = (
    title: string,
    subtitle?: string,
    rightElement?: React.ReactNode,
    onPress?: () => void
  ) => (
    <TouchableOpacity
      activeOpacity={onPress ? 0.8 : 1}
      onPress={onPress}
      style={styles.row}
    >
      <View style={styles.rowTextContainer}>
        <Text style={styles.rowTitle}>{title}</Text>
        {subtitle ? <Text style={styles.rowSubtitle}>{subtitle}</Text> : null}
      </View>

      {rightElement ? <View>{rightElement}</View> : null}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Cabeçalho */}
        <View style={styles.header}>
          <Text style={styles.title}>Configurações</Text>
          <Text style={styles.subtitle}>
            Gerencie sua conta, sincronização, cálculos e preferências do app.
          </Text>
        </View>

        {/* Conta */}
        {renderSectionTitle('Conta')}
        <View style={styles.card}>
          {renderRow(
            'Usuário',
            'Major Sv • produtor@exemplo.com',
            <Text style={styles.rowAction}>Editar</Text>
          )}
          {renderRow(
            'Plano de uso',
            'Uso local + sincronização com API',
            <Text style={styles.rowAction}>Ver</Text>
          )}
        </View>

        {/* Sincronização */}
        {renderSectionTitle('Sincronização')}
        <View style={styles.card}>
          {renderRow(
            'Sincronização automática',
            'Enviar e receber dados automaticamente da API',
            <Switch
              value={sincronizacaoAutomatica}
              onValueChange={setSincronizacaoAutomatica}
              trackColor={{ false: '#CBD5E1', true: '#86EFAC' }}
              thumbColor={sincronizacaoAutomatica ? '#16A34A' : '#F8FAFC'}
            />
          )}

          {renderRow(
            'Modo offline',
            'Permite usar o app sem internet',
            <Switch
              value={usarModoOffline}
              onValueChange={setUsarModoOffline}
              trackColor={{ false: '#CBD5E1', true: '#BFDBFE' }}
              thumbColor={usarModoOffline ? '#2563EB' : '#F8FAFC'}
            />
          )}

          {renderRow(
            'Última sincronização',
            'Hoje às 14:35',
            <Text style={styles.rowAction}>Sincronizar</Text>
          )}
        </View>

        {/* Preferências */}
        {renderSectionTitle('Preferências do aplicativo')}
        <View style={styles.card}>
          {renderRow(
            'Notificações',
            'Alertas de sincronização e lembretes',
            <Switch
              value={notificacoes}
              onValueChange={setNotificacoes}
              trackColor={{ false: '#CBD5E1', true: '#C4B5FD' }}
              thumbColor={notificacoes ? '#7C3AED' : '#F8FAFC'}
            />
          )}

          {renderRow(
            'Tema do aplicativo',
            'Claro (em breve: escuro e automático)',
            <Text style={styles.rowAction}>Alterar</Text>
          )}

          {renderRow(
            'Idioma',
            'Português (Brasil)',
            <Text style={styles.rowAction}>Alterar</Text>
          )}
        </View>

        {/* Cálculo */}
        {renderSectionTitle('Configurações de cálculo')}
        <View style={styles.card}>
          {renderRow(
            'Mostrar custos nas fórmulas',
            'Exibe custo estimado por ingrediente e por ração',
            <Switch
              value={mostrarCustos}
              onValueChange={setMostrarCustos}
              trackColor={{ false: '#CBD5E1', true: '#FDE68A' }}
              thumbColor={mostrarCustos ? '#D97706' : '#F8FAFC'}
            />
          )}

          {renderRow(
            'Salvar histórico de cálculos',
            'Armazena cálculos realizados para consulta posterior',
            <Switch
              value={salvarHistoricoCalculos}
              onValueChange={setSalvarHistoricoCalculos}
              trackColor={{ false: '#CBD5E1', true: '#A7F3D0' }}
              thumbColor={salvarHistoricoCalculos ? '#059669' : '#F8FAFC'}
            />
          )}

          {renderRow(
            'Padrão de unidade',
            'Quilogramas (kg)',
            <Text style={styles.rowAction}>Alterar</Text>
          )}
        </View>

        {/* Armazenamento */}
        {renderSectionTitle('Armazenamento local')}
        <View style={styles.card}>
          {renderRow(
            'Dados salvos no aparelho',
            'Animais, ingredientes, fórmulas e histórico'
          )}

          <View style={styles.storageBox}>
            <Text style={styles.storageLabel}>Uso atual</Text>
            <Text style={styles.storageValue}>18.4 MB</Text>
          </View>

          {renderRow(
            'Exportar backup local',
            'Gerar uma cópia dos dados salvos',
            <Text style={styles.rowAction}>Exportar</Text>
          )}

          {renderRow(
            'Restaurar backup',
            'Importar dados anteriormente salvos',
            <Text style={styles.rowAction}>Restaurar</Text>
          )}
        </View>

        {/* Ações */}
        {renderSectionTitle('Ações do sistema')}
        <View style={styles.card}>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionButtonText}>Limpar cache do aplicativo</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.warningButton}>
            <Text style={styles.warningButtonText}>Remover dados locais</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.logoutButton}>
            <Text style={styles.logoutButtonText}>Sair da conta</Text>
          </TouchableOpacity>
        </View>

        {/* Rodapé */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Versão 1.0.0</Text>
          <Text style={styles.footerSubtext}>
            Sistema de formulação de rações • Expo + API PHP
          </Text>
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
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1E293B',
  },
  subtitle: {
    marginTop: 6,
    fontSize: 14,
    lineHeight: 20,
    color: '#64748B',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#334155',
    marginBottom: 10,
    marginTop: 8,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 10,
    marginBottom: 18,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  row: {
    paddingVertical: 14,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowTextContainer: {
    flex: 1,
    paddingRight: 12,
  },
  rowTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0F172A',
  },
  rowSubtitle: {
    marginTop: 4,
    fontSize: 13,
    lineHeight: 18,
    color: '#64748B',
  },
  rowAction: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2563EB',
  },
  storageBox: {
    marginTop: 12,
    marginBottom: 8,
    backgroundColor: '#F8FAFC',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  storageLabel: {
    fontSize: 13,
    color: '#64748B',
    marginBottom: 4,
  },
  storageValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
  },
  actionButton: {
    backgroundColor: '#E2E8F0',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 10,
    marginTop: 4,
  },
  actionButtonText: {
    color: '#334155',
    fontWeight: '700',
    fontSize: 15,
  },
  warningButton: {
    backgroundColor: '#FEF3C7',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 10,
  },
  warningButtonText: {
    color: '#92400E',
    fontWeight: '700',
    fontSize: 15,
  },
  logoutButton: {
    backgroundColor: '#FEE2E2',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  logoutButtonText: {
    color: '#B91C1C',
    fontWeight: '700',
    fontSize: 15,
  },
  footer: {
    alignItems: 'center',
    marginTop: 12,
  },
  footerText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#64748B',
  },
  footerSubtext: {
    marginTop: 4,
    fontSize: 12,
    color: '#94A3B8',
    textAlign: 'center',
  },
});