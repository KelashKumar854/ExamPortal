import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";
import defaultProfile from "../assets/profile.png";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ImagePicker from "expo-image-picker";
import { styles } from "../styles";

export default function ProfileScreen({ navigation }) {
  const [name, setName] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [email, setEmail] = useState("");
  const [image, setImage] = useState(null);
  const [password, setPassword] = useState("");
  const [results, setResults] = useState({});

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const currentUser = await AsyncStorage.getItem("currentUser");
    setEmail(currentUser);

    const storedName = await AsyncStorage.getItem(`${currentUser}_name`);
    const storedRoll = await AsyncStorage.getItem(`${currentUser}_rollNo`);
    const storedImage = await AsyncStorage.getItem(`${currentUser}_image`);

    if (storedName) setName(storedName);
    if (storedRoll) setRollNo(storedRoll);
    if (storedImage) setImage(storedImage);

    const storedStudents = await AsyncStorage.getItem("students");
    const students = storedStudents ? JSON.parse(storedStudents) : {};

    if (students[currentUser]?.results) {
      setResults(students[currentUser].results);
    }
    if (students[currentUser]?.password) {
      setPassword(students[currentUser].password);
    }
  };

  // Save Profile Data
  const saveData = async () => {
    await AsyncStorage.setItem(`${email}_name`, name);
    await AsyncStorage.setItem(`${email}_rollNo`, rollNo);

    if (image) {
      await AsyncStorage.setItem(`${email}_image`, image);
    }

    // Update Password
    let students = await AsyncStorage.getItem("students");
    students = students ? JSON.parse(students) : {};

    if (students[email]) {
      students[email].password = password;
      await AsyncStorage.setItem("students", JSON.stringify(students));
    }

    alert("Profile & Password Saved ✅");
  };

  // Pick Image
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  // Logout
  const handleLogout = async () => {
    await AsyncStorage.removeItem("currentUser");
    navigation.replace("Login");
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#F3F4F6" }}>
      <View
        style={{
          backgroundColor: "#4F46E5",
          height: 180,
          borderBottomLeftRadius: 30,
          borderBottomRightRadius: 30,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text
          style={{
            color: "#fff",
            fontSize: 22,
            fontWeight: "bold",
          }}
        >
          Student Profile
        </Text>
      </View>

      <View
        style={{
          alignItems: "center",
          marginTop: -50,
        }}
      >
        <TouchableOpacity onPress={pickImage}>
          <Image
            source={image ? { uri: image } : defaultProfile}
            style={{
              width: 110,
              height: 110,
              borderRadius: 55,
              borderWidth: 4,
              borderColor: "#fff",
            }}
          />
        </TouchableOpacity>

        <Text style={{ marginTop: 8, color: "#6B7280" }}>
          Tap to change photo
        </Text>
      </View>

      <View
        style={{
          backgroundColor: "#fff",
          margin: 20,
          borderRadius: 20,
          padding: 20,
          elevation: 5,
        }}
      >
        <Text style={{ color: "#6B7280" }}>Email</Text>
        <Text
          style={{
            fontSize: 16,
            fontWeight: "500",
            marginBottom: 15,
          }}
        >
          {email}
        </Text>

        <TextInput
          placeholder="Enter Name"
          value={name}
          onChangeText={setName}
          style={styles.input}
        />

        <TextInput
          placeholder="Enter Roll No"
          value={rollNo}
          onChangeText={setRollNo}
          style={styles.input}
        />

        <TextInput
          placeholder="Enter New Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={styles.input}
        />

        <TouchableOpacity
          style={{
            backgroundColor: "#4F46E5",
            padding: 15,
            borderRadius: 12,
            marginTop: 10,
          }}
          onPress={saveData}
        >
          <Text
            style={{
              color: "#fff",
              textAlign: "center",
              fontWeight: "bold",
            }}
          >
            Save Profile
          </Text>
        </TouchableOpacity>

        <Text
          style={{
            fontSize: 18,
            fontWeight: "bold",
            marginTop: 20,
          }}
        >
          My Results
        </Text>

        {Object.keys(results).length === 0 ? (
          <Text style={{ color: "#6B7280", marginTop: 5 }}>No results yet</Text>
        ) : (
          Object.keys(results).map((course, i) => (
            <View
              key={i}
              style={{
                backgroundColor: "#F3F4F6",
                padding: 10,
                borderRadius: 10,
                marginTop: 8,
              }}
            >
              <Text style={{ fontWeight: "500" }}>{course}</Text>
              <Text>
                Score: {results[course].score}/{results[course].total}
              </Text>
            </View>
          ))
        )}

        <TouchableOpacity
          style={{
            backgroundColor: "#EF4444",
            padding: 15,
            borderRadius: 12,
            marginTop: 20,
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
      </View>
    </ScrollView>
  );
}
