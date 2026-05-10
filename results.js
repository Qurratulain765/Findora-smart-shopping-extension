(function () {
    const params = new URLSearchParams(location.search);
    const src = params.get("src") || "";
  
    const summaryEl = document.getElementById("summary");
    const linksEl = document.getElementById("links");
    const openAllBtn = document.getElementById("openAll");
  
    if (src) {
      summaryEl.innerHTML = `<p><strong>Selected Image:</strong></p>
        <img src="${src}" alt="Selected image" />`;
    }
  
    // Extract some text from filename as a fallback query
    let query = src.split("/").pop().split(".")[0]; // e.g. nike-shoes-123.jpg → "nike-shoes-123"
    query = query.replace(/[-_]/g, " "); // make it nicer
  
    // Reverse image search engines (use image URL)
    const engines = [
      { name: "Google Lens", url: `https://lens.google.com/uploadbyurl?url=${encodeURIComponent(src)}` },
      { name: "Yandex Images", url: `https://yandex.com/images/search?rpt=imageview&url=${encodeURIComponent(src)}` },
      { name: "TinEye", url: `https://tineye.com/search?url=${encodeURIComponent(src)}` },
      { name: "Baidu Image Search", url: `https://image.baidu.com/n/pc_search?queryImageUrl=${encodeURIComponent(src)}` }
    ];
  
    // E-commerce sites (use text query)
    const ecommerceSites = [
      { name: "Amazon", url: `https://www.amazon.com/s?k=${encodeURIComponent(query)}` },
      { name: "eBay", url: `https://www.ebay.com/sch/i.html?_nkw=${encodeURIComponent(query)}` },
      { name: "Walmart", url: `https://www.walmart.com/search?q=${encodeURIComponent(query)}` },
      { name: "Daraz", url: `https://www.daraz.pk/catalog/?q=${encodeURIComponent(query)}` },
      { name: "AliExpress", url: `https://www.aliexpress.com/wholesale?SearchText=${encodeURIComponent(query)}` }
    ];
  
    
    // Show all engines
    [...engines, ...ecommerceSites].forEach(engine => {
      const card = document.createElement("div");
      card.className = "link-card";
      card.innerHTML = `<a href="${engine.url}" target="_blank">${engine.name}</a>`;
      linksEl.appendChild(card);
    });
  
    // Open all at once
    openAllBtn.addEventListener("click", () => {
      [...engines, ...ecommerceSites].forEach(engine => {
        window.open(engine.url, "_blank");
      });
    });
  })();
  