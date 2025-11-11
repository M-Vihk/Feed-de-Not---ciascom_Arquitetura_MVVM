// src/views/NewsDetail.js
import React from "react";
import { View, Text, Image, ScrollView, Linking, Button } from "react-native";

export default function NewsDetail({ route }) {
  const { news } = route.params;

  return (
    <ScrollView style={{ flex: 1, padding: 16 }}>
      {news.urlToImage && (
        <Image
          source={{ uri: news.urlToImage }}
          style={{ width: "100%", height: 200, borderRadius: 8 }}
        />
      )}
      <Text style={{ fontSize: 20, fontWeight: "bold", marginTop: 8 }}>{news.title}</Text>
      <Text style={{ color: "gray", marginVertical: 8 }}>Fonte: {news.source}</Text>
      <Text style={{ marginBottom: 16 }}>{news.content || news.description}</Text>
      <Button title="Ler notícia completa" onPress={() => Linking.openURL(news.url)} />
    </ScrollView>
  );
}
