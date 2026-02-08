import React, { useEffect, useState } from "react";
import { FlatList, Text, View, StyleSheet } from "react-native";

const App = () => {
  // https://jsonplaceholder.typicode.com/users
  const [data, setData] = useState([]);
  console.log("Data===>", data);
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((result) => setData(result));
  }, []);

  const renderHeader = () => (
    <View style={[styles.row, styles.header]}>
      <Text style={styles.cell}>Is First</Text>
      <Text style={styles.cell}>Name</Text>
      <Text style={styles.cell}>Username</Text>
      <Text style={styles.cell}>Email</Text>
      <Text style={styles.cell}>City</Text>
    </View>
  );

  const renderItem = ({ item }) => (
    <View style={styles.row}>
      <Text style={styles.cell}>{String(item.id === 1)}</Text>
      <Text style={styles.cell}>{item.name}</Text>
      <Text style={styles.cell}>{item.username}</Text>
      <Text style={styles.cell}>{item.email}</Text>
      <Text style={styles.cell}>{item.address?.city}</Text>
    </View>
  );

  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      ListHeaderComponent={renderHeader}
      stickyHeaderIndices={[0]}
    />
  );
};
export default App;
const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
  row: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderColor: "#ccc",
  },
  header: {
    backgroundColor: "#e0e0e0",
    borderTopWidth: 1,
  },
  cell: {
    flex: 1,
    padding: 8,
    fontSize: 12,
    fontWeight: "500",
  },
});
