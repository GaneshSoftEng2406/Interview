import React, { useEffect, useState } from "react";
import { FlatList, Text, View } from "react-native";

const Api = () => {
  // https://jsonplaceholder.typicode.com/users
  const [data, setData] = useState([]);
  console.log("Data===>", data);
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((result) => setData(result));
  }, []);

  const renderItem = ({ item }) => {
    return (
      <View>
        <Text>{item.id}</Text>
        <Text>{String(item.id == 1)}</Text>
        <Text>{item.name}</Text>
        <Text>{item.usename}</Text>
        <Text>{item.email}</Text>
        <Text>{item.address.city}</Text>
      </View>
    );
  };

  return <FlatList data={data} renderItem={renderItem} />;
};
export default Api;
