import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { programs } from "../data/data";
import { styles } from "../styles";

export default function ProgramScreen({ navigation }) {
  const [userName, setUserName] = useState("");
  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    const email = await AsyncStorage.getItem("currentUser");
    const name = await AsyncStorage.getItem(`${email}_name`);
    setUserName(name || email);
  };
  return (
    <View style={styles.container}>
      <Text style={{ fontSize: 18, marginBottom: 10 }}>
        Hello, {userName}
      </Text>
      <Text style={styles.title}>Select Program</Text>

      {programs.map((p) => (
        <TouchableOpacity
          key={p.id}
          style={styles.card}
          onPress={() => navigation.navigate("Course", { program: p.name })}
        >
          <Text style={{ fontSize: 18 }}>{p.name}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
