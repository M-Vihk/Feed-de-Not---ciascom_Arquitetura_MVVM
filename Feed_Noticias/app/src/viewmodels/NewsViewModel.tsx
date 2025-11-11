// src/viewmodels/NewsViewModel.js
import { useState, useEffect } from "react";
import NewsService from "../services/NewsService";

export const useNewsViewModel = () => {
  const [news, setNews] = useState([]);
  const [query, setQuery] = useState("react native");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadNews = async (search = query) => {
    setLoading(true);
    setError("");
    try {
      const data = await NewsService.fetchNews(search);
      setNews(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNews();
  }, []);

  return { news, query, setQuery, loadNews, loading, error };
};
