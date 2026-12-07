import { Button, StyleSheet, Text, View } from "react-native";

export default function ContactRow({ user, onPress }) {
  return (
    <View style={styles.row}>
      <View style={styles.info}>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.email}>{user.email}</Text>
      </View>
      <Button title="Open" onPress={onPress} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#dddddd",
  },
  info: { flex: 1, marginRight: 12 },
  name: { fontSize: 18, fontWeight: "600" },
  email: { marginTop: 4, fontSize: 14 },
});
