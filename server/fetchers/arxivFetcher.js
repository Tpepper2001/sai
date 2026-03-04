const axios = require('axios');
const { parseXmlPapers } = require('../utils/parseXml');

const ARXIV_BASE = 'https://export.arxiv.org/api/query';

/**
 * Fetch papers from arXiv API
 * @param {string} keyword - Search term
 * @param {number} maxResults - Max papers to return
 * @returns {Promise<Array>} Array of paper objects
 */
async function fetchArxiv(keyword, maxResults = 5) {
  try {
    const response = await axios.get(ARXIV_BASE, {
      params: {
        search_query: `all:${keyword}`,
        start: 0,
        max_results: maxResults,
        sortBy: 'relevance',
        sortOrder: 'descending',
      },
      timeout: 10000,
    });

    const papers = await parseXmlPapers(response.data);
    return papers.map((p) => ({ ...p, source: 'arXiv' }));
  } catch (err) {
    console.error('[arXiv] Fetch error:', err.message);
    return [];
  }
}

module.exports = { fetchArxiv };
