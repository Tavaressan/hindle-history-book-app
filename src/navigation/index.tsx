import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItem,
} from '@react-navigation/drawer';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useApp } from '../context/AppContext';
import { Ionicons } from '@expo/vector-icons';

import { RootStackParamList, DrawerParamList, TabParamList } from './types';

// Screens
import HomeScreen from '../screens/HomeScreen';
import LibraryScreen from '../screens/LibraryScreen';
import BookDetailsScreen from '../screens/BookDetailsScreen';
import ReaderScreen from '../screens/ReaderScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import TimelineScreen from '../screens/TimelineScreen';
import AboutScreen from '../screens/AboutScreen';

// Custom Drawer Component
function CustomDrawerContent(props: any) {
  const { theme } = useApp();
  const isDark = theme === 'dark';

  const colors = {
    drawerBg: isDark ? '#1C1917' : '#F7F3EB',
    headerBg: isDark ? '#2E2924' : '#5B3924',
    headerText: '#EAE6DF',
    headerSub: '#D4B483',
    itemText: isDark ? '#EAE6DF' : '#2B2B2B',
    activeText: isDark ? '#1E1B18' : '#F7F3EB',
    activeBg: isDark ? '#D4B483' : '#5B3924',
  };

  const state = props.state;
  const activeRouteName = state.routeNames[state.index];

  // Logic to determine if a specific tab is active
  const getTabFocused = (tabIndex: number) => {
    if (activeRouteName !== 'MainTabs') return false;
    const tabState = state.routes[state.index].state;
    if (!tabState) {
      // On initial load, index is 0 (Home)
      return tabIndex === 0;
    }
    return tabState.index === tabIndex;
  };

  return (
    <DrawerContentScrollView {...props} style={{ backgroundColor: colors.drawerBg }} contentContainerStyle={{ paddingTop: 0 }}>
      {/* Drawer Title Block */}
      <View style={[styles.drawerHeader, { backgroundColor: colors.headerBg }]}>
        <Text style={styles.drawerTitle}>Hindle</Text>
        <Text style={styles.drawerSubtitle}>A história lusófona na palma da mão</Text>
      </View>

      {/* Custom Menu Navigation Links */}
      <DrawerItem
        label="Início"
        labelStyle={styles.drawerLabel}
        icon={({ size, focused }) => (
          <Ionicons
            name={focused ? 'home' : 'home-outline'}
            size={size}
            color={focused ? colors.activeText : colors.itemText}
          />
        )}
        activeTintColor={colors.activeText}
        inactiveTintColor={colors.itemText}
        activeBackgroundColor={colors.activeBg}
        focused={getTabFocused(0)}
        onPress={() => props.navigation.navigate('MainTabs', { screen: 'HomeTab' })}
      />

      <DrawerItem
        label="Biblioteca"
        labelStyle={styles.drawerLabel}
        icon={({ size, focused }) => (
          <Ionicons
            name={focused ? 'book' : 'book-outline'}
            size={size}
            color={focused ? colors.activeText : colors.itemText}
          />
        )}
        activeTintColor={colors.activeText}
        inactiveTintColor={colors.itemText}
        activeBackgroundColor={colors.activeBg}
        focused={getTabFocused(1)}
        onPress={() => props.navigation.navigate('MainTabs', { screen: 'LibraryTab' })}
      />

      <DrawerItem
        label="Favoritos"
        labelStyle={styles.drawerLabel}
        icon={({ size, focused }) => (
          <Ionicons
            name={focused ? 'star' : 'star-outline'}
            size={size}
            color={focused ? colors.activeText : colors.itemText}
          />
        )}
        activeTintColor={colors.activeText}
        inactiveTintColor={colors.itemText}
        activeBackgroundColor={colors.activeBg}
        focused={getTabFocused(2)}
        onPress={() => props.navigation.navigate('MainTabs', { screen: 'FavoritesTab' })}
      />

      <DrawerItem
        label="Linha do Tempo"
        labelStyle={styles.drawerLabel}
        icon={({ size, focused }) => (
          <Ionicons
            name={focused ? 'time' : 'time-outline'}
            size={size}
            color={focused ? colors.activeText : colors.itemText}
          />
        )}
        activeTintColor={colors.activeText}
        inactiveTintColor={colors.itemText}
        activeBackgroundColor={colors.activeBg}
        focused={getTabFocused(3)}
        onPress={() => props.navigation.navigate('MainTabs', { screen: 'TimelineTab' })}
      />

      <DrawerItem
        label="Sobre"
        labelStyle={styles.drawerLabel}
        icon={({ size, focused }) => (
          <Ionicons
            name={focused ? 'information-circle' : 'information-circle-outline'}
            size={size}
            color={focused ? colors.activeText : colors.itemText}
          />
        )}
        activeTintColor={colors.activeText}
        inactiveTintColor={colors.itemText}
        activeBackgroundColor={colors.activeBg}
        focused={activeRouteName === 'About'}
        onPress={() => props.navigation.navigate('About')}
      />
    </DrawerContentScrollView>
  );
}

// Bottom Tab Navigator
const Tab = createBottomTabNavigator<TabParamList>();
function TabNavigator() {
  const { theme } = useApp();
  const isDark = theme === 'dark';

  const colors = {
    tabBarBg: isDark ? '#1C1917' : '#F7F3EB',
    activeTab: isDark ? '#D4B483' : '#5B3924',
    inactiveTab: isDark ? '#A29D96' : '#6E675F',
    border: isDark ? '#3D352E' : '#E2D9C8',
  };

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.tabBarBg,
          borderTopColor: colors.border,
          borderTopWidth: 1,
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarActiveTintColor: colors.activeTab,
        tabBarInactiveTintColor: colors.inactiveTab,
        tabBarLabelStyle: {
          fontFamily: 'Inter_600SemiBold',
          fontSize: 10,
        },
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Início',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'home' : 'home-outline'} size={22} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="LibraryTab"
        component={LibraryScreen}
        options={{
          tabBarLabel: 'Biblioteca',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'book' : 'book-outline'} size={22} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="FavoritesTab"
        component={FavoritesScreen}
        options={{
          tabBarLabel: 'Favoritos',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'star' : 'star-outline'} size={22} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="TimelineTab"
        component={TimelineScreen}
        options={{
          tabBarLabel: 'Timeline',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'time' : 'time-outline'} size={22} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

// Drawer Navigator
const Drawer = createDrawerNavigator<DrawerParamList>();
function DrawerNavigator() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerType: 'slide',
        drawerStyle: {
          width: 280,
        },
      }}
    >
      <Drawer.Screen name="MainTabs" component={TabNavigator} />
      <Drawer.Screen name="About" component={AboutScreen} />
    </Drawer.Navigator>
  );
}

// Root Stack Navigator
const Stack = createNativeStackNavigator<RootStackParamList>();
export default function Navigation() {
  const { theme } = useApp();
  const isDark = theme === 'dark';

  const navTheme = {
    ...DefaultTheme,
    dark: isDark,
    colors: {
      ...DefaultTheme.colors,
      primary: isDark ? '#D4B483' : '#5B3924',
      background: isDark ? '#1E1B18' : '#F7F3EB',
      card: isDark ? '#1C1917' : '#F7F3EB',
      text: isDark ? '#EAE6DF' : '#2B2B2B',
      border: isDark ? '#3D352E' : '#E2D9C8',
    },
  };

  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="MainDrawer" component={DrawerNavigator} />
        <Stack.Screen name="BookDetails" component={BookDetailsScreen} />
        <Stack.Screen name="Reader" component={ReaderScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  drawerHeader: {
    paddingVertical: 40,
    paddingHorizontal: 20,
    marginBottom: 10,
    justifyContent: 'center',
  },
  drawerTitle: {
    fontFamily: 'Merriweather_700Bold',
    fontSize: 26,
    color: '#EAE6DF',
  },
  drawerSubtitle: {
    fontFamily: 'CormorantGaramond_500Medium_Italic',
    fontSize: 14,
    color: '#D4B483',
    fontStyle: 'italic',
    marginTop: 4,
  },
  drawerLabel: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
  },
});
