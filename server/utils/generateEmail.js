/**
 * Generate a polished HTML email body from paper results
 * @param {string} keyword - The search keyword used
 * @param {Array} papers - Array of paper objects
 * @returns {string} HTML string for email body
 */
function generateEmailHtml(keyword, papers) {
  const papersWithPdf = papers.filter((p) => p.pdfLink);
  const papersWithoutPdf = papers.filter((p) => !p.pdfLink);

  const paperCard = (paper, index) => `
    <tr>
      <td style="padding: 24px 0; border-bottom: 1px solid #e8e8e8;">
        <table width="100%" cellpadding="0" cellspacing="0">
          <tr>
            <td>
              <span style="
                display: inline-block;
                background: #f0f4ff;
                color: #4361ee;
                font-size: 11px;
                font-weight: 700;
                letter-spacing: 0.08em;
                text-transform: uppercase;
                padding: 3px 10px;
                border-radius: 20px;
                margin-bottom: 10px;
              ">${paper.source}</span>
              <h3 style="
                margin: 0 0 8px 0;
                font-size: 17px;
                font-weight: 700;
                color: #1a1a2e;
                line-height: 1.4;
              ">${index + 1}. ${escapeHtml(paper.title)}</h3>
              <p style="margin: 0 0 6px 0; font-size: 13px; color: #666;">
                <strong>Authors:</strong> ${escapeHtml(paper.authors)}
              </p>
              <p style="margin: 0 0 6px 0; font-size: 13px; color: #666;">
                <strong>Published:</strong> ${escapeHtml(paper.published)}
              </p>
              <p style="
                margin: 10px 0 16px 0;
                font-size: 14px;
                color: #444;
                line-height: 1.6;
              ">${escapeHtml(truncate(paper.summary, 280))}</p>
              ${
                paper.pdfLink
                  ? `<a href="${paper.pdfLink}" style="
                      display: inline-block;
                      background: #4361ee;
                      color: #ffffff;
                      text-decoration: none;
                      padding: 10px 22px;
                      border-radius: 6px;
                      font-size: 13px;
                      font-weight: 600;
                      letter-spacing: 0.02em;
                    ">📄 Download PDF</a>`
                  : `<span style="font-size: 13px; color: #999; font-style: italic;">No PDF available</span>`
              }
            </td>
          </tr>
        </table>
      </td>
    </tr>
  `;

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ScholarFetch Results: ${escapeHtml(keyword)}</title>
</head>
<body style="margin: 0; padding: 0; background: #f5f7fb; font-family: 'Segoe UI', Helvetica, Arial, sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background: #f5f7fb; padding: 40px 20px;">
    <tr>
      <td align="center">
        <table width="620" cellpadding="0" cellspacing="0" style="max-width: 620px; width: 100%;">

          <!-- Header -->
          <tr>
            <td style="
              background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
              padding: 40px 40px 32px 40px;
              border-radius: 12px 12px 0 0;
              text-align: center;
            ">
              <div style="font-size: 28px; margin-bottom: 8px;">🎓</div>
              <h1 style="
                margin: 0 0 8px 0;
                font-size: 26px;
                font-weight: 800;
                color: #ffffff;
                letter-spacing: -0.5px;
              ">ScholarFetch AI</h1>
              <p style="margin: 0; font-size: 14px; color: #a0b0d0;">
                Your academic research digest is ready
              </p>
            </td>
          </tr>

          <!-- Search Info -->
          <tr>
            <td style="
              background: #4361ee;
              padding: 16px 40px;
              text-align: center;
            ">
              <p style="margin: 0; font-size: 15px; color: #ffffff;">
                Showing <strong>${papers.length}</strong> results for 
                <strong style="
                  background: rgba(255,255,255,0.2);
                  padding: 2px 10px;
                  border-radius: 4px;
                ">"${escapeHtml(keyword)}"</strong>
                &nbsp;·&nbsp; ${papersWithPdf.length} with PDF
              </p>
            </td>
          </tr>

          <!-- Papers -->
          <tr>
            <td style="
              background: #ffffff;
              padding: 8px 40px 32px 40px;
              border-radius: 0 0 12px 12px;
              box-shadow: 0 4px 24px rgba(0,0,0,0.08);
            ">
              <table width="100%" cellpadding="0" cellspacing="0">
                ${papers.map((p, i) => paperCard(p, i)).join('')}
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding: 24px 0; text-align: center;">
              <p style="margin: 0; font-size: 12px; color: #999;">
                Fetched from arXiv · Semantic Scholar · CORE &nbsp;|&nbsp;
                ScholarFetch AI &copy; ${new Date().getFullYear()}
              </p>
              <p style="margin: 8px 0 0 0; font-size: 11px; color: #bbb;">
                You received this because you submitted a search request.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();

  return html;
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function truncate(str, maxLen) {
  if (!str) return '';
  return str.length > maxLen ? str.slice(0, maxLen) + '…' : str;
}

module.exports = { generateEmailHtml };
