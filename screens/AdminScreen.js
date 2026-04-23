import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function AdminScreen({ navigation }) {
  const [students, setStudents] = useState({});

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    let data = await AsyncStorage.getItem("students");
    data = data ? JSON.parse(data) : {};
    setStudents(data);
  };

  // Delete Student
  const deleteStudent = async (email) => {
    try {
      let data = await AsyncStorage.getItem("students");
      data = data ? JSON.parse(data) : {};

      if (!data[email]) {
        alert("Student not found ❌");
        return;
      }

      delete data[email];

      await AsyncStorage.setItem("students", JSON.stringify(data));

      setStudents(data);

      alert("Student deleted ✅");
    } catch (error) {
      console.log(error);
    }
  };

  // Logout
  const handleLogout = async () => {
    await AsyncStorage.removeItem("currentUser");
    navigation.replace("Login");
  };

  return (
    <ScrollView style={{ padding: 20, backgroundColor: "#F3F4F6" }}>
      <Text
        style={{
          fontSize: 24,
          fontWeight: "bold",
          marginBottom: 10,
        }}
      >
        Admin Dashboard
      </Text>

      <Text style={{ color: "#6B7280", marginBottom: 20 }}>
        Total Students: {Object.keys(students).length}
      </Text>

      {/* Student List */}
      {Object.keys(students).length === 0 ? (
        <Text>No Students Found</Text>
      ) : (
        Object.keys(students).map((email, index) => (
          <View
            key={index}
            style={{
              backgroundColor: "#fff",
              padding: 15,
              borderRadius: 15,
              marginBottom: 15,
              elevation: 3,
            }}
          >
            <Text
              style={{
                fontWeight: "bold",
                fontSize: 16,
              }}
            >
              {email}
            </Text>

            {/* Results */}
            {students[email].results &&
            Object.keys(students[email].results).length > 0 ? (
              Object.keys(students[email].results).map((course, i) => (
                <Text key={i}>
                  {course}: {students[email].results[course].score}/
                  {students[email].results[course].total}
                </Text>
              ))
            ) : (
              <Text style={{ color: "#6B7280" }}>No Results</Text>
            )}

            {/* Delete Button */}
            <TouchableOpacity
              style={{
                backgroundColor: "#EF4444",
                padding: 10,
                borderRadius: 10,
                marginTop: 10,
              }}
              onPress={() => deleteStudent(email)}
            >
              <Text
                style={{
                  color: "#fff",
                  textAlign: "center",
                  fontWeight: "bold",
                }}
              >
                Delete Student
              </Text>
            </TouchableOpacity>
          </View>
        ))
      )}

      {/* Logout Button */}
      <TouchableOpacity
        style={{
          backgroundColor: "#4F46E5",
          padding: 15,
          borderRadius: 12,
          marginTop: 10,
        }}
        onPress={handleLogout}
      >
        <Text
          style={{
            color: "#fff",
            textAlign: "center",
            fontWeight: "bold",
          }}
        >
          Logout
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
