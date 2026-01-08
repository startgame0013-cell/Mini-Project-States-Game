import { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";

export default function GuacAMole() {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [activeHoles, setActiveHoles] = useState<boolean[]>(
    Array(9).fill(false)
  );
  const [gameActive, setGameActive] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setGameActive(true);
    setActiveHoles(Array(9).fill(false));

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          endGame();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    intervalRef.current = setInterval(() => {
      const newHoles = Array(9).fill(false);
      const randomHoles = Math.floor(Math.random() * 3) + 1;
      for (let i = 0; i < randomHoles; i++) {
        const randomIndex = Math.floor(Math.random() * 9);
        newHoles[randomIndex] = true;
      }
      setActiveHoles(newHoles);
    }, 800);
  };

  const endGame = () => {
    setGameActive(false);
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (timerRef.current) clearInterval(timerRef.current);
    setActiveHoles(Array(9).fill(false));
  };

  const whackMole = (index: number) => {
    if (activeHoles[index] && gameActive) {
      setScore(score + 10);
      const newHoles = [...activeHoles];
      newHoles[index] = false;
      setActiveHoles(newHoles);
    }
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🥑 Guac-A-Mole</Text>
        <View style={styles.stats}>
          <Text style={styles.stat}>⏱️ Time: {timeLeft}s</Text>
          <Text style={styles.stat}>🎯 Score: {score}</Text>
        </View>
      </View>

      <View style={styles.grid}>
        {activeHoles.map((active, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.hole, active && styles.activeHole]}
            onPress={() => whackMole(index)}
            disabled={!gameActive}
          >
            <Text style={styles.emoji}>{active ? "🥑" : "🕳️"}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {!gameActive && (
        <TouchableOpacity style={styles.startButton} onPress={startGame}>
          <Text style={styles.startText}>
            {timeLeft === 0 ? "🎮 Play Again" : "🎮 Start Game"}
          </Text>
        </TouchableOpacity>
      )}

      {timeLeft === 0 && (
        <View style={styles.gameOver}>
          <Text style={styles.gameOverText}>Game Over!</Text>
          <Text style={styles.finalScore}>Final Score: {score}</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#2f4f2f" },
  header: { alignItems: "center", paddingVertical: 30 },
  title: { fontSize: 32, fontWeight: "bold", color: "#fff", marginBottom: 20 },
  stats: { flexDirection: "row", gap: 30 },
  stat: { fontSize: 18, color: "#90ee90", fontWeight: "600" },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    padding: 20,
  },
  hole: {
    width: 100,
    height: 100,
    margin: 8,
    backgroundColor: "#8b4513",
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#654321",
  },
  activeHole: {
    backgroundColor: "#a0522d",
    transform: [{ scale: 1.1 }],
  },
  emoji: { fontSize: 48 },
  startButton: {
    backgroundColor: "#32cd32",
    padding: 20,
    margin: 30,
    borderRadius: 15,
    alignItems: "center",
  },
  startText: { fontSize: 24, fontWeight: "bold", color: "#fff" },
  gameOver: { alignItems: "center", marginTop: 20 },
  gameOverText: { fontSize: 36, fontWeight: "bold", color: "#ff6347" },
  finalScore: { fontSize: 24, color: "#ffd700", marginTop: 10 },
});
