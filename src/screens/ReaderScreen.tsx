import React, { useRef, useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useApp } from '../context/AppContext';
import { BOOKS } from '../data/books';
import { Ionicons } from '@expo/vector-icons';

export default function ReaderScreen({ route, navigation }: any) {
  const { bookId } = route.params;
  const {
    theme,
    fontSize,
    increaseFontSize,
    decreaseFontSize,
    toggleTheme,
    readingProgress,
    saveReadingProgress,
  } = useApp();

  const book = BOOKS.find((b) => b.id === bookId);
  const scrollViewRef = useRef<ScrollView>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [hasScrolledToOffset, setHasScrolledToOffset] = useState(false);

  if (!book) {
    return (
      <View style={styles.errorContainer}>
        <Text>Livro não encontrado.</Text>
      </View>
    );
  }

  const isDark = theme === 'dark';
  const savedOffset = readingProgress[book.id] || 0;

  const colors = {
    background: isDark ? '#1C1917' : '#F7F3EB',
    text: isDark ? '#EAE6DF' : '#2B2B2B',
    textMuted: isDark ? '#A29D96' : '#6E675F',
    primary: isDark ? '#D4B483' : '#5B3924',
    card: isDark ? '#2E2924' : '#EFEAE0',
    border: isDark ? '#3D352E' : '#E2D9C8',
    highlight: '#8C1C13',
    progressBar: '#8C1C13',
  };

  const handleScroll = (event: any) => {
    const { contentOffset, layoutMeasurement, contentSize } = event.nativeEvent;
    const height = contentSize.height - layoutMeasurement.height;
    
    if (height > 0) {
      const currentProgress = contentOffset.y / height;
      const clampedProgress = Math.max(0, Math.min(1, currentProgress));
      setScrollProgress(clampedProgress);
      // Save the actual scroll Y offset so we can restore it exactly
      saveReadingProgress(book.id, contentOffset.y);
    }
  };

  // Restore scroll offset on layout/mount
  const restoreScrollPosition = () => {
    if (!hasScrolledToOffset && scrollViewRef.current && savedOffset > 0) {
      // Small timeout to ensure the ScrollView has fully rendered its content layout
      setTimeout(() => {
        scrollViewRef.current?.scrollTo({ y: savedOffset, animated: false });
        setHasScrolledToOffset(true);
      }, 100);
    } else {
      setHasScrolledToOffset(true);
    }
  };

  // Render paragraphs, styling citations/poetry differently
  const paragraphs = book.excerpt.split('\n\n');

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Reader Control Header */}
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconBtn}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        
        <View style={styles.titleContainer}>
          <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
            {book.title}
          </Text>
        </View>

        <View style={styles.controls}>
          {/* Font Controls */}
          <TouchableOpacity onPress={decreaseFontSize} style={styles.controlBtn}>
            <Text style={[styles.controlText, { color: colors.text, fontSize: 13 }]}>A-</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={increaseFontSize} style={styles.controlBtn}>
            <Text style={[styles.controlText, { color: colors.text, fontSize: 16, fontFamily: 'Inter_600SemiBold' }]}>A+</Text>
          </TouchableOpacity>

          {/* Theme Toggle */}
          <TouchableOpacity onPress={toggleTheme} style={styles.controlBtn}>
            <Ionicons name={isDark ? 'sunny' : 'moon'} size={20} color={colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Progress Bar */}
      <View style={styles.progressTrack}>
        <View
          style={[
            styles.progressIndicator,
            {
              width: `${scrollProgress * 100}%`,
              backgroundColor: colors.progressBar,
            },
          ]}
        />
      </View>

      {/* Reader Text View */}
      <ScrollView
        ref={scrollViewRef}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        onContentSizeChange={restoreScrollPosition}
        contentContainerStyle={styles.textContainer}
      >
        {/* Book Title Heading */}
        <Text style={[styles.headingTitle, { color: colors.primary }]}>{book.title}</Text>
        <Text style={[styles.headingAuthor, { color: colors.textMuted }]}>{book.author}</Text>
        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        {/* Excerpt Body */}
        {paragraphs.map((p, index) => {
          // Identify if it's poetry (e.g. Os Lusíadas stanzas with line breaks)
          const isPoetry = book.id === 'lusiadas' || p.includes('\n');
          
          if (isPoetry) {
            return (
              <View key={index} style={styles.poetryBlock}>
                {p.split('\n').map((line, lineIndex) => (
                  <Text
                    key={lineIndex}
                    style={[
                      styles.poetryLine,
                      {
                        color: colors.text,
                        fontSize: fontSize - 1,
                        lineHeight: fontSize * 1.5,
                      },
                    ]}
                  >
                    {line}
                  </Text>
                ))}
              </View>
            );
          }

          // Check if paragraph looks like a citation
          const isCitation = p.startsWith('AO VERME') || p.startsWith('Senhor:') || p.includes('D. PEDRO PRIMEIRO');

          return (
            <Text
              key={index}
              style={[
                styles.paragraph,
                {
                  color: colors.text,
                  fontSize: fontSize,
                  lineHeight: fontSize * 1.6,
                  fontFamily: isCitation ? 'CormorantGaramond_500Medium_Italic' : 'Inter_400Regular',
                  fontStyle: isCitation ? 'italic' : 'normal',
                  textAlign: isCitation ? 'center' : 'justify',
                  marginVertical: isCitation ? 18 : 12,
                },
              ]}
            >
              {p}
            </Text>
          );
        })}

        {/* End of Excerpt Note */}
        <View style={styles.endContainer}>
          <View style={[styles.endLine, { backgroundColor: colors.border }]} />
          <Text style={[styles.endText, { color: colors.textMuted }]}>Fim do Excertório</Text>
          <View style={[styles.endLine, { backgroundColor: colors.border }]} />
        </View>
      </ScrollView>
    </SafeAreaView>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingTop: 10,
    paddingBottom: 10,
    borderBottomWidth: 1,
  },
  iconBtn: {
    padding: 8,
  },
  titleContainer: {
    flex: 1,
    paddingHorizontal: 10,
  },
  title: {
    fontFamily: 'Merriweather_700Bold',
    fontSize: 16,
    textAlign: 'center',
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  controlBtn: {
    padding: 8,
    marginHorizontal: 4,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 32,
  },
  controlText: {
    textAlign: 'center',
  },
  progressTrack: {
    height: 3,
    width: '100%',
    backgroundColor: 'rgba(0,0,0,0.05)',
  },
  progressIndicator: {
    height: 3,
  },
  textContainer: {
    paddingHorizontal: 24,
    paddingTop: 30,
    paddingBottom: 60,
  },
  headingTitle: {
    fontFamily: 'Merriweather_700Bold',
    fontSize: 24,
    textAlign: 'center',
    marginBottom: 6,
  },
  headingAuthor: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
  },
  divider: {
    height: 1,
    width: '60%',
    alignSelf: 'center',
    marginBottom: 30,
  },
  paragraph: {
    marginBottom: 16,
  },
  poetryBlock: {
    marginVertical: 14,
    paddingLeft: 30,
  },
  poetryLine: {
    fontFamily: 'CormorantGaramond_500Medium_Italic',
    fontStyle: 'italic',
    marginBottom: 4,
  },
  endContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 40,
    marginBottom: 20,
  },
  endLine: {
    height: 1,
    width: 60,
  },
  endText: {
    fontFamily: 'Merriweather_700Bold',
    fontSize: 12,
    marginHorizontal: 15,
  },
});
