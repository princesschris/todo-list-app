import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Label from "../components/Label";
import {router} from 'expo-router';

export default function SignupScreen({ navigation }: any) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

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
        <Text style={styles.header}>Create account</Text>
        <Text style={styles.subHeader}>It&apos;s free. Get started today</Text>

        <Label label="Full name" value={name} placeholder="John Doe" onChange={setName}/>

        <Label label="Email address" value={email}placeholder="you@email.com"onChange={setEmail} keyboardType="email-address" autoCapitalize="none"/>

        <Label label="Password" value={password} placeholder="Password"onChange={setPassword} secureTextEntry={!showPassword} rightElement={
                      <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                        <Text style={styles.showText}>
                          {showPassword ? "Hide" : "Show"}
                        </Text>
                      </TouchableOpacity>
                    }
        />

        <Label label="Confirm password" value={confirmPassword} placeholder="Confirm password" onChange={setConfirmPassword} secureTextEntry={!showConfirm}
          rightElement={
            <TouchableOpacity onPress={() => setShowConfirm(!showConfirm)}>
              <Text style={styles.showText}>
                {showConfirm ? "Hide" : "Show"}
              </Text>
            </TouchableOpacity>
          }
        />

        <TouchableOpacity style={styles.button} onPress={() => router.push("/(tabs)/AddTask")}>
          <Text style={styles.buttonText}>Sign Up</Text>
        </TouchableOpacity>

        <View style={styles.loginRow}>
          <Text style={styles.loginText}>Already have an account? </Text>
          <TouchableOpacity
            onPress={() => router.push("/screens/LogInScreen")}
          >
            <Text style={styles.loginLink}>Log in</Text>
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
  appName: { fontSize: 22, fontWeight: "700", color: "#1a1a2e", marginBottom: 4 },
  tagline: { fontSize: 13, color: "#888" },

  card: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    paddingHorizontal: 28,
    paddingTop: 32,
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

  showText: { color: "#405480", fontWeight: "600", fontSize: 13 },

  button: {
    backgroundColor: "#405480",
    padding: 16,
    borderRadius: 20,
    alignItems: "center",
    marginTop: 4,
    marginBottom: 20,
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },

  loginRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  loginText: { fontSize: 14, color: "#aaa" },
  loginLink: { fontSize: 14, color: "#405480", fontWeight: "600" },
});