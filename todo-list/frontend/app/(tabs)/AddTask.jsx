import React, { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ScrollView, Switch
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";

const CATEGORIES = ["Meeting", "Design", "Free time", "Travel"];

export default function AddTask() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Meeting");
  const [alertEnabled, setAlertEnabled] = useState(true);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  return (
    <LinearGradient
      colors={["#7fa4f352", "#79fbff63", "#9fff795e"]}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        <View style={styles.header}>
          <Text style={styles.backArrow}>‹</Text>
          <Text style={styles.dots}>⋮</Text>
        </View>

        <Text style={styles.pageTitle}>Create New Task</Text>

        <View style={styles.pillRow}>
          {CATEGORIES.map((category) => (
            <TouchableOpacity
              key={category}
              onPress={() => setSelectedCategory(category)}
              style={[
                styles.pill,
                selectedCategory === category && styles.pillActive,
              ]}
            >
              <Text
                style={[
                  styles.pillText,
                  selectedCategory === category && styles.pillTextActive,
                ]}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TextInput
          placeholder="Task Title"
          placeholderTextColor="#7d7a8bb5"
          value={title}
          onChangeText={setTitle}
          style={styles.input}
        />

        <TextInput
          placeholder="Add a description..."
          placeholderTextColor="#7d7a8bb5"
          value={description}
          onChangeText={setDescription}
          style={[styles.input, styles.textArea]}
          multiline
          numberOfLines={3}
        />


        <View style={styles.row}>
          <View style={styles.halfCol}>
            <Text style={styles.label}>Starts</Text>
            <TextInput
              placeholder="16 April, 10:00am"
              placeholderTextColor="#c0bcd8"
              value={startDate}
              onChangeText={setStartDate}
              style={styles.input}
            />
          </View>
          <View style={styles.halfCol}>
            <Text style={styles.label}>Ends</Text>
            <TextInput
              placeholder="16 April, 11:30am"
              placeholderTextColor="#c0bcd8"
              value={endDate}
              onChangeText={setEndDate}
              style={styles.input}
            />
          </View>
        </View>

        <Text style={styles.label}>Participants</Text>
        <View style={styles.avatarRow}>
          <TouchableOpacity style={styles.avatarAdd}>
            <Text style={styles.avatarAddText}>+</Text>
          </TouchableOpacity>
          {[
            { initials: "E", color: "#5b8df6" },
            { initials: "J", color: "#a78bfa" },
            { initials: "K", color: "#f97316" },
          ].map((p) => (
            <View key={p.initials} style={[styles.avatar, { backgroundColor: p.color }]}>
              <Text style={styles.avatarText}>{p.initials}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.label}>Location</Text>
        <TextInput
          placeholder="Select a location..."
          placeholderTextColor="#c0bcd8"
          style={styles.input}
        />

        <View style={styles.alertRow}>
          <Text style={styles.alertLabel}>Get alert for this task</Text>
          <Switch
            value={alertEnabled}
            onValueChange={setAlertEnabled}
            trackColor={{ false: "#e0e0e0", true: "#405480" }}
            thumbColor="#fff"
          />
        </View>

          <TouchableOpacity style={styles.buttonInner}>
            <Text style={styles.buttonText}>Create Task</Text>
          </TouchableOpacity>
        

      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: 24, paddingTop: 60, paddingBottom: 40 },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  backArrow: { fontSize: 28, color: "#555" },
  dots: { fontSize: 22, color: "#aaa" },

  pageTitle: {
    fontSize: 26,
    fontWeight: "700",
    color: "#1a1a2e",
    marginBottom: 20,
  },

  pillRow: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 20 },
  pill: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: "#f0f0f8",
  },
  pillActive: { backgroundColor: "#405480" },
  pillText: { fontSize: 13, color: "#888" },
  pillTextActive: { color: "#fff", fontWeight: "600" },

  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ece8f8",
    borderRadius: 14,
    padding: 14,
    fontSize: 14,
    color: "#333",
    marginBottom: 14,
  },
  textArea: { minHeight: 70, textAlignVertical: "top" },

  row: { flexDirection: "row", gap: 12, marginBottom: 16 },
  halfCol: { flex: 1 },
  label: { fontSize: 13, fontWeight: "600", color: "#555", marginBottom: 8 },
  dateBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderWidth: 1,
    borderColor: "#ece8f8",
    borderRadius: 12,
    padding: 10,
    backgroundColor: "#fff",
  },
  dateIcon: { fontSize: 13 },
  dateText: { fontSize: 11, color: "#888" },

  avatarRow: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 16 },
  avatarAdd: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderColor: "#ccc",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarAddText: { fontSize: 20, color: "#aaa", lineHeight: 22 },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { fontSize: 13, color: "#fff", fontWeight: "700" },

  alertRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  alertLabel: { fontSize: 14, color: "#555" },

  button: { borderRadius: 22, overflow: "hidden", marginTop: 4 },
  buttonInner: { 
    paddingVertical: 17,
    alignItems: "center",
    backgroundColor:"#405480",
    borderRadius:22

   },
  buttonText: { 
    color: "#fff", 
    fontSize: 16, 
    fontWeight: "700" },
});