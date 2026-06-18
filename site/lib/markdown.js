const { marked } = require('marked');

function preprocessShortcodes(markdown) {
  let output = markdown;

  output = output.replace(
    /::alert\[(.*?)\]/gs,
    '<div class="alert-callout">$1</div>'
  );

  output = output.replace(
    /::::code\{showCopyAction=true\}\s*([\s\S]*?):::/g,
    (_, block) => {
      const trimmed = block.trim();
      return `<div class="code-block-wrap">${trimmed}</div>`;
    }
  );

  return output;
}

marked.setOptions({
  gfm: true,
  breaks: false,
});

const renderer = new marked.Renderer();

renderer.table = function (token) {
  const header = token.header
    .map((cell) => `<th>${cell.text}</th>`)
    .join('');
  const body = token.rows
    .map(
      (row) =>
        `<tr>${row.map((cell) => `<td>${cell.text}</td>`).join('')}</tr>`
    )
    .join('');

  return `<div class="table-wrap"><table><thead><tr>${header}</tr></thead><tbody>${body}</tbody></table></div>`;
};

renderer.code = function (token) {
  const lang = token.lang || '';
  const text = token.text;
  return `<pre class="code-block" data-lang="${lang}"><code>${escapeHtml(text)}</code></pre>`;
};

renderer.link = function (token) {
  const href = token.href;
  const text = token.text;
  const isExternal = /^https?:\/\//.test(href);
  const attrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
  return `<a href="${href}"${attrs}>${text}</a>`;
};

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderMarkdown(markdown) {
  const processed = preprocessShortcodes(markdown);
  return marked.parse(processed, { renderer });
}

module.exports = { renderMarkdown };
