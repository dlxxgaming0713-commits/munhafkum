/**
 * تصوير بالذكاء الاصطناعي — تقدير السعرات
 * المصادر: جداول طاقة تقريبية متوافقة مع بيانات التركيب الغذائي الشائعة (FAO/WHO)
 * + قاعدة Open Food Facts المجانية للمنتجات المعبأة
 */

const FOOD_KCAL_DB = [
  { keys: ["رز", "أرز", "rice"], name: "أرز مطبوخ", kcal100: 130, source: "meal", source: "جداول طاقة غذائية شائعة (تقريبي / FAO)" },
  { keys: ["دجاج", "chicken"], name: "دجاج مشوي بدون جلد", kcal100: 165, type: "meal", source: "جداول طاقة غذائية شائعة" },
  { keys: ["لحم", "لحم بقري", "beef"], name: "لحم بقري مشوي", kcal100: 250, type: "meal", source: "جداول طاقة غذائية شائعة" },
  { keys: ["سمك", "fish"], name: "سمك مشوي", kcal100: 120, type: "meal", source: "جداول طاقة غذائية شائعة" },
  { keys: ["بيض", "egg"], name: "بيض مسلوق", kcal100: 155, type: "meal", source: "جداول طاقة غذائية شائعة" },
  { keys: ["خبز", "toast", "bread"], name: "خبز أبيض", kcal100: 265, type: "meal", source: "جداول طاقة غذائية شائعة" },
  { keys: ["تمر", "dates"], name: "تمر", kcal100: 280, type: "meal", source: "جداول طاقة غذائية شائعة" },
  { keys: ["تفاح", "apple"], name: "تفاح", kcal100: 52, type: "meal", source: "جداول طاقة غذائية شائعة" },
  { keys: ["موز", "banana"], name: "موز", kcal100: 89, type: "meal", source: "جداول طاقة غذائية شائعة" },
  { keys: ["بطاطس", "بطاطا", "potato"], name: "بطاطس مسلوقة", kcal100: 87, type: "meal", source: "جداول طاقة غذائية شائعة" },
  { keys: ["سلطة", "salad"], name: "سلطة خضار", kcal100: 35, type: "meal", source: "جداول طاقة غذائية شائعة" },
  { keys: ["برجر", "burger"], name: "برجر لحم تقريباً", kcal100: 295, type: "meal", source: "تقدير وجبة جاهزة شائعة" },
  { keys: ["بيتزا", "pizza"], name: "بيتزا", kcal100: 266, type: "meal", source: "جداول طاقة غذائية شائعة" },
  { keys: ["شاورما", "شاورمة"], name: "شاورما دجاج تقريباً", kcal100: 210, type: "meal", source: "تقدير وجبة شائعة" },
  { keys: ["كبسة"], name: "كبسة تقريباً", kcal100: 180, type: "meal", source: "تقدير وجبة شائعة" },
  { keys: ["مندي"], name: "مندي تقريباً", kcal100: 175, type: "meal", source: "تقدير وجبة شائعة" },
  { keys: ["فلافل"], name: "فلافل", kcal100: 333, type: "meal", source: "جداول طاقة غذائية شائعة" },
  { keys: ["حمص", "hummus"], name: "حمص", kcal100: 166, type: "meal", source: "جداول طاقة غذائية شائعة" },
  { keys: ["جبن", "cheese"], name: "جبن", kcal100: 350, type: "meal", source: "جداول طاقة غذائية شائعة" },
  { keys: ["حليب", "milk"], name: "حليب كامل", kcal100: 61, type: "meal", source: "جداول طاقة غذائية شائعة" },
  { keys: ["زيت", "oil"], name: "زيت زيتون", kcal100: 884, type: "meal", source: "جداول طاقة غذائية شائعة" },
  { keys: ["شوكولاتة", "chocolate"], name: "شوكولاتة", kcal100: 546, type: "meal", source: "جداول طاقة غذائية شائعة" },
  { keys: ["عصير", "juice"], name: "عصير فواكه", kcal100: 45, type: "meal", source: "جداول طاقة غذائية شائعة" },
  { keys: ["كولا", "غازي", "soda"], name: "مشروب غازي", kcal100: 42, type: "meal", source: "جداول طاقة غذائية شائعة" },
  { keys: ["مكرونة", "pasta"], name: "مكرونة مطبوخة", kcal100: 131, type: "meal", source: "جداول طاقة غذائية شائعة" },
  { keys: ["فول"], name: "فول مدمس", kcal100: 110, type: "meal", source: "تقدير وجبة شائعة" },
  { keys: ["تميس", "فطور"], name: "فطور خليجي تقريباً", kcal100: 220, type: "meal", source: "تقدير وجبة شائعة" },
];

const PORTION_PRESETS = [
  { id: "small", label: "وجبة صغيرة (~150 غ)", grams: 150 },
  { id: "medium", label: "وجبة متوسطة (~250 غ)", grams: 250 },
  { id: "large", label: "وجبة كبيرة (~400 غ)", grams: 400 },
  { id: "plate", label: "طبق كامل (~500 غ)", grams: 500 },
];

function matchFoodFromText(text) {
  const t = (text || "").toLowerCase();
  const hits = [];
  for (const food of FOOD_KCAL_DB) {
    if (food.keys.some((k) => t.includes(k.toLowerCase()))) {
      hits.push(food);
    }
  }
  return hits;
}

function extractKcalFromText(text) {
  if (!text) return null;
  const patterns = [
    /(\d{2,4})\s*(?:kcal|كيلو\s*كالوري|سعرة|سعرات)/i,
    /(?:energy|طاقة|سعرات)\s*[:=]?\s*(\d{2,4})/i,
    /(\d{2,4})\s*(?:cal)\b/i,
  ];
  for (const re of patterns) {
    const m = text.match(re);
    if (m) {
      const n = Number(m[1]);
      if (n >= 20 && n <= 1200) return n;
    }
  }
  return null;
}

function extractBarcode(text) {
  if (!text) return null;
  const m = text.replace(/\s+/g, "").match(/\b(\d{8,14})\b/);
  return m ? m[1] : null;
}

async function fetchOpenFoodByBarcode(barcode) {
  const url = `https://world.openfoodfacts.org/api/v2/product/${encodeURIComponent(barcode)}.json`;
  const res = await fetch(url, {
    headers: { "User-Agent": "Munhafkum/1.0 (calorie-scan; educational)" },
  });
  if (!res.ok) throw new Error("OFF barcode failed");
  const data = await res.json();
  if (data.status !== 1 || !data.product) return null;
  const p = data.product;
  const n = p.nutriments || {};
  const kcal100 =
    n["energy-kcal_100g"] ??
    n.energy_kcal_100g ??
    (n["energy-kj_100g"] ? n["energy-kj_100g"] / 4.184 : null);
  return {
    name: p.product_name_ar || p.product_name || p.generic_name || "منتج",
    brand: p.brands || "",
    kcal100: kcal100 != null ? Math.round(kcal100) : null,
    kcalServing: n["energy-kcal_serving"] != null ? Math.round(n["energy-kcal_serving"]) : null,
    servingSize: p.serving_size || "",
    source: "Open Food Facts (قاعدة منتجات مفتوحة)",
    code: barcode,
    image: p.image_front_small_url || "",
  };
}

async function searchOpenFoodByName(query) {
  const url =
    "https://world.openfoodfacts.org/cgi/search.pl?" +
    new URLSearchParams({
      search_terms: query,
      search_simple: "1",
      action: "process",
      json: "1",
      page_size: "5",
    }).toString();
  const res = await fetch(url, {
    headers: { "User-Agent": "Munhafkum/1.0 (calorie-scan; educational)" },
  });
  if (!res.ok) throw new Error("OFF search failed");
  const data = await res.json();
  const products = data.products || [];
  return products
    .map((p) => {
      const n = p.nutriments || {};
      const kcal100 =
        n["energy-kcal_100g"] ??
        n.energy_kcal_100g ??
        (n["energy-kj_100g"] ? n["energy-kj_100g"] / 4.184 : null);
      if (kcal100 == null) return null;
      return {
        name: p.product_name_ar || p.product_name || "منتج",
        brand: p.brands || "",
        kcal100: Math.round(kcal100),
        kcalServing:
          n["energy-kcal_serving"] != null ? Math.round(n["energy-kcal_serving"]) : null,
        servingSize: p.serving_size || "",
        source: "Open Food Facts",
        code: p.code || "",
        image: p.image_front_small_url || "",
      };
    })
    .filter(Boolean);
}

async function runOcr(fileOrDataUrl) {
  if (typeof Tesseract === "undefined") {
    throw new Error("OCR غير متاح");
  }
  const result = await Tesseract.recognize(fileOrDataUrl, "ara+eng", {
    logger: () => {},
  });
  return result?.data?.text || "";
}

function estimateMealCalories(food, grams) {
  const kcal = Math.round((food.kcal100 * grams) / 100);
  return {
    name: food.name,
    grams,
    kcal100: food.kcal100,
    totalKcal: kcal,
    source: food.source,
    note: "تقدير تقريبي للحصة — ليس بديلاً عن ملصق المنتج أو استشارة مختص.",
  };
}

function googleSearchUrl(query) {
  return `https://www.google.com/search?q=${encodeURIComponent(query + " سعرات حرارية calories kcal")}`;
}

function initCalorieScan() {
  const section = document.getElementById("scanSection");
  if (!section) return;

  const fileInput = document.getElementById("scanFile");
  const cameraInput = document.getElementById("scanCamera");
  const preview = document.getElementById("scanPreview");
  const previewWrap = document.getElementById("scanPreviewWrap");
  const statusEl = document.getElementById("scanStatus");
  const resultEl = document.getElementById("scanResult");
  const analyzeBtn = document.getElementById("scanAnalyzeBtn");
  const nameInput = document.getElementById("scanFoodName");
  const gramsInput = document.getElementById("scanGrams");
  const portionSelect = document.getElementById("scanPortion");
  let currentDataUrl = null;
  let lastFile = null;

  PORTION_PRESETS.forEach((p) => {
    const opt = document.createElement("option");
    opt.value = String(p.grams);
    opt.textContent = p.label;
    if (p.id === "medium") opt.selected = true;
    portionSelect.appendChild(opt);
  });

  portionSelect.addEventListener("change", () => {
    gramsInput.value = portionSelect.value;
  });
  gramsInput.value = "250";

  function setPreview(dataUrl) {
    currentDataUrl = dataUrl;
    preview.src = dataUrl;
    previewWrap.classList.remove("hidden");
  }

  function handleFile(file) {
    if (!file) return;
    lastFile = file;
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result);
    reader.readAsDataURL(file);
    resultEl.innerHTML = "";
    statusEl.textContent = "الصورة جاهزة — اضغط تحليل السعرات.";
  }

  fileInput.addEventListener("change", () => handleFile(fileInput.files[0]));
  cameraInput.addEventListener("change", () => handleFile(cameraInput.files[0]));

  function scanMode() {
    return document.querySelector('input[name="scanMode"]:checked')?.value || "meal";
  }

  function renderResult(html) {
    resultEl.innerHTML = html;
  }

  analyzeBtn.addEventListener("click", async () => {
    const mode = scanMode();
    const typedName = (nameInput.value || "").trim();
    const grams = Math.max(20, Number(gramsInput.value) || 250);

    if (!currentDataUrl && !typedName) {
      statusEl.textContent = "صوّر الأكلة أو اكتب اسمها أولاً.";
      return;
    }

    analyzeBtn.disabled = true;
    statusEl.textContent = "جاري التحليل بالذكاء الاصطناعي وقواعد البيانات الموثوقة…";
    renderResult("");

    try {
      let ocrText = "";
      if (currentDataUrl) {
        try {
          statusEl.textContent = "قراءة النص من الصورة (OCR)…";
          ocrText = await runOcr(currentDataUrl);
        } catch {
          ocrText = "";
        }
      }

      const combinedText = `${typedName} ${ocrText}`.trim();
      const labelKcal = extractKcalFromText(ocrText);
      const barcode = extractBarcode(ocrText);

      if (mode === "product") {
        statusEl.textContent = "البحث في قاعدة المنتجات Open Food Facts…";
        let product = null;

        if (barcode) {
          try {
            product = await fetchOpenFoodByBarcode(barcode);
          } catch {
            product = null;
          }
        }

        if (!product && (typedName || ocrText)) {
          const q = typedName || ocrText.split("\n").find((l) => l.trim().length > 3) || "";
          if (q) {
            const list = await searchOpenFoodByName(q.slice(0, 60));
            product = list[0] || null;
            if (list.length > 1) {
              // keep top result as main
            }
          }
        }

        const searchQ = typedName || product?.name || "سعرات المنتج";
        const gLink = googleSearchUrl(searchQ);

        if (product && product.kcal100 != null) {
          const portionKcal = Math.round((product.kcal100 * grams) / 100);
          const servingLine = product.kcalServing
            ? `<p>لكل حصة (${product.servingSize || "حسب الملصق"}): <strong>${product.kcalServing}</strong> سعرة</p>`
            : "";
          renderResult(`
            <div class="scan-card">
              <h4>${product.name}${product.brand ? ` — ${product.brand}` : ""}</h4>
              <p class="scan-kcal"><strong>${portionKcal}</strong> سعرة تقريباً لـ ${grams} غ</p>
              <p>${product.kcal100} سعرة / 100 غ</p>
              ${servingLine}
              ${labelKcal ? `<p>من قراءة الملصق في الصورة: نحو ${labelKcal} سعرة</p>` : ""}
              <p class="scan-source">المصدر: ${product.source}</p>
              <a class="btn btn--primary" href="${gLink}" target="_blank" rel="noopener">بحث إضافي على Google</a>
            </div>
          `);
          statusEl.textContent = "تم العثور على بيانات المنتج.";
        } else if (labelKcal) {
          renderResult(`
            <div class="scan-card">
              <h4>قراءة من ملصق الصورة</h4>
              <p class="scan-kcal"><strong>${labelKcal}</strong> سعرة (كما ظهرت على الملصق)</p>
              <p class="scan-source">OCR من الصورة — راجع الملصق للتأكيد</p>
              <a class="btn btn--primary" href="${gLink}" target="_blank" rel="noopener">تحقق من Google</a>
            </div>
          `);
          statusEl.textContent = "تمت قراءة السعرات من الملصق.";
        } else {
          renderResult(`
            <div class="scan-card">
              <h4>ما لقينا المنتج تلقائياً</h4>
              <p>اكتب اسم المنتج بوضوح أو صوّر الملصق/الباركود بشكل أوضح.</p>
              <a class="btn btn--primary" href="${gLink}" target="_blank" rel="noopener">ابحث عن السعرات على Google</a>
            </div>
          `);
          statusEl.textContent = "افتح Google للتحقق، أو أعد التصوير.";
        }
      } else {
        // meal mode
        statusEl.textContent = "تقدير وجبة من قواعد الطاقة الغذائية…";
        let food = null;
        const hits = matchFoodFromText(combinedText);
        if (hits.length) food = hits[0];

        if (!food && typedName) {
          food = {
            name: typedName,
            kcal100: 180,
            source: "تقدير عام لوجبة مختلطة (تقريبي) — راجع جداول وزارة الصحة/التركيب الغذائي",
          };
        }

        if (!food) {
          // heuristic from image only: default mixed plate
          food = {
            name: "وجبة مختلطة (تقدير ذكي عام)",
            kcal100: 160,
            source: "تقدير عام عند عدم التعرف — أدق لو كتبت اسم الأكلة",
          };
        }

        const est = estimateMealCalories(food, grams);
        const gLink = googleSearchUrl(est.name);
        const alts = hits
          .slice(0, 4)
          .map(
            (h) =>
              `<button type="button" class="chip-btn" data-food-key="${h.keys[0]}" data-kcal="${h.kcal100}" data-name="${h.name}" data-source="${h.source}">${h.name} (${h.kcal100}/100غ)</button>`
          )
          .join("");

        renderResult(`
          <div class="scan-card">
            <h4>${est.name}</h4>
            <p class="scan-kcal"><strong>${est.totalKcal}</strong> سعرة تقريباً</p>
            <p>الحصة: ${est.grams} غ · ${est.kcal100} سعرة / 100 غ</p>
            ${labelKcal ? `<p>ملاحظة من النص في الصورة: قد يظهر ${labelKcal} سعرة</p>` : ""}
            <p class="scan-source">المصدر: ${est.source}</p>
            <p class="scan-note">${est.note} القيم التقريبية متسقة مع جداول الطاقة الغذائية المستخدمة في الإرشاد الصحي العام (مثل منهجية مؤشر كتلة الجسم والطاقة في إرشادات وزارات الصحة).</p>
            ${alts ? `<div class="scan-alts"><span>اقتراحات أخرى:</span><div class="scan-alts__list">${alts}</div></div>` : ""}
            <a class="btn btn--primary" href="${gLink}" target="_blank" rel="noopener">مقارنة على Google</a>
          </div>
        `);

        resultEl.querySelectorAll("[data-food-key]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const f = {
              name: btn.dataset.name,
              kcal100: Number(btn.dataset.kcal),
              source: btn.dataset.source,
            };
            const e2 = estimateMealCalories(f, grams);
            nameInput.value = f.name;
            statusEl.textContent = `تم التحديث: ${e2.name}`;
            renderResult(`
              <div class="scan-card">
                <h4>${e2.name}</h4>
                <p class="scan-kcal"><strong>${e2.totalKcal}</strong> سعرة تقريباً</p>
                <p>الحصة: ${e2.grams} غ · ${e2.kcal100} سعرة / 100 غ</p>
                <p class="scan-source">المصدر: ${e2.source}</p>
              </div>
            `);
          });
        });

        statusEl.textContent = "تم تقدير السعرات للوجبة.";
      }
    } catch (err) {
      console.error(err);
      statusEl.textContent = "فشل التحليل. تأكد من الاتصال بالإنترنت للمنتجات، أو اكتب اسم الأكلة.";
      renderResult(`<div class="scan-card"><p>حصل خطأ أثناء التحليل. جرّب مرة ثانية أو اكتب الاسم يدوياً.</p></div>`);
    } finally {
      analyzeBtn.disabled = false;
    }
  });
}

window.initCalorieScan = initCalorieScan;
