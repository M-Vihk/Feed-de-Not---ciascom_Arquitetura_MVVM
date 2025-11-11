// src/models/News.js
export default class News {
  constructor({ title, description, urlToImage, source, content, url }) {
    this.title = title;
    this.description = description;
    this.urlToImage = urlToImage;
    this.source = source?.name || 'Fonte desconhecida';
    this.content = content;
    this.url = url;
  }
}
