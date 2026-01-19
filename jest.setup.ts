//jest.setup.ts
import "@testing-library/jest-native/extend-expect";

// AsyncStorage mock
jest.mock("@react-native-async-storage/async-storage", () =>
  require("@react-native-async-storage/async-storage/jest/async-storage-mock")
);

// Reanimated mock
jest.mock("react-native-reanimated", () =>
  require("react-native-reanimated/mock")
);

// En RN 0.81+ este path puede no existir: lo dejamos safe
try {
  jest.mock("react-native/Libraries/Animated/NativeAnimatedHelper");
} catch {}

// ✅ Vector Icons mock (evita Font.loadAsync + setState => warnings act)
jest.mock("@expo/vector-icons", () => {
  const React = require("react");
  const { Text } = require("react-native");
  const Icon = ({ name, ...props }: any) =>
    React.createElement(Text, props, name ? `icon:${name}` : "icon");

  return {
    Ionicons: Icon,
    FontAwesome: Icon,
    MaterialIcons: Icon,
    default: { Ionicons: Icon, FontAwesome: Icon, MaterialIcons: Icon },
  };
});

// NetInfo mock
jest.mock("@react-native-community/netinfo", () => ({
  fetch: jest.fn(async () => ({
    isConnected: true,
    isInternetReachable: true,
  })),
  addEventListener: jest.fn(() => () => {}),
}));

// FlashList -> FlatList
jest.mock("@shopify/flash-list", () => {
  const { FlatList } = require("react-native");
  return { FlashList: FlatList };
});

// expo-image -> Image RN
jest.mock("expo-image", () => {
  const { Image } = require("react-native");
  return { Image, default: Image };
});

// expo-router — mock mínimo
jest.mock("expo-router", () => ({
  Link: ({ children }: any) => children,
  useRouter: () => ({ push: jest.fn(), back: jest.fn(), replace: jest.fn() }),
  useLocalSearchParams: () => ({}),
  Stack: { Screen: () => null },
}));

// Safe Area mock (evita: "No safe area value available...")
jest.mock("react-native-safe-area-context", () => {
  const actual = jest.requireActual("react-native-safe-area-context");
  return {
    ...actual,
    useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
    SafeAreaProvider: ({ children }: any) => children,
    SafeAreaView: ({ children }: any) => children,
  };
});
