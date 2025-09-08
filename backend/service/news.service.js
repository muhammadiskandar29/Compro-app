const db = require('../models');
const News = db.news; // Assuming you have a "news" model

const createNews = async (params) => {
  const { news, link } = params;

  const newsItem = {
    news,
    link,
  };

  const row = await News.create(newsItem);

  if (row) {
    return row;
  }
  return null;
};

const updateNewsById = async (newsId, updateBody) => {
  const { news, link } = updateBody;

  const newsItem = {
    news,
    link,
  };

  const row = await News.update(newsItem, {
    where: { id: newsId },
  });
  return row;
};

const getNewsById = async (id) => {
  return News.findOne({ where: { id } });
};

const deleteNewsById = async (newsId) => {
  const news = await getNewsById(newsId);
  if (!news) return null;
  await news.destroy();
  return news;
};

module.exports = {
  createNews,
  getNewsById,
  updateNewsById,
  deleteNewsById,
};
