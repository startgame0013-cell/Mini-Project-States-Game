import { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";

type Card = {
  id: number;
  value: string;
  isFlipped: boolean;
  isMatched: boolean;
};

export default function MemoryGame() {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [score, setScore] = useState(0);

  useEffect(() => {
    initGame();
  }, []);

  const initGame = () => {
    const values = ["🍎", "🍌", "🍇", "🍊", "🍓", "🥑", "🍉", "🍒"];
    const gameCards = [...values, ...values]
      .sort(() => Math.random() - 0.5)
      .map((value, index) => ({
        id: index,
        value,
        isFlipped: false,
        isMatched: false,
      }));
    setCards(gameCards);
    setFlippedCards([]);
    setMoves(0);
    setScore(0);
  };

  const flipCard = (id: number) => {
    if (flippedCards.length === 2) return;
    if (cards[id].isFlipped || cards[id].isMatched) return;

    const newCards = [...cards];
    newCards[id].isFlipped = true;
    setCards(newCards);

    const newFlipped = [...flippedCards, id];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(moves + 1);
      checkMatch(newFlipped);
    }
  };

  const checkMatch = (flipped: number[]) => {
    const [first, second] = flipped;
    if (cards[first].value === cards[second].value) {
      setTimeout(() => {
        const newCards = [...cards];
        newCards[first].isMatched = true;
        newCards[second].isMatched = true;
        setCards(newCards);
        setScore(score + 10);
        setFlippedCards([]);
      }, 500);
    } else {
      setTimeout(() => {
        const newCards = [...cards];
        newCards[first].isFlipped = false;
        newCards[second].isFlipped = false;
        setCards(newCards);
        setFlippedCards([]);
      }, 1000);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🧠 Memory Game</Text>
        <View style={styles.stats}>
          <Text style={styles.stat}>Moves: {moves}</Text>
          <Text style={styles.stat}>Score: {score}</Text>
        </View>
      </View>

      <View style={styles.grid}>
        {cards.map((card) => (
          <TouchableOpacity
            key={card.id}
            style={[
              styles.card,
              card.isFlipped || card.isMatched
                ? styles.cardFlipped
                : styles.cardHidden,
            ]}
            onPress={() => flipCard(card.id)}
            disabled={card.isFlipped || card.isMatched}
          >
            <Text style={styles.cardText}>
              {card.isFlipped || card.isMatched ? card.value : "?"}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.resetButton} onPress={initGame}>
        <Text style={styles.resetText}>🔄 Restart Game</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#2d3561" },
  header: { alignItems: "center", paddingVertical: 30 },
  title: { fontSize: 32, fontWeight: "bold", color: "#fff", marginBottom: 20 },
  stats: { flexDirection: "row", gap: 30 },
  stat: { fontSize: 18, color: "#ffd700", fontWeight: "600" },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    padding: 10,
  },
  card: {
    width: 80,
    height: 80,
    margin: 5,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  cardHidden: { backgroundColor: "#4a5899" },
  cardFlipped: { backgroundColor: "#7b68ee" },
  cardText: { fontSize: 36 },
  resetButton: {
    backgroundColor: "#ff6b6b",
    padding: 15,
    margin: 20,
    borderRadius: 10,
    alignItems: "center",
  },
  resetText: { fontSize: 20, fontWeight: "bold", color: "#fff" },
});
