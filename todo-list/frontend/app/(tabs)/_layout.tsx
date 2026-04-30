import { Tabs } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";
import { LinearGradient } from "expo-linear-gradient";

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: "#405480" ,tabBarStyle:{
      borderTopLeftRadius:20, borderTopRightRadius:20 },
      tabBarBackground: () => (
        <LinearGradient
          colors={["#7fa4f3ed", "#79fbff63", "#9fff795e"]}
        />
      )}}>

      <Tabs.Screen
        name="Home"
        options={{
            title: "Home Page",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "home-sharp" : "home-outline"}
              color={color}
              size={24}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="AddTask"
        options={{
          title: "Add Task",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "add-circle-sharp" : "add-circle-outline"}
              color={color}
              size={24}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "person-sharp" : "person-outline"}
              color={color}
              size={24}
            />
          ),
        }}
      />

    </Tabs>
  );
}