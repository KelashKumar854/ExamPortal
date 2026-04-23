import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { courses } from "../data/data";

export default function CourseScreen({ route, navigation }) {
  const { program } = route.params;

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 22 }}>{program} Courses</Text>

      {courses[program].map((course, index) => (
        <TouchableOpacity
          key={index}
          onPress={() =>
            navigation.navigate("Exam", {
              course: course.trim(),
            })
          }
          style={{ backgroundColor: "#ccc", padding: 15, marginVertical: 10 }}
        >
          <Text>{course}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
