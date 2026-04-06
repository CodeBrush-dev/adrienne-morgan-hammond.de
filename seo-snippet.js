// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.adrienne-morgan-hammond.de",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.adrienne-morgan-hammond.de/","title_tag":"Adrienne Morgan Hammond | Jazzsängerin & Live-Musik mit Piano","meta_description":"Jazz, Soul & Pop: Live-Musik für Hochzeiten, Firmenfeiern und private Anlässe. Duo mit Piano, Keyboards & Sax — Basis Wuppertal, buchbar in ganz Deutschland und international."},{"page_url":"https://www.adrienne-morgan-hammond.de/ueber-mich","title_tag":"Singer Songwriter & Soulsänger | Adrienne Morgan Hammond","meta_description":"Singer Songwriter und Soulsänger mit Wurzeln im Gospel: Smooth Soul, Jazz & Pop mit Tiefgang. Live-Musik für besondere Anlässe in Köln und NRW."},{"page_url":"https://www.adrienne-morgan-hammond.de/termine","title_tag":"Live-Musik für besonderen Anlässen | Konzerttermine AMH","meta_description":"Alle Termine für Konzerte, Workshops und Special Events mit Jazzsängerin Adrienne Morgan Hammond. Live-Musik mit Saxophon und Piano – jetzt entdecken."},{"page_url":"https://www.adrienne-morgan-hammond.de/portfolio","title_tag":"Live-Musik mit Saxophon & bar piano | AMH Portfolio","meta_description":"Portfolio von Jazzsängerin und Soulsänger Adrienne Morgan Hammond: Konzerte, Live-Musik mit Saxophon, bar piano mit Gesang, Workshops und Team-Events."},{"page_url":"https://www.adrienne-morgan-hammond.de/videothek","title_tag":"Jazzsängerin & Live-Musik Videos | AMH Videothek","meta_description":"Videothek mit TV-Auftritten und Live Shows der Jazzsängerin und Singer Songwriter Adrienne Morgan Hammond. Live-Musik mit Saxophon und Piano erleben."},{"page_url":"https://www.adrienne-morgan-hammond.de/book-online","title_tag":"Sängerin buchen für Privatfeier & Wedding | AMH Online","meta_description":"Sängerin buchen für Privatfeier, Wedding Singer, Duo mit Saxophon sowie Workshops. Live-Musik für besondere Anlässe bequem online bei Adrienne reservieren."},{"page_url":"https://www.adrienne-morgan-hammond.de/agb","title_tag":"AGB Sängerin buchen | Adrienne Morgan Hammond","meta_description":"AGB für Buchungen von Adrienne Morgan Hammond: Bedingungen für Auftritte, Preise, Stornierung und Rücktritt, wenn Sie die Sängerin buchen."},{"page_url":"https://www.adrienne-morgan-hammond.de/datenschutz","title_tag":"Datenschutz | Adrienne Morgan Hammond Website","meta_description":"Datenschutzerklärung der Website von Adrienne Morgan Hammond: Infos zur Verarbeitung und zum Schutz Ihrer personenbezogenen Daten."},{"page_url":"https://www.adrienne-morgan-hammond.de/impressum","title_tag":"Impressum | A Morgan Hammond Thing, Wuppertal","meta_description":"Impressum von Adrienne Morgan Hammond – A Morgan Hammond Thing. Anbieterkennzeichnung, Kontakt, Verantwortliche nach § 5 TMG und § 55 RStV."}],"keywords":["Jazzsängerin","Live-Musik für besondere Anlässe","Singer Songwriter","Soulsänger","Wedding Singer","Sängerin für Privatfeier","Live-Musik mit Saxophon","bar piano mit Gesang","Sängerin buchen"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "MusicGroup",
  "@id": "https://www.adrienne-morgan-hammond.de/#musicgroup",
  "name": "A Morgan Hammond Thing – Adrienne Morgan Hammond",
  "alternateName": "Adrienne Morgan Hammond",
  "url": "https://www.adrienne-morgan-hammond.de/",
  "image": [
    "https://static.wixstatic.com/media/fdb4ee_2ef0eda690dc48f9864551ea22e3abe8~mv2.jpg/v1/fill/w_288,h_192,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/fdb4ee_2ef0eda690dc48f9864551ea22e3abe8~mv2.jpg",
    "https://static.wixstatic.com/media/fdb4ee_d2607cee5a0949efba398a3f2217817c~mv2.jpg/v1/fill/w_147,h_98,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/fdb4ee_d2607cee5a0949efba398a3f2217817c~mv2.jpg",
    "https://static.wixstatic.com/media/fdb4ee_d2607cee5a0949efba398a3f2217817c%7Emv2.jpg/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/fdb4ee_d2607cee5a0949efba398a3f2217817c%7Emv2.jpg"
  ],
  "logo": "https://static.wixstatic.com/media/fdb4ee_d2607cee5a0949efba398a3f2217817c%7Emv2.jpg/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/fdb4ee_d2607cee5a0949efba398a3f2217817c%7Emv2.jpg",
  "description": "Singer / Songwriter Adrienne Morgan Hammond bietet Live-Musik mit Gesang, Piano/Keyboards und Saxophon für Konzerte, Events, Hochzeiten, Workshops und Teamtage an. Repertoire: Jazz, Soul und Pop.",
  "genre": [
    "Jazz",
    "Soul",
    "Pop",
    "Gospel"
  ],
  "foundingLocation": {
    "@type": "Place",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Platenius Straße 24",
      "postalCode": "42105",
      "addressLocality": "Wuppertal",
      "addressCountry": "DE"
    }
  },
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Platenius Straße 24",
    "postalCode": "42105",
    "addressLocality": "Wuppertal",
    "addressCountry": "DE"
  },
  "areaServed": "DE",
  "telephone": "+49 172 75 28 640",
  "email": "ask@morgan-hammond.net",
  "sameAs": [
    "https://www.morgan-hammond.de"
  ],
  "makesOffer": [
    {
      "@type": "Offer",
      "name": "Duo Performance",
      "url": "https://www.adrienne-morgan-hammond.de/book-online",
      "category": "EntertainmentBusiness",
      "itemOffered": {
        "@type": "Service",
        "name": "Duo Performance",
        "description": "Live-Musik-Performance im Duo mit Gesang und Piano/Keyboards & Saxophon."
      },
      "priceSpecification": {
        "@type": "PriceSpecification",
        "price": "0",
        "priceCurrency": "EUR"
      },
      "availability": "https://schema.org/InStock"
    },
    {
      "@type": "Offer",
      "name": "Hammond's Soul Club",
      "url": "https://www.adrienne-morgan-hammond.de/book-online",
      "category": "EntertainmentBusiness",
      "itemOffered": {
        "@type": "Service",
        "name": "Hammond's Soul Club",
        "description": "Konzertformat mit diversen Stilrichtungen und wechselnden Formationen."
      },
      "priceSpecification": {
        "@type": "PriceSpecification",
        "price": "0",
        "priceCurrency": "EUR"
      },
      "availability": "https://schema.org/InStock"
    },
    {
      "@type": "Offer",
      "name": "Pop & Gospel Workshops",
      "url": "https://www.adrienne-morgan-hammond.de/book-online",
      "category": "EducationalOrganization",
      "itemOffered": {
        "@type": "Service",
        "name": "Pop & Gospel Workshops",
        "description": "Workshops für Gospel und Pop mit Fokus auf Spaß, Power und Gemeinschaft."
      },
      "priceSpecification": {
        "@type": "PriceSpecification",
        "price": "0",
        "priceCurrency": "EUR"
      },
      "availability": "https://schema.org/InStock"
    },
    {
      "@type": "Offer",
      "name": "Cook & Sing",
      "url": "https://www.adrienne-morgan-hammond.de/book-online",
      "category": "Event",
      "itemOffered": {
        "@type": "Service",
        "name": "Cook & Sing",
        "description": "Teamtag-Idee mit Teambuilding-Charakter, bei der gemeinsam gekocht und gesungen wird."
      },
      "priceSpecification": {
        "@type": "PriceSpecification",
        "price": "0",
        "priceCurrency": "EUR"
      },
      "availability": "https://schema.org/InStock"
    },
    {
      "@type": "Offer",
      "name": "Tonite@Hammond's - Eventveranstaltung",
      "url": "https://www.adrienne-morgan-hammond.de/book-online",
      "category": "Event",
      "itemOffered": {
        "@type": "Service",
        "name": "Tonite@Hammond's - Eventveranstaltung",
        "description": "Individuell abgestimmte Eventveranstaltung mit Live-Musik."
      },
      "priceSpecification": {
        "@type": "PriceSpecification",
        "price": "0",
        "priceCurrency": "EUR"
      },
      "availability": "https://schema.org/InStock"
    }
  ],
  "review": [
    {
      "@type": "Review",
      "reviewBody": "Adrienne und Marco haben die Hochzeitsfeier unserer Tochter zu einem unvergesslichen Meisterwerk gemacht! Ihre Originalität und ihr einzigartiger Ansatz haben die Veranstaltung zu einem einmaligen Fest gemacht, das wir für immer in Erinnerung behalten werden. Adriennes wunderschöner Gesang erfüllte die Luft mit Liebe und Emotionen, während Marcos meisterhafte musikalische Begleitung jeden Moment perfekt ergänzte.",
      "author": {
        "@type": "Person",
        "name": "Yalile Alpizar"
      }
    },
    {
      "@type": "Review",
      "reviewBody": "Ich möchte mich persönlich noch einmal bei Dir Adrienne für die gelungene künstlerische Mitgestaltung meines Teamtages ganz herzlich bedanken. Es hat alles prima geklappt. Du hast mit deiner unverwechselbaren und mitreißenden Art dem „Wir“ im wahrsten Sinne Stimme und Seele verliehen, so dass am Ende selbst ein Strahlen auf den zunächst hier und dort kritischen Gesichtern lag. You made our day! Thank You.",
      "author": {
        "@type": "Person",
        "name": "Jürgen Kiegelmann"
      }
    },
    {
      "@type": "Review",
      "reviewBody": "Der Gospel-Workshop mit Adrienne und Marco war für mich ein un-vergessliches Erlebnis! Wer Gospel mit Charme, Witz und jeder Menge POWER singen will, ist hier richtig. Es hat soo viel Spaß gemacht mit den beiden - I am looking forward to be with you again!",
      "author": {
        "@type": "Person",
        "name": "Ella Amsee"
      }
    },
    {
      "@type": "Review",
      "reviewBody": "Ich gebe Adrienne, wenn möglich, 100 Sterne! Sie ist die fürsorglichste, liebevollste, unglaublichste, gefühlvollste und rücksichtsvollste Person, mit der man zusammenarbeiten kann. Ohne sie wäre unsere Hochzeit nicht dasselbe gewesen! Sie hat unserem Erlebnis so viel Freude bereitet und unsere Hochzeit zu etwas Besonderem gemacht.",
      "author": {
        "@type": "Person",
        "name": "Veronica, Raphael & Noah Seifner"
      }
    }
  ],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "5",
    "bestRating": "5",
    "worstRating": "1",
    "reviewCount": "4"
  },
  "hasPart": [
    {
      "@type": "VideoObject",
      "name": "AMH - Jazz & Pop",
      "description": "Live-Performance von Adrienne Morgan Hammond mit Jazz und Pop.",
      "url": "https://www.adrienne-morgan-hammond.de/videothek",
      "thumbnailUrl": [
        "https://static.wixstatic.com/media/fdb4ee_2ef0eda690dc48f9864551ea22e3abe8~mv2.jpg/v1/fill/w_288,h_192,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/fdb4ee_2ef0eda690dc48f9864551ea22e3abe8~mv2.jpg"
      ]
    }
  ],
  "potentialAction": {
    "@type": "ReserveAction",
    "target": "https://www.adrienne-morgan-hammond.de/book-online",
    "result": {
      "@type": "Reservation",
      "name": "Buchung Live-Musik / Workshops"
    }
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
