// src/services/NewsService.js
import axios from "axios";
import News from "../models/News";

const API_KEY = "SUA_API_KEY"; // substitua pela sua
const BASE_URL = "https://newsapi.org/v2/everything";

export default class NewsService {
  static async fetchNews(query = "react native") {
    try {
      const response = await axios.get(BASE_URL, {
        params: {
          q: query,
          language: "pt",
          apiKey: API_KEY,
        },
      });
      return response.data.articles.map(article => new News(article));
    } catch (error) {
      throw new Error("Erro ao carregar notícias. Verifique sua conexão.");
    }
  }
}
