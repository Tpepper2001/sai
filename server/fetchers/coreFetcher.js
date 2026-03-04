const axios = require('axios');
const { coreApiKey } = require('../config');

const CORE_BASE = 'https://api.core.ac.uk/v3/search/works';

/**
 * Fetch papers from CORE API
 * @param {string} keyword - Search term
 * @param {number} limit - Max papers to return
 * @returns {Promise<Array>} Array of paper objects
 */
async function fetchCore(keyword, limit = 5) {
  if (!coreApiKey) {
    console.warn('[CORE] No API key set — skipping CORE fetch.');
    return [];
  }

  try {
    const response = await axios.get(CORE_BASE, {
      params: { q: keyword, limit },
      headers: { Authorization: `Bearer ${coreApiKey}` },
      timeout: 10000,
    });

    const results = response.data?.results || [];

    return results.map((item) => ({
      title: item.title || 'Untitled',
      authors: (item.authors || []).map((a) => a.name).join(', ') || 'Unknown',
      summary: item.abstract || 'No abstract available.',
      pdfLink: item.downloadUrl || item.sourceFulltextUrls?.[0] || null,
      published: item.publishedDate || item.yearPublished || 'Unknown',
      source: 'CORE',
    }));
  } catch (err) {
    console.error('[CORE] Fetch error:', err.message);
    return [];
  }
}

module.exports = { fetchCore };
