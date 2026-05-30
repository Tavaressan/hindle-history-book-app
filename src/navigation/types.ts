import { NavigatorScreenParams } from '@react-navigation/native';

export type RootStackParamList = {
  MainDrawer: NavigatorScreenParams<DrawerParamList>;
  BookDetails: { bookId: string };
  Reader: { bookId: string };
};

export type DrawerParamList = {
  MainTabs: NavigatorScreenParams<TabParamList>;
  About: undefined;
};

export type TabParamList = {
  HomeTab: undefined;
  LibraryTab: undefined;
  FavoritesTab: undefined;
  TimelineTab: undefined;
};
