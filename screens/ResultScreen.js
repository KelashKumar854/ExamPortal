import { useEffect } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { styles } from "../styles";
import { LinearGradient } from "expo-linear-gradient";

export default function ResultScreen({ route, navigation }) {
  useEffect(() => {
    saveResult();
  }, []);

  const { score, total, course } = route.params;

  const percentage = (score / total) * 100;

  const saveResult = async () => {
    const currentUser = await AsyncStorage.getItem("currentUser");

    let students = await AsyncStorage.getItem("students");
    students = students ? JSON.parse(students) : {};

    if (!students[currentUser]) return;

    students[currentUser].results[course] = {
      score,
      total,
    };

    await AsyncStorage.setItem("students", JSON.stringify(students));
  };

  return (
    <LinearGradient colors={["#4F46E5", "#6366F1"]} style={{ flex: 1 }}>
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <View
          style={{
            backgroundColor: "#fff",
            padding: 30,
            borderRadius: 20,
            alignItems: "center",
            width: "85%",
          }}
        >
          <Text style={{ fontSize: 24, fontWeight: "bold" }}>Result</Text>

          <Text style={{ fontSize: 20, marginVertical: 10 }}>
            {score}/{total}
          </Text>

          <Text
            style={{
              fontSize: 18,
              color: percentage >= 50 ? "#22C55E" : "#EF4444",
            }}
          >
            {percentage >= 50 ? "Pass ✅" : "Fail ❌"}
          </Text>

          <TouchableOpacity
            style={[styles.button, { width: "100%" }]}
            onPress={() => navigation.navigate("HomeTabs")}
          >
            <Text style={styles.buttonText}>Back to Home</Text>
          </TouchableOpacity>
        </View>
      </View>
    </LinearGradient>
  );
}
