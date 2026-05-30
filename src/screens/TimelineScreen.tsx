import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useApp } from '../context/AppContext';
import { TIMELINE_EVENTS } from '../data/timeline';
import { BOOKS } from '../data/books';
import { Ionicons } from '@expo/vector-icons';

export default function TimelineScreen({ navigation }: any) {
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
    timelineLine: isDark ? '#5B3924' : '#D4B483',
  };

  const getRelatedBookTitle = (bookId?: string) => {
    if (!bookId) return null;
    const book = BOOKS.find((b) => b.id === bookId);
    return book ? book.title : null;
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={[styles.headerTitle, { color: colors.primary }]}>Linha do Tempo</Text>
          <Text style={[styles.headerSubtitle, { color: colors.textMuted }]}>
            Uma jornada cronológica pela história lusófona
          </Text>
        </View>
        <TouchableOpacity onPress={() => navigation.openDrawer()}>
          <Ionicons name="menu" size={28} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.timelineScroll}>
        <View style={styles.timelineWrapper}>
          {/* Vertical timeline connector line */}
          <View style={[styles.verticalLine, { backgroundColor: colors.timelineLine }]} />

          {TIMELINE_EVENTS.map((event, index) => {
            const relatedBookTitle = getRelatedBookTitle(event.relatedBookId);
            return (
              <View key={index} style={styles.timelineItem}>
                {/* Year Indicator Node */}
                <View style={styles.nodeWrapper}>
                  <View style={[styles.nodeCircle, { borderColor: colors.primary, backgroundColor: colors.background }]}>
                    <View style={[styles.nodeInnerCircle, { backgroundColor: colors.highlight }]} />
                  </View>
                </View>

                {/* Event Card */}
                <View style={[styles.eventCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
                  <View style={styles.eventHeader}>
                    <Text style={[styles.eventYear, { color: colors.highlight }]}>{event.year}</Text>
                    <Text style={[styles.eventPeriod, { color: colors.textMuted }]}>{event.period}</Text>
                  </View>
                  
                  <Text style={[styles.eventTitle, { color: colors.text }]}>{event.title}</Text>
                  <Text style={[styles.eventDescription, { color: colors.textMuted }]}>
                    {event.description}
                  </Text>

                  {/* Contextual Link to Book */}
                  {event.relatedBookId && relatedBookTitle && (
                    <TouchableOpacity
                      style={[styles.bookLink, { borderTopColor: colors.border }]}
                      onPress={() => navigation.navigate('BookDetails', { bookId: event.relatedBookId })}
                    >
                      <Ionicons name="book-outline" size={16} color={colors.primary} style={styles.bookIcon} />
                      <Text style={[styles.bookLinkText, { color: colors.primary }]} numberOfLines={1}>
                        Ler sobre: {relatedBookTitle}
                      </Text>
                      <Ionicons name="arrow-forward" size={14} color={colors.primary} />
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            );
          })}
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
  timelineScroll: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 45,
  },
  timelineWrapper: {
    position: 'relative',
    paddingLeft: 30,
  },
  verticalLine: {
    position: 'absolute',
    left: 10,
    top: 5,
    bottom: 5,
    width: 2,
    borderRadius: 1,
  },
  timelineItem: {
    position: 'relative',
    marginBottom: 25,
  },
  nodeWrapper: {
    position: 'absolute',
    left: -31,
    top: 15,
    zIndex: 1,
  },
  nodeCircle: {
    height: 22,
    width: 22,
    borderRadius: 11,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nodeInnerCircle: {
    height: 8,
    width: 8,
    borderRadius: 4,
  },
  eventCard: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  eventHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  eventYear: {
    fontFamily: 'Merriweather_700Bold',
    fontSize: 18,
  },
  eventPeriod: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 10,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  eventTitle: {
    fontFamily: 'Merriweather_700Bold',
    fontSize: 15,
    marginBottom: 8,
  },
  eventDescription: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    lineHeight: 20,
  },
  bookLink: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
  },
  bookIcon: {
    marginRight: 6,
  },
  bookLinkText: {
    flex: 1,
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
  },
});
