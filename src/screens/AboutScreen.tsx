import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useApp } from '../context/AppContext';
import { Ionicons } from '@expo/vector-icons';

export default function AboutScreen({ navigation }: any) {
  const { theme } = useApp();

  const isDark = theme === 'dark';
  const colors = {
    background: isDark ? '#1E1B18' : '#F7F3EB',
    text: isDark ? '#EAE6DF' : '#2B2B2B',
    textMuted: isDark ? '#A29D96' : '#6E675F',
    primary: isDark ? '#D4B483' : '#5B3924',
    card: isDark ? '#2E2924' : '#EFEAE0',
    border: isDark ? '#3D352E' : '#E2D9C8',
    highlight: '#8C1C13',
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={[styles.headerTitle, { color: colors.primary }]}>Sobre</Text>
          <Text style={[styles.headerSubtitle, { color: colors.textMuted }]}>
            Conheça o projeto Hindle
          </Text>
        </View>
        <TouchableOpacity onPress={() => navigation.openDrawer()}>
          <Ionicons name="menu" size={28} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Slogan card - designed like an old parchment scroll block */}
        <View style={[styles.scrollSection, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.scrollTitle, { color: colors.highlight }]}>Hindle</Text>
          <Text style={[styles.scrollSlogan, { color: colors.primary }]}>
            "A história lusófona na palma da mão."
          </Text>
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          
          <Text style={[styles.bodyText, { color: colors.text }]}>
            O **Hindle** é uma fusão conceitual de **History** (História) e **Kindle**. 
            O projeto nasceu com o intuito de democratizar o acesso aos grandes textos e documentos fundamentais que moldaram o mundo luso-brasileiro, 
            desde a carta de achamento colonial de 1500 até os grandes manifestos sociológicos do início da República brasileira, 
            passando pelas epopeias poéticas clássicas e as obras consagradas do nosso Realismo literário.
          </Text>
        </View>

        {/* Publico Alvo */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.primary }]}>Público-alvo</Text>
          <View style={styles.listItem}>
            <Ionicons name="school-outline" size={20} color={colors.highlight} style={styles.listIcon} />
            <View style={styles.listTextContainer}>
              <Text style={[styles.listTitle, { color: colors.text }]}>Estudantes & Vestibulandos</Text>
              <Text style={[styles.listDesc, { color: colors.textMuted }]}>
                Acesso imediato às obras literárias e documentos históricos mais cobrados nos exames do país.
              </Text>
            </View>
          </View>

          <View style={styles.listItem}>
            <Ionicons name="search-outline" size={20} color={colors.highlight} style={styles.listIcon} />
            <View style={styles.listTextContainer}>
              <Text style={[styles.listTitle, { color: colors.text }]}>Pesquisadores & Acadêmicos</Text>
              <Text style={[styles.listDesc, { color: colors.textMuted }]}>
                Uma ferramenta inicial de consulta rápida de fontes primárias e clássicos com excelente legibilidade.
              </Text>
            </View>
          </View>

          <View style={styles.listItem}>
            <Ionicons name="people-outline" size={20} color={colors.highlight} style={styles.listIcon} />
            <View style={styles.listTextContainer}>
              <Text style={[styles.listTitle, { color: colors.text }]}>Amantes da Cultura Lusófona</Text>
              <Text style={[styles.listDesc, { color: colors.textMuted }]}>
                Leitores que desejam se reconectar com a história e a riqueza literária que une Brasil e Portugal.
              </Text>
            </View>
          </View>
        </View>

        {/* Funcionalidades Chave */}
        <View style={[styles.section, { marginBottom: 30 }]}>
          <Text style={[styles.sectionTitle, { color: colors.primary }]}>Funcionalidades</Text>
          <View style={[styles.featureRow, { borderBottomColor: colors.border }]}>
            <Ionicons name="calendar-outline" size={20} color={colors.primary} />
            <Text style={[styles.featureText, { color: colors.text }]}>
              **Linha do Tempo Contextual**: Eventos históricos que conectam fatos às leituras recomendadas.
            </Text>
          </View>
          <View style={[styles.featureRow, { borderBottomColor: colors.border }]}>
            <Ionicons name="text-outline" size={20} color={colors.primary} />
            <Text style={[styles.featureText, { color: colors.text }]}>
              **Controle de Fonte**: Ajuste de tamanhos para uma leitura focada e confortável.
            </Text>
          </View>
          <View style={[styles.featureRow, { borderBottomColor: colors.border }]}>
            <Ionicons name="moon-outline" size={20} color={colors.primary} />
            <Text style={[styles.featureText, { color: colors.text }]}>
              **Modo Leitura Noturna**: Proteção ocular com temas projetados para ambientes escuros.
            </Text>
          </View>
          <View style={styles.featureRow}>
            <Ionicons name="star-outline" size={20} color={colors.primary} />
            <Text style={[styles.featureText, { color: colors.text }]}>
              **Favoritos & Progresso**: Salvamento automático local para nunca perder o progresso de leitura.
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 15,
  },
  headerTitle: {
    fontFamily: 'Merriweather_700Bold',
    fontSize: 28,
  },
  headerSubtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    marginTop: 2,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  scrollSection: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 20,
    marginTop: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },
  scrollTitle: {
    fontFamily: 'Merriweather_700Bold',
    fontSize: 24,
    textAlign: 'center',
    marginBottom: 4,
  },
  scrollSlogan: {
    fontFamily: 'CormorantGaramond_500Medium_Italic',
    fontStyle: 'italic',
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 15,
  },
  divider: {
    height: 1,
    width: '80%',
    alignSelf: 'center',
    marginBottom: 15,
  },
  bodyText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    lineHeight: 22,
    textAlign: 'justify',
  },
  section: {
    marginTop: 30,
  },
  sectionTitle: {
    fontFamily: 'Merriweather_700Bold',
    fontSize: 18,
    marginBottom: 15,
  },
  listItem: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  listIcon: {
    marginRight: 15,
    marginTop: 2,
  },
  listTextContainer: {
    flex: 1,
  },
  listTitle: {
    fontFamily: 'Merriweather_700Bold',
    fontSize: 14,
    marginBottom: 4,
  },
  listDesc: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    lineHeight: 18,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  featureText: {
    flex: 1,
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    marginLeft: 15,
    lineHeight: 18,
  },
});
