import { FlatList, StyleSheet, Text, View } from "react-native";

export default function ListScreen() {

  const students = [
    { name: "Tim" },
    { name: "Oliver" },
    { name: "Emilia" },
    { name: "Olivia" },
    { name: "Emma" },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Student List</Text>

      <FlatList
        data={students}
        renderItem={({ item }) => {
          return <Text>{item.name}</Text>;
        }}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 50,
  },
  title: {
    fontSize: 30,
    marginBottom: 20,
  },
});