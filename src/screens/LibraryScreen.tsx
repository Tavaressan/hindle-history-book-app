import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
} from 'react-native';
import { useApp } from '../context/AppContext';
import { BOOKS } from '../data/books';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const CATEGORIES = [
  'Todos',
  'Portugal',
  'Brasil Colonial',
  'Império',
  'Literatura Brasileira',
  'República',
];

export default function LibraryScreen({ navigation }: any) {
  const { theme } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  const isDark = theme === 'dark';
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

  const filteredBooks = selectedCategory === 'Todos'
    ? BOOKS
    : BOOKS.filter((b) => b.category === selectedCategory);

  const renderBookCover = (book: any, height: number = 110, widthVal: number = 75) => {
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
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={[styles.headerTitle, { color: colors.primary }]}>Biblioteca</Text>
          <Text style={[styles.headerSubtitle, { color: colors.textMuted }]}>
            Explore os grandes marcos da nossa história
          </Text>
        </View>
        <TouchableOpacity onPress={() => navigation.openDrawer()}>
          <Ionicons name="menu" size={28} color={colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Category Tabs */}
      <View style={styles.categoriesContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesScroll}
        >
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <TouchableOpacity
                key={cat}
                style={[
                  styles.categoryTab,
                  {
                    backgroundColor: isSelected ? colors.primary : colors.card,
                    borderColor: isSelected ? colors.primary : colors.border,
                  },
                ]}
                onPress={() => setSelectedCategory(cat)}
              >
                <Text
                  style={[
                    styles.categoryText,
                    {
                      color: isSelected
                        ? (isDark ? '#1E1B18' : '#F7F3EB')
                        : colors.text,
                      fontFamily: isSelected ? 'Inter_600SemiBold' : 'Inter_400Regular',
                    },
                  ]}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Books List */}
      <FlatList
        data={filteredBooks}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.bookCard, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() => navigation.navigate('BookDetails', { bookId: item.id })}
          >
            {renderBookCover(item)}
            
            <View style={styles.bookInfo}>
              <Text style={[styles.bookCategory, { color: colors.highlight }]}>
                {item.category.toUpperCase()}
              </Text>
              <Text style={[styles.bookTitle, { color: colors.text }]} numberOfLines={1}>
                {item.title}
              </Text>
              <Text style={[styles.bookAuthor, { color: colors.textMuted }]} numberOfLines={1}>
                {item.author}
              </Text>
              
              <View style={styles.metaContainer}>
                <View style={styles.metaItem}>
                  <Ionicons name="calendar-outline" size={12} color={colors.textMuted} />
                  <Text style={[styles.metaText, { color: colors.textMuted }]}>{item.year}</Text>
                </View>
                <View style={styles.metaItem}>
                  <Ionicons name="document-text-outline" size={12} color={colors.textMuted} />
                  <Text style={[styles.metaText, { color: colors.textMuted }]}>{item.pages} pág.</Text>
                </View>
                <View style={styles.metaItem}>
                  <Ionicons name="time-outline" size={12} color={colors.textMuted} />
                  <Text style={[styles.metaText, { color: colors.textMuted }]}>{item.readingTime}</Text>
                </View>
              </View>
            </View>
            
            <View style={styles.arrowIcon}>
              <Ionicons name="chevron-forward" size={20} color={colors.primary} />
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="book-outline" size={60} color={colors.textMuted} />
            <Text style={[styles.emptyText, { color: colors.text }]}>
              Nenhum livro encontrado nesta categoria.
            </Text>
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
  categoriesContainer: {
    marginBottom: 10,
  },
  categoriesScroll: {
    paddingHorizontal: 20,
    paddingVertical: 5,
  },
  categoryTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
  },
  categoryText: {
    fontSize: 13,
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 30,
  },
  bookCard: {
    flexDirection: 'row',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  bookInfo: {
    flex: 1,
    marginLeft: 15,
    justifyContent: 'center',
  },
  bookCategory: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 9,
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  bookTitle: {
    fontFamily: 'Merriweather_700Bold',
    fontSize: 15,
  },
  bookAuthor: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    marginTop: 2,
    marginBottom: 10,
  },
  metaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },
  metaText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 10,
    marginLeft: 4,
  },
  arrowIcon: {
    paddingLeft: 10,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
  },
  emptyText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    marginTop: 15,
    textAlign: 'center',
  },
  coverImage: {
    borderRadius: 6,
  },
  coverGradient: {
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 6,
  },
  gradientTitle: {
    color: '#EAE6DF',
    fontFamily: 'Merriweather_700Bold',
    fontSize: 9,
    textAlign: 'center',
  },
  gradientAuthor: {
    color: '#D4B483',
    fontFamily: 'Inter_600SemiBold',
    fontSize: 7,
    textAlign: 'center',
    marginTop: 3,
  },
});
