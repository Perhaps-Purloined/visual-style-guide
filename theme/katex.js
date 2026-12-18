(() => {
  "use strict";

  const version = "0.16.11";
  const baseUrl = `https://cdn.jsdelivr.net/npm/katex@${version}/dist`;
  const stylesheet = document.createElement("link");
  stylesheet.rel = "stylesheet";
  stylesheet.href = `${baseUrl}/katex.min.css`;
  stylesheet.crossOrigin = "anonymous";
  document.head.appendChild(stylesheet);

  const autoRender = document.createElement("script");
  autoRender.src =
    `${baseUrl}/contrib/auto-render.min.js`;
  autoRender.defer = true;
  autoRender.crossOrigin = "anonymous";
  autoRender.addEventListener("load", () => {
    window.renderMathInElement(document.body, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "$", right: "$", display: false },
      ],
      throwOnError: false,
    });
  });
  autoRender.addEventListener("error", () => {
    console.error("KaTeX auto-render failed to load.");
  });

  const katex = document.createElement("script");
  katex.src = `${baseUrl}/katex.min.js`;
  katex.defer = true;
  katex.crossOrigin = "anonymous";
  katex.addEventListener("load", () => {
    document.head.appendChild(autoRender);
  });
  katex.addEventListener("error", () => {
    console.error("KaTeX failed to load.");
  });
  document.head.appendChild(katex);
})();
