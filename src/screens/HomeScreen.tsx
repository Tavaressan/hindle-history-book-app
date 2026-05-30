import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  Dimensions,
  FlatList,
} from 'react-native';
import { useApp } from '../context/AppContext';
import { BOOKS } from '../data/books';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.65;

export default function HomeScreen({ navigation }: any) {
  const { theme, lastReadBookId, readingProgress, toggleFavorite, favorites } = useApp();
  const [searchQuery, setSearchQuery] = useState('');

  // Colors based on theme
  const isDark = theme === 'dark';
  const colors = {
    background: isDark ? '#1E1B18' : '#F7F3EB',
    text: isDark ? '#EAE6DF' : '#2B2B2B',
    textMuted: isDark ? '#A29D96' : '#6E675F',
    primary: isDark ? '#D4B483' : '#5B3924',
    secondary: isDark ? '#5B3924' : '#D4B483',
    card: isDark ? '#2E2924' : '#EFEAE0',
    highlight: '#8C1C13',
    border: isDark ? '#3D352E' : '#E2D9C8',
    inputBg: isDark ? '#2E2924' : '#FFFFFF',
  };

  // Filter books based on search query (title, author, category)
  const filteredBooks = searchQuery
    ? BOOKS.filter(
        (b) =>
          b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          b.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
          b.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const featuredBooks = BOOKS.slice(0, 3);
  const recommendations = BOOKS.slice(3, 7);
  const lastReadBook = BOOKS.find((b) => b.id === lastReadBookId);
  const progress = lastReadBookId ? readingProgress[lastReadBookId] || 0 : 0;

  const renderBookCover = (book: any, height: number = 180, widthVal: number = 120) => {
    if (book.localCover) {
      return (
        <Image
          source={book.localCover}
          style={[styles.coverImage, { height, width: widthVal }]}
          resizeMode="cover"
        />
      );
    } else if (book.coverUrl) {
      return (
        <Image
          source={{ uri: book.coverUrl }}
          style={[styles.coverImage, { height, width: widthVal }]}
          resizeMode="cover"
        />
      );
    } else {
      return (
        <LinearGradient
          colors={book.coverGradient}
          style={[styles.coverGradient, { height, width: widthVal }]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Text style={styles.gradientTitle} numberOfLines={3}>
            {book.title}
          </Text>
          <Text style={styles.gradientAuthor} numberOfLines={1}>
            {book.author}
          </Text>
        </LinearGradient>
      );
    }
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={[styles.slogan, { color: colors.primary }]}>Hindle</Text>
          <Text style={[styles.subtitle, { color: colors.textMuted }]}>
            "A história lusófona na palma da mão."
          </Text>
        </View>
        <TouchableOpacity onPress={() => navigation.openDrawer()}>
          <Ionicons name="menu" size={28} color={colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Search Input */}
      <View style={[styles.searchContainer, { backgroundColor: colors.inputBg, borderColor: colors.border }]}>
        <Ionicons name="search" size={20} color={colors.textMuted} style={styles.searchIcon} />
        <TextInput
          placeholder="Pesquisar autor, livro, período..."
          placeholderTextColor={colors.textMuted}
          style={[styles.searchInput, { color: colors.text }]}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Ionicons name="close-circle" size={18} color={colors.textMuted} />
          </TouchableOpacity>
        )}
      </View>

      {/* Search Results */}
      {searchQuery.length > 0 && (
        <View style={[styles.searchResults, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.primary, fontSize: 16, marginHorizontal: 15, marginTop: 10 }]}>
            Resultados da busca ({filteredBooks.length})
          </Text>
          {filteredBooks.length === 0 ? (
            <Text style={[styles.emptySearchText, { color: colors.textMuted }]}>Nenhum livro encontrado.</Text>
          ) : (
            <FlatList
              data={filteredBooks}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[styles.searchResultItem, { borderBottomColor: colors.border }]}
                  onPress={() => {
                    setSearchQuery('');
                    navigation.navigate('BookDetails', { bookId: item.id });
                  }}
                >
                  {renderBookCover(item, 60, 40)}
                  <View style={styles.searchResultInfo}>
                    <Text style={[styles.searchResultTitle, { color: colors.text }]} numberOfLines={1}>
                      {item.title}
                    </Text>
                    <Text style={[styles.searchResultAuthor, { color: colors.textMuted }]} numberOfLines={1}>
                      {item.author} • {item.year}
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={18} color={colors.primary} />
                </TouchableOpacity>
              )}
            />
          )}
        </View>
      )}

      {/* Continuar Lendo (Resume Reading) */}
      {lastReadBook && (
        <View style={styles.sectionContainer}>
          <Text style={[styles.sectionTitle, { color: colors.primary }]}>Últimos Lidos</Text>
          <TouchableOpacity
            style={[styles.resumeCard, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() => navigation.navigate('Reader', { bookId: lastReadBook.id })}
          >
            {renderBookCover(lastReadBook, 100, 70)}
            <View style={styles.resumeInfo}>
              <Text style={[styles.categoryBadge, { color: colors.highlight }]}>
                {lastReadBook.category.toUpperCase()}
              </Text>
              <Text style={[styles.resumeTitle, { color: colors.text }]} numberOfLines={1}>
                {lastReadBook.title}
              </Text>
              <Text style={[styles.resumeAuthor, { color: colors.textMuted }]}>
                {lastReadBook.author}
              </Text>
              
              <View style={styles.progressContainer}>
                <View style={styles.progressBarBg}>
                  <View style={[styles.progressBarFill, { width: `${progress * 100}%`, backgroundColor: colors.primary }]} />
                </View>
                <Text style={[styles.progressText, { color: colors.textMuted }]}>
                  {Math.round(progress * 100)}% concluído
                </Text>
              </View>
            </View>
            <View style={[styles.resumeActionBtn, { backgroundColor: colors.primary }]}>
              <Ionicons name="play" size={18} color={isDark ? '#1E1B18' : '#F7F3EB'} />
            </View>
          </TouchableOpacity>
        </View>
      )}

      {/* Livros em Destaque */}
      <View style={styles.sectionContainer}>
        <Text style={[styles.sectionTitle, { color: colors.primary }]}>Livros em Destaque</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          snapToInterval={CARD_WIDTH + 20}
          decelerationRate="fast"
          contentContainerStyle={styles.carouselContainer}
        >
          {featuredBooks.map((book) => {
            const isFav = favorites.includes(book.id);
            return (
              <TouchableOpacity
                key={book.id}
                style={[styles.featuredCard, { backgroundColor: colors.card, borderColor: colors.border }]}
                onPress={() => navigation.navigate('BookDetails', { bookId: book.id })}
              >
                <View style={styles.cardCoverContainer}>
                  {renderBookCover(book, 180, 120)}
                  <TouchableOpacity
                    style={[styles.favoriteBtn, { backgroundColor: 'rgba(0,0,0,0.5)' }]}
                    onPress={() => toggleFavorite(book.id)}
                  >
                    <Ionicons
                      name={isFav ? 'star' : 'star-outline'}
                      size={20}
                      color={isFav ? '#D4B483' : '#FFFFFF'}
                    />
                  </TouchableOpacity>
                </View>
                <Text style={[styles.featuredTitle, { color: colors.text }]} numberOfLines={1}>
                  {book.title}
                </Text>
                <Text style={[styles.featuredAuthor, { color: colors.textMuted }]} numberOfLines={1}>
                  {book.author}
                </Text>
                <Text style={[styles.featuredYear, { color: colors.primary }]}>
                  {book.year}
                </Text>
                <TouchableOpacity
                  style={[styles.readNowBtn, { backgroundColor: colors.primary }]}
                  onPress={() => navigation.navigate('Reader', { bookId: book.id })}
                >
                  <Text style={[styles.readNowBtnText, { color: isDark ? '#1E1B18' : '#F7F3EB' }]}>
                    Ler agora
                  </Text>
                </TouchableOpacity>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Recomendações */}
      <View style={[styles.sectionContainer, { marginBottom: 30 }]}>
        <Text style={[styles.sectionTitle, { color: colors.primary }]}>Recomendações</Text>
        {recommendations.map((book) => (
          <TouchableOpacity
            key={book.id}
            style={[styles.recCard, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() => navigation.navigate('BookDetails', { bookId: book.id })}
          >
            {renderBookCover(book, 80, 55)}
            <View style={styles.recInfo}>
              <Text style={[styles.recCategory, { color: colors.highlight }]}>{book.category}</Text>
              <Text style={[styles.recTitle, { color: colors.text }]} numberOfLines={1}>
                {book.title}
              </Text>
              <Text style={[styles.recAuthor, { color: colors.textMuted }]} numberOfLines={1}>
                {book.author}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.primary} />
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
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
  slogan: {
    fontFamily: 'Merriweather_700Bold',
    fontSize: 28,
  },
  subtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    marginTop: 2,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    paddingHorizontal: 12,
    height: 48,
    borderRadius: 24,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
  },
  searchResults: {
    marginHorizontal: 20,
    marginTop: 10,
    borderRadius: 12,
    borderWidth: 1,
    overflow: 'hidden',
    elevation: 3,
  },
  emptySearchText: {
    padding: 15,
    fontFamily: 'Inter_400Regular',
    textAlign: 'center',
  },
  searchResultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderBottomWidth: 1,
  },
  searchResultInfo: {
    flex: 1,
    marginLeft: 12,
  },
  searchResultTitle: {
    fontFamily: 'Merriweather_700Bold',
    fontSize: 14,
  },
  searchResultAuthor: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    marginTop: 2,
  },
  sectionContainer: {
    marginTop: 25,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontFamily: 'Merriweather_700Bold',
    fontSize: 20,
    marginBottom: 15,
  },
  resumeCard: {
    flexDirection: 'row',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  resumeInfo: {
    flex: 1,
    marginLeft: 15,
    justifyContent: 'center',
  },
  categoryBadge: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 9,
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  resumeTitle: {
    fontFamily: 'Merriweather_700Bold',
    fontSize: 15,
  },
  resumeAuthor: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    marginTop: 2,
  },
  progressContainer: {
    marginTop: 10,
  },
  progressBarBg: {
    height: 4,
    backgroundColor: 'rgba(0,0,0,0.1)',
    borderRadius: 2,
    width: '90%',
  },
  progressBarFill: {
    height: 4,
    borderRadius: 2,
  },
  progressText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 10,
    marginTop: 4,
  },
  resumeActionBtn: {
    height: 36,
    width: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  carouselContainer: {
    paddingRight: 20,
  },
  featuredCard: {
    width: CARD_WIDTH,
    marginRight: 20,
    borderRadius: 16,
    padding: 15,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  cardCoverContainer: {
    position: 'relative',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  favoriteBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    height: 32,
    width: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featuredTitle: {
    fontFamily: 'Merriweather_700Bold',
    fontSize: 16,
    textAlign: 'center',
  },
  featuredAuthor: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 4,
  },
  featuredYear: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 2,
    marginBottom: 12,
  },
  readNowBtn: {
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  readNowBtnText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 13,
  },
  recCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 3,
    elevation: 1,
  },
  recInfo: {
    flex: 1,
    marginLeft: 15,
  },
  recCategory: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 10,
    marginBottom: 3,
  },
  recTitle: {
    fontFamily: 'Merriweather_700Bold',
    fontSize: 14,
  },
  recAuthor: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    marginTop: 2,
  },
  coverImage: {
    borderRadius: 8,
  },
  coverGradient: {
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
  },
  gradientTitle: {
    color: '#EAE6DF',
    fontFamily: 'Merriweather_700Bold',
    fontSize: 12,
    textAlign: 'center',
  },
  gradientAuthor: {
    color: '#D4B483',
    fontFamily: 'Inter_600SemiBold',
    fontSize: 9,
    textAlign: 'center',
    marginTop: 5,
  },
});
