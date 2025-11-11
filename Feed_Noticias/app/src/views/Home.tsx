// src/views/Home.js
import React from "react";
import { View, Text, TextInput, FlatList, Image, TouchableOpacity, ActivityIndicator } from "react-native";
import { useNewsViewModel } from "../viewmodels/NewsViewModel";

export default function Home({ navigation }) {
  const { news, query, setQuery, loadNews, loading, error } = useNewsViewModel();

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <TextInput
        style={{
          borderWidth: 1,
          borderRadius: 8,
          padding: 8,
          marginBottom: 10,
        }}
        placeholder="Buscar notícias..."
        value={query}
        onChangeText={setQuery}
        onSubmitEditing={() => loadNews(query)}
      />

      {loading && <ActivityIndicator size="large" color="#000" />}

      {error ? (
        <Text style={{ color: "red", textAlign: "center" }}>{error}</Text>
      ) : (
        <FlatList
          data={news}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={{ marginBottom: 16 }}
              onPress={() => navigation.navigate("NewsDetail", { news: item })}
            >
              {item.urlToImage && (
                <Image
                  source={{ uri: item.urlToImage }}
                  style={{ width: "100%", height: 180, borderRadius: 8 }}
                />
              )}
              <Text style={{ fontWeight: "bold", fontSize: 16, marginTop: 8 }}>
                {item.title}
              </Text>
              <Text numberOfLines={2}>{item.description}</Text>
              <Text style={{ color: "gray", marginTop: 4 }}>Fonte: {item.source}</Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}
