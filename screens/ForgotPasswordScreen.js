import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function ForgotPasswordScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const handleReset = async () => {
    let students = await AsyncStorage.getItem("students");
    students = students ? JSON.parse(students) : {};

    if (!students[email]) {
      alert("User not found ❌");
      return;
    }

    students[email].password = newPassword;

    await AsyncStorage.setItem("students", JSON.stringify(students));

    alert("Password Updated ✅");
    navigation.goBack();
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      <Text style={{ fontSize: 22, marginBottom: 20 }}>Reset Password</Text>

      <TextInput
        placeholder="Enter Email"
        value={email}
        onChangeText={setEmail}
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />

      <TextInput
        placeholder="New Password"
        value={newPassword}
        onChangeText={setNewPassword}
        style={{ borderWidth: 1, padding: 10 }}
      />

      <TouchableOpacity
        style={{
          backgroundColor: "#4F46E5",
          padding: 15,
          marginTop: 15,
        }}
        onPress={handleReset}
      >
        <Text style={{ color: "#fff", textAlign: "center" }}>
          Update Password
        </Text>
      </TouchableOpacity>
    </View>
  );
}
