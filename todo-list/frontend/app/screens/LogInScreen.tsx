import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Label from "../components/Label";
import {router} from "expo-router"

export default function LoginScreen({ navigation }: any) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <LinearGradient
      colors={["#7fa4f352", "#79fbff63", "#9fff795e"]}
      style={styles.container}
    >
      <View style={styles.brandArea}>
        <Text style={styles.appName}>TaskFlow</Text>
        <Text style={styles.tagline}>Stay on top of your day</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.header}>Welcome back</Text>
        <Text style={styles.subHeader}>Sign in to your account</Text>

        <Label label="Email address" placeholder="you@email.com" value="" onChange={() => {}} keyboardType="email-address" autoCapitalize="none"
        />

        <Label label="Password" placeholder="Password" value="" onChange={() => {}} secureTextEntry={!showPassword}
          rightElement={
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Text style={styles.showText}>
                {showPassword ? "Hide" : "Show"}
              </Text>
            </TouchableOpacity>
          }
        />

        <TouchableOpacity style={styles.forgotWrapper}>
          <Text style={styles.forgotText}>Forgot password?</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Log In</Text>
        </TouchableOpacity>

        <View style={styles.signupRow}>
          <Text style={styles.signupText}>Don&apos;t have an account? </Text>
          <TouchableOpacity onPress={() => router.push("/screens/SignUpScreen")}>
            <Text style={styles.signupLink}>Sign up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  brandArea: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingBottom: 20,
  },
  logoBox: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: "#405480",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  logoIcon: { fontSize: 28 },
  appName: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1a1a2e",
    marginBottom: 4,
  },
  tagline: { fontSize: 13, color: "#888" },

  card: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    paddingHorizontal: 28,
    paddingTop: 36,
    paddingBottom: 48,
  },
  header: {
    fontSize: 26,
    fontWeight: "700",
    color: "#405480",
    textAlign: "center",
    marginBottom: 6,
  },
  subHeader: {
    fontSize: 14,
    color: "#aaa",
    textAlign: "center",
    marginBottom: 24,
  },

  showText: {
    color: "#405480",
    fontWeight: "600",
    fontSize: 13,
  },

  forgotWrapper: { alignItems: "flex-end", marginBottom: 22, marginTop: -8 },
  forgotText: { fontSize: 13, color: "#405480", fontWeight: "600" },

  button: {
    backgroundColor: "#405480",
    padding: 16,
    borderRadius: 20,
    alignItems: "center",
    marginBottom: 20,
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },

  signupRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  signupText: { fontSize: 14, color: "#aaa" },
  signupLink: { fontSize: 14, color: "#405480", fontWeight: "600" },
});