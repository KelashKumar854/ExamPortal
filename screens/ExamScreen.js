import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { styles } from "../styles";
import { questions } from "../data/data";

export default function ExamScreen({ route, navigation }) {
  const { course } = route.params;
  const quiz = questions[course?.trim()];

  if (!quiz) {
    return (
      <View style={styles.container}>
        <Text>No Questions Found for {course}</Text>
      </View>
    );
  }

  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);

  const current = quiz[index];

  const handleNext = () => {
    let newScore = score;

    if (selected === current.correctAnswer) {
      newScore = score + 1;
      setScore((prev) => prev + 1);
    }

    if (index + 1 < quiz.length) {
      setIndex(index + 1);
      setSelected(null);
    } else {
      navigation.navigate("Result", {
        score: newScore,
        total: quiz.length,
        course,
      });
    }
  };

  return (
    <View style={styles.container}>
      {/* Question Count */}
      <Text style={{ color: "#6B7280" }}>
        Question {index + 1} / {quiz.length}
      </Text>

      {/* Question */}
      <Text
        style={{
          fontSize: 20,
          fontWeight: "600",
          marginVertical: 20,
        }}
      >
        {current.question}
      </Text>

      {/* Options */}
      {current.options.map((opt, i) => {
        let bg = "#fff";

        if (selected) {
          if (opt === current.correctAnswer) bg = "#22C55E";
          else if (opt === selected) bg = "#EF4444";
        }

        return (
          <TouchableOpacity
            key={i}
            onPress={() => setSelected(opt)}
            style={{
              backgroundColor: bg,
              padding: 15,
              borderRadius: 12,
              marginVertical: 5,
              elevation: 3,
            }}
          >
            <Text>{opt}</Text>
          </TouchableOpacity>
        );
      })}

      {/* Next Button */}
      <TouchableOpacity
        style={[styles.button, { opacity: selected ? 1 : 0.5 }]}
        onPress={handleNext}
        disabled={!selected}
      >
        <Text style={styles.buttonText}>Next</Text>
      </TouchableOpacity>
    </View>
  );
}
