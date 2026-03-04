const express = require('express');
const nodemailer = require('nodemailer');
const { fetchArxiv } = require('../fetchers/arxivFetcher');
const { fetchCore } = require('../fetchers/coreFetcher');
const { fetchSemanticScholar } = require('../fetchers/semanticScholar');
const { generateEmailHtml } = require('../utils/generateEmail');
const { email: emailConfig } = require('../config');

const router = express.Router();

// POST /search
router.post('/', async (req, res) => {
  const { keyword, email, sources = ['arxiv', 'semantic', 'core'], maxResults = 5 } = req.body;

  // --- Validation ---
  if (!keyword || typeof keyword !== 'string' || keyword.trim().length < 2) {
    return res.status(400).json({ error: 'Please provide a valid search keyword.' });
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }

  const cleanKeyword = keyword.trim();
  const limit = Math.min(Math.max(Number(maxResults) || 5, 1), 10);

  console.log(`[/search] keyword="${cleanKeyword}" email="${email}" sources=${sources}`);

  try {
    // --- Parallel fetch from all selected sources ---
    const fetchPromises = [];
    if (sources.includes('arxiv'))    fetchPromises.push(fetchArxiv(cleanKeyword, limit));
    if (sources.includes('semantic')) fetchPromises.push(fetchSemanticScholar(cleanKeyword, limit));
    if (sources.includes('core'))     fetchPromises.push(fetchCore(cleanKeyword, limit));

    const results = await Promise.allSettled(fetchPromises);
    const papers = results
      .filter((r) => r.status === 'fulfilled')
      .flatMap((r) => r.value);

    if (papers.length === 0) {
      return res.status(404).json({ error: 'No papers found for this keyword. Try a broader search.' });
    }

    // --- Build email ---
    const htmlBody = generateEmailHtml(cleanKeyword, papers);

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: emailConfig.user,
        pass: emailConfig.pass,
      },
    });

    await transporter.sendMail({
      from: `"ScholarFetch AI" <${emailConfig.user}>`,
      to: email,
      subject: `📚 Your ScholarFetch results: "${cleanKeyword}"`,
      html: htmlBody,
    });

    console.log(`[/search] Email sent to ${email} with ${papers.length} papers.`);

    return res.json({
      success: true,
      message: `Found ${papers.length} papers. Email sent to ${email}!`,
      count: papers.length,
    });
  } catch (err) {
    console.error('[/search] Error:', err.message);
    return res.status(500).json({ error: 'Something went wrong. Please try again.' });
  }
});

module.exports = router;
