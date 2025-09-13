import { useState } from "react";
import {
  Button,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function App() {
  const [ingredient, setIngredient] = useState("");
  const [repositories, setRepositories] = useState([]);

  const findRecipies = () => {
    fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error(
            "Something went wrong in fetch " + response.statusText
          );
        }
        return response.json();
      })
      .then((data) => {
        setRepositories(data.meals || []);
      })
      .catch((err) => console.error(err));
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        onChangeText={(text) => setIngredient(text)}
        value={ingredient}
        placeholder="Please fill the ingredient..."
      />
      <Button onPress={findRecipies} title="Search" />

      <FlatList
        data={repositories}
        keyExtractor={(item) => item.idMeal}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.strMealThumb }} style={styles.image} />
            <Text style={styles.title}>{item.strMeal}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 50,
    backgroundColor: "#fff",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    padding: 10,
    backgroundColor: "#f9f9f9",
    borderRadius: 8,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 6,
    marginRight: 10,
  },
  title: {
    fontSize: 16,
    flexShrink: 1,
  },
});
