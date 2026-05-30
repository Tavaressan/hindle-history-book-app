import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { useApp } from '../context/AppContext';
import { BOOKS } from '../data/books';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function BookDetailsScreen({ route, navigation }: any) {
  const { bookId } = route.params;
  const { theme, favorites, toggleFavorite, setLastReadBook } = useApp();

  const book = BOOKS.find((b) => b.id === bookId);

  if (!book) {
    return (
      <View style={styles.errorContainer}>
        <Text>Livro não encontrado.</Text>
      </View>
    );
  }

  const isDark = theme === 'dark';
  const isFav = favorites.includes(book.id);

  const colors = {
    background: isDark ? '#1E1B18' : '#F7F3EB',
    text: isDark ? '#EAE6DF' : '#2B2B2B',
    textMuted: isDark ? '#A29D96' : '#6E675F',
    primary: isDark ? '#D4B483' : '#5B3924',
    secondary: isDark ? '#5B3924' : '#D4B483',
    card: isDark ? '#2E2924' : '#EFEAE0',
    border: isDark ? '#3D352E' : '#E2D9C8',
    highlight: '#8C1C13',
  };

  const renderBookCover = () => {
    if (book.localCover) {
      return (
        <Image
          source={book.localCover}
          style={styles.coverImage}
          resizeMode="cover"
        />
      );
    } else if (book.coverUrl) {
      return (
        <Image
          source={{ uri: book.coverUrl }}
          style={styles.coverImage}
          resizeMode="cover"
        />
      );
    } else {
      return (
        <LinearGradient
          colors={book.coverGradient}
          style={styles.coverGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Text style={styles.gradientTitle} numberOfLines={4}>
            {book.title}
          </Text>
          <Text style={styles.gradientAuthor} numberOfLines={1}>
            {book.author}
          </Text>
        </LinearGradient>
      );
    }
  };

  const handleReadPress = () => {
    setLastReadBook(book.id);
    navigation.navigate('Reader', { bookId: book.id });
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Custom Navigation Bar */}
      <View style={styles.navBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconBtn}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.navTitle, { color: colors.text }]} numberOfLines={1}>
          Detalhes
        </Text>
        <TouchableOpacity onPress={() => toggleFavorite(book.id)} style={styles.iconBtn}>
          <Ionicons
            name={isFav ? 'star' : 'star-outline'}
            size={24}
            color={isFav ? '#D4B483' : colors.text}
          />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Book Cover and Title Card */}
        <View style={styles.coverHeaderContainer}>
          <View style={styles.coverShadow}>{renderBookCover()}</View>
          <Text style={[styles.bookTitle, { color: colors.text }]}>{book.title}</Text>
          <Text style={[styles.bookAuthor, { color: colors.textMuted }]}>{book.author}</Text>
          <Text style={[styles.bookCategory, { color: colors.highlight }]}>
            {book.category} • {book.year}
          </Text>
        </View>

        {/* Book Stats */}
        <View style={[styles.statsRow, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.statBox}>
            <Ionicons name="document-text-outline" size={20} color={colors.primary} />
            <Text style={[styles.statValue, { color: colors.text }]}>{book.pages}</Text>
            <Text style={[styles.statLabel, { color: colors.textMuted }]}>Páginas</Text>
          </View>
          <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
          <View style={styles.statBox}>
            <Ionicons name="time-outline" size={20} color={colors.primary} />
            <Text style={[styles.statValue, { color: colors.text }]}>{book.readingTime}</Text>
            <Text style={[styles.statLabel, { color: colors.textMuted }]}>Leitura</Text>
          </View>
          <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
          <View style={styles.statBox}>
            <Ionicons name="calendar-outline" size={20} color={colors.primary} />
            <Text style={[styles.statValue, { color: colors.text }]}>{book.year}</Text>
            <Text style={[styles.statLabel, { color: colors.textMuted }]}>Publicado</Text>
          </View>
        </View>

        {/* Book Description / Historical Significance */}
        <View style={styles.descriptionSection}>
          <Text style={[styles.sectionTitle, { color: colors.primary }]}>Contexto & Sinopse</Text>
          <Text style={[styles.descriptionText, { color: colors.text }]}>{book.summary}</Text>
        </View>

        {/* Gallery for Os Lusíadas */}
        {book.id === 'lusiadas' && (
          <View style={styles.gallerySection}>
            <Text style={[styles.sectionTitle, { color: colors.primary }]}>Galeria do Acervo</Text>
            <Text style={[styles.gallerySubtitle, { color: colors.textMuted }]}>
              Imagens históricas da capa, contracapa e descrição da obra:
            </Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.galleryScroll}>
              <View style={styles.galleryCard}>
                <Image
                  source={require('../../assets/images/os-lusiadas-capa.jpeg')}
                  style={styles.galleryImage}
                  resizeMode="contain"
                />
                <Text style={[styles.galleryImageLabel, { color: colors.text }]}>Capa</Text>
              </View>
              <View style={styles.galleryCard}>
                <Image
                  source={require('../../assets/images/os-lusiadas-contra-capa.jpeg')}
                  style={styles.galleryImage}
                  resizeMode="contain"
                />
                <Text style={[styles.galleryImageLabel, { color: colors.text }]}>Contracapa</Text>
              </View>
              <View style={styles.galleryCard}>
                <Image
                  source={require('../../assets/images/os-lusiadas-descricao.jpeg')}
                  style={styles.galleryImage}
                  resizeMode="contain"
                />
                <Text style={[styles.galleryImageLabel, { color: colors.text }]}>Descrição</Text>
              </View>
            </ScrollView>
          </View>
        )}
      </ScrollView>

      {/* Footer Read Button */}
      <View style={[styles.footer, { borderTopColor: colors.border, backgroundColor: colors.background }]}>
        <TouchableOpacity style={[styles.readBtn, { backgroundColor: colors.primary }]} onPress={handleReadPress}>
          <Ionicons name="book" size={20} color={isDark ? '#1E1B18' : '#F7F3EB'} style={styles.readBtnIcon} />
          <Text style={[styles.readBtnText, { color: isDark ? '#1E1B18' : '#F7F3EB' }]}>Ler agora</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  navBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingTop: 50,
    paddingBottom: 10,
  },
  iconBtn: {
    padding: 8,
  },
  navTitle: {
    fontFamily: 'Merriweather_700Bold',
    fontSize: 18,
    flex: 1,
    textAlign: 'center',
  },
  scrollContent: {
    paddingBottom: 110,
  },
  coverHeaderContainer: {
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingTop: 15,
  },
  coverShadow: {
    shadowColor: '#000',
    shadowOffset: { width: 3, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 8,
    marginBottom: 20,
  },
  coverImage: {
    height: 250,
    width: 170,
    borderRadius: 8,
  },
  coverGradient: {
    height: 250,
    width: 170,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 15,
  },
  gradientTitle: {
    color: '#EAE6DF',
    fontFamily: 'Merriweather_700Bold',
    fontSize: 16,
    textAlign: 'center',
  },
  gradientAuthor: {
    color: '#D4B483',
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 10,
  },
  bookTitle: {
    fontFamily: 'Merriweather_700Bold',
    fontSize: 22,
    textAlign: 'center',
    marginBottom: 6,
  },
  bookAuthor: {
    fontFamily: 'Inter_400Regular',
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 4,
  },
  bookCategory: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
    textAlign: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginTop: 25,
    paddingVertical: 15,
    borderRadius: 12,
    borderWidth: 1,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  statBox: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontFamily: 'Merriweather_700Bold',
    fontSize: 14,
    marginTop: 4,
  },
  statLabel: {
    fontFamily: 'Inter_400Regular',
    fontSize: 10,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: '70%',
  },
  descriptionSection: {
    paddingHorizontal: 20,
    marginTop: 25,
  },
  sectionTitle: {
    fontFamily: 'Merriweather_700Bold',
    fontSize: 18,
    marginBottom: 12,
  },
  descriptionText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    lineHeight: 24,
  },
  gallerySection: {
    paddingHorizontal: 20,
    marginTop: 30,
  },
  gallerySubtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    marginBottom: 12,
  },
  galleryScroll: {
    paddingRight: 20,
  },
  galleryCard: {
    width: 150,
    marginRight: 15,
    alignItems: 'center',
  },
  galleryImage: {
    height: 200,
    width: 140,
    borderRadius: 6,
    backgroundColor: '#000',
  },
  galleryImageLabel: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 11,
    marginTop: 6,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 35,
    borderTopWidth: 1,
  },
  readBtn: {
    flexDirection: 'row',
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  readBtnIcon: {
    marginRight: 8,
  },
  readBtnText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 15,
  },
});
