const axios = require('axios');

const SS_BASE = 'https://api.semanticscholar.org/graph/v1/paper/search';

/**
 * Fetch papers from Semantic Scholar API
 * @param {string} keyword - Search term
 * @param {number} limit - Max papers to return
 * @returns {Promise<Array>} Array of paper objects
 */
async function fetchSemanticScholar(keyword, limit = 5) {
  try {
    const response = await axios.get(SS_BASE, {
      params: {
        query: keyword,
        limit,
        fields: 'title,authors,abstract,year,openAccessPdf,externalIds',
      },
      timeout: 10000,
    });

    const data = response.data?.data || [];

    return data.map((item) => ({
      title: item.title || 'Untitled',
      authors: (item.authors || []).map((a) => a.name).join(', ') || 'Unknown',
      summary: item.abstract || 'No abstract available.',
      pdfLink: item.openAccessPdf?.url || null,
      published: item.year ? String(item.year) : 'Unknown',
      source: 'Semantic Scholar',
    }));
  } catch (err) {
    console.error('[SemanticScholar] Fetch error:', err.message);
    return [];
  }
}

module.exports = { fetchSemanticScholar };
