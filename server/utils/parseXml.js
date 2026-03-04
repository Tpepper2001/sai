const xml2js = require('xml2js');

/**
 * Parse arXiv Atom XML response into structured paper objects
 * @param {string} xmlData - Raw XML string from arXiv API
 * @returns {Promise<Array>} Array of paper objects
 */
async function parseXmlPapers(xmlData) {
  try {
    const parser = new xml2js.Parser({ explicitArray: false });
    const result = await parser.parseStringPromise(xmlData);

    const feed = result?.feed;
    if (!feed) return [];

    // Normalize to array (xml2js collapses single items)
    let entries = feed.entry || [];
    if (!Array.isArray(entries)) entries = [entries];

    return entries.map((entry) => {
      // Extract PDF link from <link> array
      let pdfLink = null;
      const links = Array.isArray(entry.link) ? entry.link : [entry.link];
      const pdfLinkObj = links.find(
        (l) => l?.$?.title === 'pdf' || l?.$?.type === 'application/pdf'
      );
      if (pdfLinkObj) {
        pdfLink = pdfLinkObj.$.href.replace('http://', 'https://');
        if (!pdfLink.endsWith('.pdf')) pdfLink += '.pdf';
      }

      // Extract authors
      let authors = 'Unknown';
      if (entry.author) {
        const authorList = Array.isArray(entry.author)
          ? entry.author
          : [entry.author];
        authors = authorList.map((a) => a.name).join(', ');
      }

      return {
        title: entry.title?.trim() || 'Untitled',
        authors,
        summary: entry.summary?.trim() || 'No abstract available.',
        pdfLink,
        published: entry.published?.slice(0, 10) || 'Unknown',
      };
    });
  } catch (err) {
    console.error('[parseXml] Error parsing XML:', err.message);
    return [];
  }
}

module.exports = { parseXmlPapers };
