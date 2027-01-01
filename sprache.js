// Sprache der Website: Auf den deutschen Seiten geht es nach /en/, wenn der Browser kein Deutsch
// bevorzugt. Die Wahl über den Umschalter gilt vor der Einstellung des Browsers.
(() => {
  const KEY = "nuvo-language";
  let chosen;
  try {
    chosen = localStorage.getItem(KEY);
  } catch {
    // Ohne Speicher ließe sich die Wahl nicht merken. Dann entscheidet nur der Umschalter.
    return;
  }

  const preferred = () => {
    const languages = navigator.languages?.length ? navigator.languages : [navigator.language || "en"];
    return languages.map((l) => l.slice(0, 2).toLowerCase()).find((l) => l === "de" || l === "en") || "en";
  };
  // Suchmaschinen sollen beide Fassungen unter ihrer eigenen Adresse lesen.
  const crawler = /bot|crawl|spider|slurp/i.test(navigator.userAgent);
  if (document.documentElement.lang === "de" && !crawler && (chosen || preferred()) === "en") {
    const file = location.pathname.split("/").pop() || "index.html";
    location.replace(`en/${file}${location.search}${location.hash}`);
    return;
  }

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a.language");
    if (!link) return;
    try {
      localStorage.setItem(KEY, link.hreflang);
    } catch {
      // Der Link funktioniert auch ohne gespeicherte Wahl.
    }
    link.hash = location.hash;
  });
})();
