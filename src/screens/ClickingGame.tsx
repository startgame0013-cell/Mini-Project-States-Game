import { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";

export default function ClickingGame() {
  const [planets, setPlanets] = useState(0);
  const [currency, setCurrency] = useState(0);
  const [clickPower, setClickPower] = useState(1);
  const [autoDestroy, setAutoDestroy] = useState(0);

  const destroyPlanet = () => {
    setPlanets(planets + clickPower);
    setCurrency(currency + clickPower);
  };

  const buyUpgrade = (cost: number, type: "power" | "auto") => {
    if (currency >= cost) {
      setCurrency(currency - cost);
      if (type === "power") {
        setClickPower(clickPower + 1);
      } else {
        setAutoDestroy(autoDestroy + 1);
      }
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>💥 THE DEATH STAR</Text>
        <Text style={styles.counter}>Planets Destroyed: {planets}</Text>
        <Text style={styles.currency}>💰 Currency: {currency}</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={destroyPlanet}>
        <Text style={{ color: "#fff", fontWeight: "bold", fontSize: 20 }}>
          🌍 Destroy Planet
        </Text>
        <Text
          style={{
            color: "#fff",
            fontSize: 14,
            textAlign: "center",
            marginTop: 5,
          }}
        >
          +{clickPower} per click
        </Text>
      </TouchableOpacity>

      <View style={{ paddingHorizontal: 20, marginTop: 10 }}>
        <Text
          style={{
            fontSize: 22,
            color: "#fff",
            fontWeight: "bold",
            marginBottom: 8,
          }}
        >
          🔧 Upgrades
        </Text>

        <TouchableOpacity
          style={[
            {
              backgroundColor: currency < 10 ? "#555" : "#43aa8b",
              padding: 15,
              borderRadius: 10,
              marginBottom: 10,
              opacity: currency < 10 ? 0.5 : 1,
            },
          ]}
          onPress={() => buyUpgrade(10, "power")}
          disabled={currency < 10}
        >
          <Text style={{ color: "#fff", fontWeight: "bold", fontSize: 16 }}>
            ⚡ Increase Power
          </Text>
          <Text style={{ color: "#ffd700", fontSize: 14 }}>Cost: 10 💰</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            {
              backgroundColor: currency < 50 ? "#555" : "#118ab2",
              padding: 15,
              borderRadius: 10,
              marginBottom: 10,
              opacity: currency < 50 ? 0.5 : 1,
            },
          ]}
          onPress={() => buyUpgrade(50, "auto")}
          disabled={currency < 50}
        >
          <Text style={{ color: "#fff", fontWeight: "bold", fontSize: 16 }}>
            🤖 Auto Destroyer
          </Text>
          <Text style={{ color: "#ffd700", fontSize: 14 }}>Cost: 50 💰</Text>
        </TouchableOpacity>
      </View>

      <View style={{ marginTop: 20, alignItems: "center" }}>
        <Text style={{ fontSize: 18, color: "#fff", marginBottom: 5 }}>
          Current Power: {clickPower}
        </Text>
        <Text style={{ fontSize: 18, color: "#fff" }}>
          Auto Destroyers: {autoDestroy}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f0e17" },
  header: { alignItems: "center", paddingVertical: 30 },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#ff6b6b",
    marginBottom: 20,
  },
  counter: { fontSize: 24, color: "#fff", marginBottom: 10 },
  currency: { fontSize: 20, color: "#ffd700" },
  button: {
    backgroundColor: "#e63946",
    paddingVertical: 30,
    paddingHorizontal: 40,
    marginVertical: 20,
    marginHorizontal: 40,
    borderRadius: 15,
  },
});
