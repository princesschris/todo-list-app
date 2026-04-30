import React, { useState } from "react";
import {
  View, Text, StyleSheet, FlatList,
  TouchableOpacity, ScrollView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Calendar } from "react-native-calendars";

const TASKS = [
  { id: "1", title: "Meeting Team", time: "9:00am", color: "#fde8ec", iconBg: "#e05a7a" },
  { id: "2", title: "Landing Page – Project 1", time: "10:00am – 12:30pm", color: "#e8f0fe", iconBg: "#405480" },
  { id: "3", title: "Lunch with Emma", time: "13:30pm", color: "#e8fdf4", iconBg: "#1da06a" },
  { id: "4", title: "Prepare Presentation", time: "15:00pm – 16:00pm", color: "#fff3e8", iconBg: "#e07a20" },
];

export default function HomeScreen({ navigation }) {
  const [selectedDate, setSelectedDate] = useState("");

  return (
    <LinearGradient
      colors={["#7fa4f352", "#79fbff63", "#9fff795e"]}
      style={styles.container}
    >
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good morning</Text>
            <Text style={styles.monthTitle}>April 2025</Text>
          </View>
        </View>

        <Calendar
          onDayPress={(day) => setSelectedDate(day.dateString)}
          markedDates={{
            [selectedDate]: { selected: true, selectedColor: "#405480" },
          }}
          style={styles.calendar}
          theme={{
            backgroundColor: "transparent",
            calendarBackground: "rgba(255,255,255,0.75)",
            todayTextColor: "#405480",
            selectedDayBackgroundColor: "#405480",
            selectedDayTextColor: "#fff",
            dayTextColor: "#1a1a2e",
            textDisabledColor: "#ccc",
            monthTextColor: "#1a1a2e",
            arrowColor: "#405480",
            textDayFontWeight: "500",
            textMonthFontWeight: "700",
            textDayHeaderFontSize: 12,
            textDayFontSize: 13,
          }}
        />

        <View style={styles.scheduleCard}>
          <Text style={styles.scheduleTitle}>Schedule</Text>

          <FlatList
            data={TASKS}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            renderItem={({ item }) => (
              <View style={styles.taskRow}>
                <View style={[styles.iconBox, { backgroundColor: item.color }]}>
                  <View style={[styles.iconDot, { backgroundColor: item.iconBg }]} />
                </View>
                <View style={styles.taskInfo}>
                  <Text style={styles.taskTitle}>{item.title}</Text>
                  <Text style={styles.taskTime}>{item.time}</Text>
                </View>
              </View>
            )}
          />
        </View>

      </ScrollView>

    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: 20, paddingTop: 60, paddingBottom: 100 },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  greeting: { fontSize: 12, color: "#666", marginBottom: 2 },
  monthTitle: { fontSize: 22, fontWeight: "700", color: "#1a1a2e" },
  searchBtn: {
    width: 38, height: 38, borderRadius: 19,
    backgroundColor: "rgba(255,255,255,0.7)",
    alignItems: "center", justifyContent: "center",
  },
  searchIcon: { fontSize: 16 },

  calendar: {
    borderRadius: 20,
    overflow: "hidden",
    marginBottom: 20,
  },

  scheduleCard: {
    backgroundColor: "rgba(255,255,255,0.6)",
    borderRadius: 20,
    padding: 16,
  },
  scheduleTitle: {
    fontSize: 16, fontWeight: "700", color: "#1a1a2e", marginBottom: 14,
  },

  taskRow: {
    flexDirection: "row", alignItems: "center", gap: 12,
    paddingVertical: 10,
  },
  iconBox: {
    width: 40, height: 40, borderRadius: 12,
    alignItems: "center", justifyContent: "center",
  },
  iconDot: { width: 14, height: 14, borderRadius: 7 },
  taskInfo: { flex: 1 },
  taskTitle: { fontSize: 14, fontWeight: "600", color: "#1a1a2e" },
  taskTime: { fontSize: 12, color: "#999", marginTop: 2 },

  separator: {
    height: 1,
    backgroundColor: "rgba(0,0,0,0.06)",
    marginLeft: 52,
  },
});