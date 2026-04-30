import { View, Text, TextInput, StyleSheet, KeyboardTypeOptions } from "react-native";

type Props = {
  label: string;
  value: string;
  placeholder: string;
  onChange: (text: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: KeyboardTypeOptions;
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
  rightElement?: React.ReactNode;
};

export default function Label({
  label,
  value,
  placeholder,
  onChange,
  secureTextEntry = false,
  keyboardType = "default",
  autoCapitalize = "sentences",
  rightElement,
}: Props) {
  return (
    <>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputWrapper}>
        <TextInput
          style={styles.input}
          value={value}
          placeholder={placeholder}
          onChangeText={onChange}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          placeholderTextColor="#c0bcd8"
        />
        {rightElement && <View style={styles.right}>{rightElement}</View>}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 7,
    color: "#405480",
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f6f6fb",
    borderWidth: 1,
    borderColor: "#ece8f8",
    borderRadius: 14,
    paddingHorizontal: 14,
    marginBottom: 16,
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 14,
    color: "#333",
  },
  right: {
    paddingLeft: 8,
  },
});