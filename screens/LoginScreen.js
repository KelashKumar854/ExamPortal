import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { styles } from "../styles";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";

export default function LoginScreen({ navigation }) {
  
  // Admin Credentials
  const ADMIN_EMAIL = "tejanikelashkumar@gmail.com";
  const ADMIN_PASSWORD = "admin123";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    const cleanEmail = email.trim();
    const cleanPassword = password.trim();

    if (!cleanEmail || !cleanPassword) {
      alert("Enter Email & Password");
      return;
    }

    // Admin Login
    if (cleanEmail === ADMIN_EMAIL && cleanPassword === ADMIN_PASSWORD) {
      navigation.replace("Admin");
      return;
    }

    let students = await AsyncStorage.getItem("students");
    students = students ? JSON.parse(students) : {};

    // If user not exists → create new
    if (!students[cleanEmail]) {
      students[cleanEmail] = {
        password: cleanPassword,
        results: {},
      };
    }

    // If exists → check password
    if (students[cleanEmail].password !== cleanPassword) {
      alert("Wrong Password ❌");
      return;
    }

    await AsyncStorage.setItem("students", JSON.stringify(students));
    await AsyncStorage.setItem("currentUser", cleanEmail);

    navigation.replace("HomeTabs");
  };

  return (
    <LinearGradient colors={["#4F46E5", "#6366F1"]} style={{ flex: 1 }}>
      <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
        <Text
          style={{
            fontSize: 32,
            color: "#fff",
            fontWeight: "bold",
            marginBottom: 20,
          }}
        >
          Student Portal
        </Text>

        <View
          style={{
            backgroundColor: "#fff",
            borderRadius: 20,
            padding: 20,
          }}
        >
          <TextInput
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            style={styles.input}
          />

          <TextInput
            placeholder="Password"
            secureTextEntry={true}
            value={password}
            onChangeText={setPassword}
            style={styles.input}
          />

          <TouchableOpacity
            style={styles.button}
            onPress={handleLogin}
          >
            <Text style={styles.buttonText}>Login</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate("ForgotPassword")}
          >
            <Text
              style={{
                textAlign: "center",
                marginTop: 10,
                color: "#4F46E5",
              }}
            >
              Forgot Password?
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </LinearGradient>
  );
}
