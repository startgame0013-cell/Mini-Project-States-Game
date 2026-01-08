import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { StatusBar } from "expo-status-bar";
import ClickingGame from "./src/screens/ClickingGame";
import MemoryGame from "./src/screens/MemoryGame";
import GuacAMole from "./src/screens/GuacAMole";

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: "#ff6b6b",
          tabBarInactiveTintColor: "#888",
          headerStyle: { backgroundColor: "#1a1a2e" },
          headerTintColor: "#fff",
          tabBarStyle: { backgroundColor: "#16213e" },
        }}
      >
        <Tab.Screen
          name="Clicker"
          component={ClickingGame}
          options={{ title: "💥 Death Star" }}
        />
        <Tab.Screen
          name="Memory"
          component={MemoryGame}
          options={{ title: "🧠 Memory" }}
        />
        <Tab.Screen
          name="GuacAMole"
          component={GuacAMole}
          options={{ title: "🥑 Guac-A-Mole" }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
