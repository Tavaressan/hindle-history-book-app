import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { useApp } from '../context/AppContext';
import { BOOKS } from '../data/books';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');
const COLUMN_WIDTH = (width - 50) / 2;

export default function FavoritesScreen({ navigation }: any) {
  const { theme, favorites } = useApp();

  const favoriteBooks = BOOKS.filter((b) => favorites.includes(b.id));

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

  const renderBookCover = (book: any) => {
    const height = 200;
    const widthVal = COLUMN_WIDTH - 20;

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

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={[styles.headerTitle, { color: colors.primary }]}>Favoritos</Text>
          <Text style={[styles.headerSubtitle, { color: colors.textMuted }]}>
            Sua coleção pessoal de leitura
          </Text>
        </View>
        <TouchableOpacity onPress={() => navigation.openDrawer()}>
          <Ionicons name="menu" size={28} color={colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Grid of Favorites */}
      <FlatList
        data={favoriteBooks}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.listContainer}
        columnWrapperStyle={styles.columnWrapper}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.bookCard, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() => navigation.navigate('BookDetails', { bookId: item.id })}
          >
            <View style={styles.coverShadow}>{renderBookCover(item)}</View>
            <Text style={[styles.bookTitle, { color: colors.text }]} numberOfLines={1}>
              {item.title}
            </Text>
            <Text style={[styles.bookAuthor, { color: colors.textMuted }]} numberOfLines={1}>
              {item.author}
            </Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="star-outline" size={70} color={colors.textMuted} />
            <Text style={[styles.emptyText, { color: colors.text }]}>
              Sua lista de favoritos está vazia.
            </Text>
            <Text style={[styles.emptySubtext, { color: colors.textMuted }]}>
              Explore nossa biblioteca e marque seus clássicos preferidos para tê-los sempre por perto.
            </Text>
            <TouchableOpacity
              style={[styles.exploreBtn, { backgroundColor: colors.primary }]}
              onPress={() => navigation.navigate('LibraryTab')}
            >
              <Text style={[styles.exploreBtnText, { color: isDark ? '#1E1B18' : '#F7F3EB' }]}>
                Explorar Biblioteca
              </Text>
            </TouchableOpacity>
          </View>
        }
      />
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
  listContainer: {
    paddingHorizontal: 15,
    paddingTop: 10,
    paddingBottom: 30,
    flexGrow: 1,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  bookCard: {
    width: COLUMN_WIDTH,
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  coverShadow: {
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 4,
    marginBottom: 10,
  },
  coverImage: {
    borderRadius: 6,
  },
  coverGradient: {
    borderRadius: 6,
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
  bookTitle: {
    fontFamily: 'Merriweather_700Bold',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 4,
  },
  bookAuthor: {
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
    textAlign: 'center',
    marginTop: 2,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 30,
    paddingTop: 80,
  },
  emptyText: {
    fontFamily: 'Merriweather_700Bold',
    fontSize: 18,
    marginTop: 20,
    textAlign: 'center',
  },
  emptySubtext: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 20,
    marginBottom: 25,
  },
  exploreBtn: {
    height: 44,
    paddingHorizontal: 24,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  exploreBtnText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
  },
});
