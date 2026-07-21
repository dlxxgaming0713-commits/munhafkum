const STORAGE_KEY = "munhafkum-daily-v6";
const DAY_MS = 24 * 60 * 60 * 1000;

function ex(name, detail, place, steps) {
  return { name, detail, place, howTo: steps };
}

function placeTag(place) {
  if (place === "home") return t("placeHomeTag");
  if (place === "gym") return t("placeGymTag");
  return t("placeBothTag");
}

/** ملخص المسموح/الممنوع وفق mytayibat.com (د. ضياء العوضي) */
const TAYIBAT_ALLOWED = [
  "الأرز الأبيض/البسمتي مطبوخ جيداً وببساطة",
  "البطاطس والبطاطا الحلوة (مسلوقة أو مشوية — مو مقلية يومياً)",
  "اللحوم الحمراء باعتدال (مشوية/مطبوخة ببساطة)",
  "السمك البحري البري (مشوي أو بسيط)",
  "الحمام والسمان والأرانب (حسب القوائم الرسمية)",
  "زيت الزيتون البكر، السمن البلدي، الزبدة الطبيعية باعتدال",
  "التمر وعسل النحل الطبيعي ودبس التمر باعتدال",
  "خضار مطبوخة سهلة الهضم: كوسا، باذنجان، جزر/قرع مطبوخ",
  "فواكه ناضجة باعتدال مثل الموز والتفاح والتمر والمانجو",
  "ماء، شاي خفيف، قهوة خفيفة باعتدال",
  "أجبان معتّقة/صلبة باعتدال حسب القائمة الرسمية",
];

const TAYIBAT_FORBIDDEN = [
  "الدجاج والدواجن التجارية (ممنوعة في النسخة الرسمية المتداولة)",
  "البيض بجميع أنواعه",
  "الحليب السائل والزبادي والآيس كريم",
  "البقوليات: فول، حمص، عدس، فاصوليا، صويا",
  "الدقيق الأبيض ومنتجاته: خبز أبيض، معكرونة، بيتزا، كيك، بسكويت",
  "اللحوم المصنّعة والمدخنة والنقانق",
  "السلطات الورقية النيئة الثقيلة بكثرة (خس وغيره)",
  "المشروبات الغازية والعصائر الطازجة بكثرة",
  "الوجبات السريعة والزيوت المهدرجة",
  "السكر الأبيض المكرر والحلويات الدقيقية",
];

const musclePlans = {
  shoulders: {
    title: "تمارين تكبير الكتف",
    items: [
      ex("رفع جانبي", "4 مجموعات × 12 تكرار", "both", [
        "قف مستقيم والدمبل أو قارورة ماء بيدك، واليد بجانب الجسم.",
        "ارفع الذراع للجانب حتى يصير بمستوى الكتف تقريباً — بدون ما تهز جسمك.",
        "انزل ببطء لنفس المكان وكرر.",
        "في البيت: قارورة ماء أو مطاط. في الجيم: دمبل خفيف إلى متوسط.",
      ]),
      ex("ضغط كتف", "4 مجموعات × 8–10 تكرارات", "both", [
        "اجلس أو قف، وامسك الوزن عند مستوى الأذنين تقريباً.",
        "ادفع الوزن لفوق حتى تستقيم الذراعان بدون قفل عنيف للمرفق.",
        "انزل بتحكم لنقطة البداية.",
        "في البيت: دمبل منزلي أو مطاط تحت القدمين. في الجيم: دمبل أو بار كتف.",
      ]),
      ex("رفع أمامي", "3 مجموعات × 12 لكل ذراع", "both", [
        "أمسك الوزن قدام الفخذ براحة اليد للأسفل.",
        "ارفع لل أمام حتى مستوى الكتف، والذراع شبه مستقيمة.",
        "انزل ببطء وكرر.",
      ]),
      ex("وجه السحب Face Pull", "3 مجموعات × 15", "both", [
        "ثبّت مطاط على ارتفاع الوجه أو استخدم كيبل في الجيم.",
        "اسحب نحو الوجه والمرفقان مرتفعان للخارج.",
        "اضغط لوح الكتف للخلف لثانية ثم أرجع ببطء.",
      ]),
      ex("شراغز", "3 مجموعات × 12", "both", [
        "أمسك أوزاناً بجانبك وكتفاك مرتاحان.",
        "ارفع الكتفين لفوق كأنك تقول «ما أدري» بدون ثني المرفقين.",
        "ثبت ثانية وانزل ببطء.",
      ]),
    ],
  },
  chest: {
    title: "تمارين تكبير الصدر",
    items: [
      ex("ضغط صدر / بنش", "4 مجموعات × 8–10", "both", [
        "في الجيم: استلقِ على البنش وامسک البار بعرض أوسع قليلاً من الكتفين.",
        "انزل البار لصدرك بتحكم، ثم ادفع لفوق.",
        "في البيت: اعمل Push-up بنفس فكرة الحركة (صدر يقرب من الأرض ثم يدفع).",
      ]),
      ex("فتح صدر", "3 مجموعات × 12", "both", [
        "استلقِ أو قف، والذراعان مفتوحتان على الجانبين بانحناء خفيف للمرفق.",
        "اجمع اليدين قدام الصدر كأنك تعانق، ثم افتح ببطء.",
        "في البيت: مطاط. في الجيم: دمبل أو كيبل.",
      ]),
      ex("تمرين الضغط Push-up", "3 مجموعات حتى التعب المعتدل", "home", [
        "ضع يديك تحت الكتفين والجسم خط مستقيم من الرأس للكعب.",
        "انزل بصدرك نحو الأرض والمرفقان بزاوية حوالي 45 درجة.",
        "ادفع لفوق بدون ما تهبط الورك أو ترتفع زيادة.",
        "للأسهل: على الركبتين.",
      ]),
      ex("كروس أوفر", "3 مجموعات × 12–15", "both", [
        "في الجيم: كيبلين من الأعلى واجمع اليدين قدام البطن/الصدر.",
        "في البيت: مطاط مثبت خلفك واسحب لنفس المسار.",
        "اشعر بضغط الصدر في نهاية الحركة ثم أرجع ببطء.",
      ]),
      ex("ضغط مائل للأعلى", "3 مجموعات × 10", "both", [
        "مقعد مائل 30–45 درجة أو وسادة ترفع الجزء العلوي في البيت.",
        "ادفع الوزن لفوق من مستوى الصدر العلوي.",
        "بدون قفز أو تقوس ظهر مبالغ.",
      ]),
    ],
  },
  back: {
    title: "تمارين تكبير الظهر",
    items: [
      ex("جدف بيد واحدة", "4 مجموعات × 10 لكل جانب", "both", [
        "ضع ركبة ويداً على مقعد أو كرسي قوي، والظهر مستقيم تقريباً.",
        "اسحب الوزن بجانب الخصر والمرفق قريب من الجسم.",
        "انزل ببطء ومد الذراع كامل.",
      ]),
      ex("سحب علوي", "4 مجموعات × 10", "both", [
        "في الجيم: Lat Pulldown — اسحب البار للصدر العلوي.",
        "في البيت: مطاط مثبت فوق الباب أو منشفة على إطار قوي واسحب لنفس الاتجاه.",
        "صدر مرفوع وبدون سحب بالظهر السفلي.",
      ]),
      ex("السوبرمان", "3 مجموعات × 15", "home", [
        "استلقِ على بطنك وذراعان ممدودتان للأمام.",
        "ارفع الصدر والذراعين والرجلين معاً عن الأرض.",
        "ثبت ثانية وانزل بتحكم.",
      ]),
      ex("Deadlift روماني", "3 مجموعات × 8", "both", [
        "قف والوزن قدام الفخذين، ركبتيك مثنيتين قليلاً.",
        "ادفع الورك للخلف وانزل الوزن على الفخذين مع ظهر مستقيم.",
        "اشعر بتمدد خلف الفخذ ثم ارجع للوقوف بدفع الورك للأمام.",
      ]),
      ex("عقلة أو مساعد", "3 مجموعات بأكبر عدد", "both", [
        "في الجيم: عقلة أو آلة مساعدة.",
        "في البيت: منشفة على إطار الباب أو عقلة منزلية — اسحب صدرك نحو اليدين.",
        "انزل ببطء كامل.",
      ]),
    ],
  },
  arms: {
    title: "تمارين تكبير الذراعين",
    items: [
      ex("بايسبس Curl", "4 مجموعات × 10–12", "both", [
        "أمسك الوزن والمرفق ثابت بجانب جسمك.",
        "ارفع لأعلى بثني المرفق فقط بدون ما يتحرك الكتف.",
        "انزل ببطء لتمديد كامل.",
      ]),
      ex("ترايسبس خلف الرأس", "4 مجموعات × 10–12", "both", [
        "ارفع الوزن فوق رأسك باليد أو باليدين.",
        "انزل خلف الرأس بثني المرفق فقط.",
        "ادفع لفوق لتمديد الترايسبس.",
      ]),
      ex("Hammer Curl", "3 مجموعات × 10", "both", [
        "مثل البايسبس لكن راحة اليد تواجه بعض (مثل حمل مطرقة).",
        "ارفع وانزل بتحكم بدون تمايل.",
      ]),
      ex("ضغط ضيق", "3 مجموعات × 8–12", "home", [
        "وضع Push-up لكن اليدان أقرب تحت الصدر.",
        "انزل وادفع مع إبقاء المرفقين قريبين من الجسم.",
        "يركّز على الترايسبس.",
      ]),
      ex("Kickback ترايسبس", "3 مجموعات × 12 لكل ذراع", "both", [
        "انحنِ قليلاً للأمام والمرفق بجانب الخصر بزاوية 90.",
        "مد الذراع للخلف حتى يستقيم.",
        "ارجع ببطء لنقطة البداية.",
      ]),
    ],
  },
  abs: {
    title: "تمارين تكبير وتقوية البطن",
    items: [
      ex("بلانك", "4 جولات × 40–60 ثانية", "both", [
        "على الساعدين أو اليدين، الجسم خط مستقيم.",
        "شد البطن والأرداف — لا تترك الورك ينزل أو يرتفع زيادة.",
        "تنفس بانتظام وثبّت الوقت.",
      ]),
      ex("كرانش", "3 مجموعات × 15", "both", [
        "استلقِ على ظهرك، ركبتان مثنيتان، يدان خلف الرأس بخفة.",
        "ارفع الكتفين عن الأرض بتقريب القفص الصدري للحوض.",
        "انزل ببطء — لا تسحب رقبتك بقوة.",
      ]),
      ex("رفع أرجل", "3 مجموعات × 12", "both", [
        "استلقِ ويداك تحت الورك للدعم إن احتجت.",
        "ارفع الرجلين مستقيمتين أو شبه مستقيمتين نحو السقف.",
        "انزل ببطء بدون ما تلمس الأرض كامل إن قدرت.",
      ]),
      ex("Russian Twist", "3 مجموعات × 20", "both", [
        "اجلس ومائل قليلاً للخلف، القدمان مرفوعتان أو على الأرض.",
        "لف الجذع يمين ويسار مع لمس الأرض بجانب الورك.",
        "ممكن تمسك زنة خفيفة لزيادة الصعوبة.",
      ]),
      ex("Mountain Climbers", "3 جولات × 30 ثانية", "both", [
        "وضع بلانك على اليدين.",
        "اسحب ركبة لصدرك بالتناوب بسرعة معتدلة مضبوطة.",
        "حافظ على استقرار الورك.",
      ]),
    ],
  },
  legs: {
    title: "تمارين تكبير الأرجل",
    items: [
      ex("سكوات", "4 مجموعات × 8–10", "both", [
        "قدمان بعرض الكتفين تقريباً، صدر مرفوع.",
        "انزل كأنك تجلس على كرسي — الورك للخلف والركبتان فوق اتجاه الأصابع.",
        "اصعد بدفع الكعبين.",
        "في الجيم زد بار أو دمبل. في البيت وزن الجسم يكفي أولاً.",
      ]),
      ex("اندفاع Lunges", "3 مجموعات × 10 لكل رجل", "both", [
        "خطوة كبيرة للأمام وانزل الركبة الخلفية نحو الأرض.",
        "الركبة الأمامية فوق الكاحل تقريباً، لا تنثني للداخل.",
        "ادفع للرجوع وبدل الرجل.",
      ]),
      ex("رفع السمانة", "4 مجموعات × 15", "both", [
        "قف على حافة درجة أو أرض مستوية.",
        "ارفع على أطراف الأصابع لأعلى ثم انزل ببطء.",
      ]),
      ex("Goblet Squat / ليج برس", "3 مجموعات × 12", "both", [
        "في البيت: امسك وزناً قدام صدرك واعمل سكوات.",
        "في الجيم: آلة Leg Press — ادفع بدون قفل عنيف للركبتين.",
      ]),
      ex("Romanian Deadlift", "3 مجموعات × 8", "both", [
        "مثل شرح الظهر: ورك للخلف، ظهر مستقيم، تمدد خلف الفخذ.",
        "ارجع للوقوف بضغط الورك للأمام.",
      ]),
    ],
  },
  glutes: {
    title: "تمارين تكبير المؤخرة",
    items: [
      ex("Hip Thrust", "4 مجموعات × 10", "both", [
        "ظهرك العلوي على أريكة/بنش، والقدمين على الأرض.",
        "ادفع الورك لفوق حتى يصير الجسم من الكتف للركبة خطاً.",
        "اضغط المؤخرة أعلى الحركة وانزل ببطء.",
      ]),
      ex("جسر ورك بساق", "3 مجموعات × 10 لكل ساق", "home", [
        "استلقِ وارفع وركك مع ساق واحدة مرفوعة.",
        "ادفع بالكعب الأرضي لفوق ثم انزل.",
      ]),
      ex("Kickbacks", "3 مجموعات × 15 لكل جهة", "both", [
        "على أربع أو واقف بمطاط حول الكاحل.",
        "اركل الساق للخلف بدون تقوس ظهر زائد.",
        "تحكم في الرجوع.",
      ]),
      ex("سكوات عريض", "3 مجموعات × 12", "both", [
        "قدمان أوسع من الكتفين وأصابع مائلة قليلاً للخارج.",
        "انزل بعمق مريح مع صدر مرفوع.",
        "اصعد بضغط الكعبين والمؤخرة.",
      ]),
      ex("Step-ups", "3 مجموعات × 10 لكل رجل", "both", [
        "اصعد على درجة ثابتة أو صندوق بقدم واحدة.",
        "ادفع بالكامل للوقوف فوق ثم انزل بتحكم.",
        "لا تندفع بالمرجحة.",
      ]),
    ],
  },
};

const muscleDailyExtras = [
  ex("إحماء عام", "5–8 دقائق", "both", [
    "مشي خفيف أو تمارين دوران للكتفين والوركين.",
    "مجموعة خفيفة جداً من أول تمرين للعضلة المستهدفة.",
  ]),
  ex("وجبة بروتين بعد التمرين", "خلال ساعة", "both", [
    "تناول مصدر بروتين مناسب لنظام أكلك مع كارب بسيط.",
    "هذا مو تمرين — مهمة يومية لدعم البناء.",
  ]),
  ex("تمدد خفيف", "5 دقائق", "both", [
    "مدّ العضلة اللي تمرنتها 20–30 ثانية لكل وضعية بدون ألم حاد.",
    "تنفس بهدوء ولا تقفز في الإطالة.",
  ]),
];

/**
 * فئات الوزن حسب BMI (تصنيف منظمة الصحة) مع مراعاة الوزن المطلق للمفاصل.
 * التمارين مبنية على توصيات WHO (150–300 د نشاط معتدل/أسبوع)
 * وACSM (مشي + قوة، وتدرّج لـ 200–300 د للتنحيف، وتجنّب الصدمات لذوي السمنة).
 */
function weightTier(bmiVal, weight) {
  if (bmiVal >= 35 || weight >= 110) return "severe";
  if (bmiVal >= 30 || weight >= 100) return "obese";
  if (bmiVal >= 25 || weight >= 85) return "overweight";
  return "light";
}

function tierLabel(tier) {
  const map = {
    light: "مناسب لوزن خفيف/صحي",
    overweight: "مناسب لزيادة الوزن",
    obese: "مناسب للسمنة — منخفض الصدمات",
    severe: "مناسب لوزن مرتفع — بداية آمنة وتدريجية",
  };
  return map[tier] || map.light;
}

const exercisesByTier = {
  light: {
    lose: [
      ex("مشي سريع", "35–45 دقيقة", "both", [
        "وتيرة تقدر تتكلم فيها بصعوبة خفيفة — أساس التنحيف حسب توصيات النشاط المعتدل.",
        "بيت: مشي في المكان/سير. جيم: جهاز مشي أو خارجاً.",
      ]),
      ex("سكوات بوزن الجسم", "3×12–15", "both", [
        "انزل كأنك تجلس واصعد — ركبتان باتجاه الأصابع.",
        "في الجيم تقدر تضيف دمبل خفيف لاحقاً.",
      ]),
      ex("تمرين الضغط", "3×8–12", "both", [
        "جسم مستقيم؛ للأسهل على الركبتين.",
      ]),
      ex("جدف", "3×12", "both", [
        "مرفق قريب من الجسم، ظهر مستقيم.",
      ]),
      ex("بلانك", "3×30–45 ثانية", "both", [
        "جسم خط مستقيم، شد البطن.",
      ]),
      ex("HIIT معتدل", "12–15 دقيقة", "both", [
        "إحماء مشي دقيقتين.",
        "30 ثانية حركة قوية (ركض خفيف أو سكوات) + 30 راحة × 8–10.",
        "تهدئة مشي.",
      ]),
    ],
    fatloss: [
      ex("مشي لحرق الدهون", "40–50 دقيقة", "both", [
        "وتيرة ثابتة معتدلة — أقرب لـ 200+ دقيقة أسبوعياً على المدى (ACSM).",
      ]),
      ex("سكوات", "3×15", "both", ["بدون قفز أولاً، تحكم كامل."]),
      ex("اندفاع أمامي", "3×10 لكل رجل", "both", ["خطوة مستقرة، ركبة فوق الكاحل تقريباً."]),
      ex("ضغط صدر / Push-up", "3×10–12", "both", ["حركة كاملة مضبوطة."]),
      ex("بلانك + كرانش", "3 جولات", "both", ["بلانك 40 ث ثم 15 كرانش."]),
      ex("فترات مشي سريع", "15 دقيقة", "both", [
        "دقيقتين سريع + دقيقة عادي × 5 — بديل HIIT أقل ضرراً على المفاصل.",
      ]),
    ],
  },
  overweight: {
    lose: [
      ex("مشي معتدل مستمر", "40–50 دقيقة", "both", [
        "أهم تمرين لزيادة الوزن: مشي يومي بدون قفز (توصيات الصحة العامة).",
        "ابدأ 30 دقيقة وزد 5 دقائق كل أسبوع.",
      ]),
      ex("سكوات على كرسي", "3×10–12", "both", [
        "انزل للمس الكرسي برفق ثم اصعد — يحمي الركبتين.",
      ]),
      ex("ضغط مائل على الحائط/طاولة", "3×8–12", "both", [
        "أسهل على المعصمين والكتف من الضغط الأرضي الكامل.",
      ]),
      ex("جدف بمطاط أو جهاز", "3×12", "both", ["ظهر مستقيم، بدون أوزان ثقيلة أول أسبوعين."]),
      ex("بلانك على الركبتين", "3×20–30 ثانية", "both", ["ارفع للمستوى الكامل لاحقاً."]),
      ex("مشي متقطع (بدون قفز)", "12 دقيقة", "both", [
        "دقيقة سريع + دقيقة عادي × 6 — بدون سكوات قفز أو بيربي.",
      ]),
    ],
    fatloss: [
      ex("مشي يومي لحرق الدهون", "45–55 دقيقة", "both", [
        "هدف أسبوعي نحو 200–300 دقيقة نشاط معتدل تدريجياً.",
      ]),
      ex("سكوات كرسي", "3×12", "both", ["عمق مريح بدون ألم ركبة."]),
      ex("صعود درج خفيف أو Step-up منخفض", "3×8 لكل رجل", "both", [
        "درجة منخفضة فقط — أمسك درابزين إن احتجت.",
      ]),
      ex("ضغط مائل", "3×10", "both", ["طاولة أو حائط."]),
      ex("دراجة ثابتة أو سباحة (إن توفرت)", "20–30 دقيقة", "gym", [
        "ممتاز لتقليل ضغط المفاصل مع حرق سعرات.",
      ]),
      ex("مشي في المكان + رفع ركب خفيف", "10 دقائق", "home", [
        "بديل كارديو منزلي بدون قفز.",
      ]),
    ],
  },
  obese: {
    lose: [
      ex("مشي قصير متكرر", "3×10–15 دقيقة خلال اليوم", "both", [
        "أفضل من جلسة قاسية واحدة — يقلل إجهاد القلب والمفاصل (نهج تدريجي).",
        "مجموع 30–45 دقيقة يومياً.",
      ]),
      ex("الوقوف من الكرسي", "3×8–10", "both", [
        "اجلس وقم بدون اندفاع — قوة وظيفية مهمة لوزن أعلى.",
      ]),
      ex("ضغط على الحائط", "3×8–12", "both", ["مسافة مريحة من الحائط."]),
      ex("جدف جالس بمطاط", "3×10–12", "both", ["من وضع الجلوس لتقليل الحمل."]),
      ex("رفع ساق جالساً / شد بطن خفيف", "3×10", "both", ["بدون تمارين أرضية شاقة أولاً."]),
      ex("دراجة أو مشي مائي إن أمكن", "15–25 دقيقة", "both", [
        "نشاط منخفض الصدمات مُفضل عند السمنة.",
      ]),
    ],
    fatloss: [
      ex("مشي يومي متدرج", "35–45 دقيقة (يمكن تقسيمها)", "both", [
        "وتيرة تستطيع الكلام فيها بجمل — لا تركض.",
      ]),
      ex("كرسي للوقوف × مجموعات", "4×8", "both", ["استرح بين المجموعات جيداً."]),
      ex("ضغط حائط", "3×10", "both", ["زد الصعوبة بتقريب القدمين تدريجياً."]),
      ex("تمدد ورك وكتف", "8 دقائق", "both", ["يقلل التيبس ويدعم الالتزام."]),
      ex("مشي بعد الوجبات", "10 دقائق × مرتين", "both", ["يساعد الحرق والهضم بلطف."]),
      ex("تجنب القفز والاندفاع العميق", "ملاحظة يومية", "both", [
        "لا HIIT عالي الصدمات حتى ينخفض الوزن ويتحسن التحمل.",
      ]),
    ],
  },
  severe: {
    lose: [
      ex("مشي بطيء قصير", "8–12 دقيقة × 2–3 مرات يومياً", "both", [
        "البداية الآمنة للأوزان المرتفعة جداً: جلسات قصيرة متكررة.",
        "زد دقيقة كل بضعة أيام إن ما في ألم أو ضيق نفس شديد.",
      ]),
      ex("رفع الركبة جالساً", "3×8 لكل رجل", "both", ["من الكرسي، ظهر مدعوم."]),
      ex("ضغط حائط خفيف", "2–3×6–10", "both", ["لا تتعجل العدد."]),
      ex("الوقوف من كرسي مرتفع/مسنود", "3×5–8", "both", [
        "استخدم يديك للمساعدة في البداية.",
      ]),
      ex("تنفس ومشي تهدئة", "5 دقائق", "both", ["بعد كل جلسة قصيرة."]),
      ex("استشارة طبية قبل الشدة", "مهم", "both", [
        "عند BMI مرتفع جداً يُفضّل موافقة طبية قبل زيادة الشدة (إرشادات السمنة).",
      ]),
    ],
    fatloss: [
      ex("مشي مقسّم", "مجموع 30–40 دقيقة على دفعات", "both", [
        "مثال: 10 دقائق صباح، ظهر، مساء.",
      ]),
      ex("حركة كرسي وظيفية", "3×6–8", "both", ["جلوس وقيام بمساعدة."]),
      ex("تحريك الذراعين بمطاط خفيف", "3×10", "both", ["من الجلوس."]),
      ex("سباحة أو مشي في الماء إن أمكن", "15–20 دقيقة", "both", [
        "أقل ضغط على الركبتين والظهر.",
      ]),
      ex("إطالة لطيفة", "5–8 دقائق", "both", ["بدون ألم."]),
      ex("لا قفز / لا جري / لا أوزان ثقيلة الآن", "قاعدة أمان", "both", [
        "الهدف الالتزام الآمن ثم التدرّج بعد انخفاض الوزن.",
      ]),
    ],
  },
};

function getDailyExercises(goal, tier) {
  if (goal === "muscle") return muscleDailyExtras;
  const pack = exercisesByTier[tier] || exercisesByTier.light;
  return pack[goal] || pack.lose;
}

/** تقدير أيام الوصول للوزن المثالي بمعدل آمن ≈0.5–1 كغ/أسبوع (إرشادات صحية شائعة) */
function estimateDaysToIdeal({ weight, ideal, tdee, calories, goal }) {
  const diff = Math.round((weight - ideal) * 10) / 10;

  if (goal === "muscle") {
    if (diff >= -1) {
      return {
        kind: "ok",
        text: "وزنك قريب من المثالي أو أعلى — ركّز على البناء والقوة مو السرعة.",
      };
    }
    const toGain = Math.abs(diff);
    const kgPerWeek = 0.25;
    const weeks = Math.ceil(toGain / kgPerWeek);
    const days = weeks * 7;
    return {
      kind: "gain",
      days,
      weeks,
      rate: kgPerWeek,
      amount: toGain,
      text: `تقريباً ${days} يوم (نحو ${weeks} أسبوع) لزيادة ~${toGain} كغ ببناء تدريجي (~${kgPerWeek} كغ/أسبوع).`,
    };
  }

  if (diff <= 1) {
    return {
      kind: "ok",
      text: "أنت قريب جداً من وزنك المثالي — حافظ على الروتين.",
    };
  }

  const deficit = Math.max(300, tdee - calories);
  let kgPerWeek = (deficit * 7) / 7700;
  kgPerWeek = Math.min(1, Math.max(0.45, kgPerWeek));
  const weeks = Math.ceil(diff / kgPerWeek);
  const days = weeks * 7;
  const minDays = Math.ceil((diff / 1) * 7);
  const maxDays = Math.ceil((diff / 0.5) * 7);

  return {
    kind: "lose",
    days,
    weeks,
    rate: Math.round(kgPerWeek * 100) / 100,
    amount: diff,
    minDays,
    maxDays,
    text: `إذا التزمت بالأكل والتمارين: نحو ${days} يوم (≈${weeks} أسبوع) لنقص ~${diff} كغ بمعدل آمن ≈${Math.round(kgPerWeek * 100) / 100} كغ/أسبوع. النطاق الواقعي غالباً ${minDays}–${maxDays} يوم.`,
  };
}

const fatLossGuide = [
  { title: "1) العجز الحراري", text: "تنقص الدهون لما تصرف أكثر مما تأكل. ابدأ بنقص بسيط (حوالي 400 سعرة) واستمر أسابيع." },
  { title: "2) الأكل الذكي", text: "أكثر من خضار وبروتين (دجاج، سمك، بيض، زبادي). قلل العصائر، الحلويات، والأكل المقلي." },
  { title: "3) الحركة اليومية", text: "زد خطواتك، وامشِ بعد الوجبات. الكارديو يساعد والقوة تحمي عضلك." },
  { title: "4) لا تقطع الكارب تماماً", text: "خلّ كارب معقول حول التمرين عشان طاقتك ما تنهار." },
  { title: "5) الصبر", text: "هدف واقعي حسب الإرشادات: حوالي 0.5–1 كغ في الأسبوع. الأسرع من كذا غالباً ما يثبت." },
];

function filterByPlace(items, place) {
  if (place === "both") return items;
  return items.filter((item) => item.place === place || item.place === "both");
}

/**
 * الوزن الصحي حسب منظمة الصحة العالمية ووزارات الصحة (مثل وزارة الصحة السعودية):
 * النطاق الطبيعي BMI من 18.5 إلى 24.9
 * والهدف الشائع داخل النطاق ≈ BMI 22
 * الوحدة دائماً كيلوغرام — والحساب يعتمد على الطول وليس الوزن الحالي.
 */
function healthyWeightFromHeight(heightCm) {
  const m = heightCm / 100;
  const m2 = m * m;
  const min = Math.round(18.5 * m2 * 10) / 10;
  const max = Math.round(24.9 * m2 * 10) / 10;
  const ideal = Math.round(22 * m2 * 10) / 10;
  return { min, max, ideal, unit: "kg" };
}

function idealWeightKg(heightCm) {
  return healthyWeightFromHeight(heightCm).ideal;
}

function bmi(weight, heightCm) {
  const m = heightCm / 100;
  return weight / (m * m);
}

function bmiLabel(value) {
  if (value < 18.5) return t("thin");
  if (value < 25) return t("healthy");
  if (value < 30) return t("overweight");
  return t("obese");
}

function bmrMifflin({ gender, weight, height, age }) {
  const base = 10 * weight + 6.25 * height - 5 * age;
  return gender === "female" ? base - 161 : base + 5;
}

function targetCalories(tdee, goal) {
  if (goal === "lose") return Math.round(tdee - 450);
  if (goal === "fatloss") return Math.round(tdee - 400);
  if (goal === "muscle") return Math.round(tdee + 250);
  return Math.round(tdee);
}

function buildDiet(calories, goal, dietMode) {
  let proteinRatio = 0.3;
  let carbRatio = 0.4;
  let fatRatio = 0.3;

  if (goal === "fatloss") {
    proteinRatio = 0.35;
    carbRatio = 0.35;
    fatRatio = 0.3;
  } else if (goal === "muscle") {
    proteinRatio = 0.3;
    carbRatio = 0.45;
    fatRatio = 0.25;
  }

  if (dietMode === "tayibat") {
    proteinRatio = 0.3;
    carbRatio = 0.4;
    fatRatio = 0.3;
  } else if (dietMode === "lowcarb") {
    proteinRatio = 0.35;
    carbRatio = 0.2;
    fatRatio = 0.45;
  } else if (dietMode === "vegetarian") {
    proteinRatio = 0.28;
    carbRatio = 0.45;
    fatRatio = 0.27;
  } else if (dietMode === "lactose") {
    proteinRatio = 0.32;
    carbRatio = 0.4;
    fatRatio = 0.28;
  }

  const protein = Math.round((calories * proteinRatio) / 4);
  const carbs = Math.round((calories * carbRatio) / 4);
  const fat = Math.round((calories * fatRatio) / 9);

  const mealPlans = {
    normal: {
      lose: {
        breakfast: "بيضتين مسلوقتين + خبز أسمر + خيار وطماطم + شاي أخضر",
        snack: "تفاحة أو زبادي يوناني قليل الدسم",
        lunch: "صدر دجاج أو سمك مشوي + سلطة خضار + نصف كوب أرز بسمتي",
        dinner: "شوربة خضار + زبادي + كمية بروتين خفيفة (تونة/بيض)",
        water: "اشرب 2.5–3 لتر ماء على مدار اليوم",
      },
      fatloss: {
        breakfast: "بياض بيض + بيضة كاملة + خضار + شريحة خبز أسمر",
        snack: "زبادي يوناني + حفنة توت أو تفاحة",
        lunch: "سمك مشوي أو دجاج + سلطة كبيرة جداً + ربع إلى نصف كوب أرز",
        dinner: "لحم قليل الدهن أو تونة + خضار مطبوخة بدون قلي",
        water: "اشرب ماء قبل كل وجبة وتجنّب المشروبات السكرية",
      },
      muscle: {
        breakfast: "شوفان بالحليب + موز + بيضتين + ملعقة زبدة فول سوداني",
        snack: "زبادي + موز أو حفنة مكسرات + تمرتين",
        lunch: "أرز بسمتي + صدر دجاج مشوي + سلطة + زيت زيتون",
        dinner: "بطاطا حلوة مشوية أو أرز + لحم/سمك + خضار + لبن",
        water: "اشرب ماء كويس ولا تفوّت وجبة بعد التمرين فيها بروتين",
      },
    },
    tayibat: {
      lose: {
        breakfast: "أرز أبيض مطبوخ جيداً + تميرات + ملعقة عسل نحل + ماء",
        snack: "موزة ناضجة أو تفاح مقشر + حفنة تمر باعتدال",
        lunch: "لحم أحمر مشوي ببساطة أو سمك بحري مشوي + بطاطس مسلوقة + كوسا مطبوخة بزيت زيتون",
        dinner: "أرز بسمتي خفيف + سمك مشوي + بطاطا حلوة مشوية أو خضار مطبوخة",
        water: "اشرب ماء عند الجوع والعطش — وتجنّب الغازيات والعصائر الطازجة بكثرة (حسب نظام الطيبات)",
      },
      fatloss: {
        breakfast: "بطاطس مسلوقة بزيت زيتون خفيف + تمرات + شاي خفيف",
        snack: "عسل نحل على ملعقة صغيرة أو 2–3 تمرات فقط",
        lunch: "سمك بحري مشوي + أرز مطبوخ جيداً + جزر أو قرع مطبوخ",
        dinner: "لحم أحمر قليل الكمية مشوي + بطاطس مهروسة بزبدة طبيعية خفيفة + كوسا مطبوخة",
        water: "ماء أساس الشراب — كل عند الجوع الحقيقي وتوقّف قبل الشبع (مبدأ الطيبات)",
      },
      muscle: {
        breakfast: "طبق أرز أبيض وافٍ + تمر وعسل + زيت زيتون ملعقة",
        snack: "تمر + موز ناضج باعتدال",
        lunch: "لحم أحمر مشوي بكمية مناسبة + أرز + بطاطس مشوية + خضار مطبوخة",
        dinner: "سمك بحري مشوي + أرز بسمتي + بطاطا حلوة + سمن بلدي خفيف جداً",
        water: "ماء كافٍ — بدون حليب/زبادي/بيض/دجاج حسب قوائم الطيبات الرسمية",
      },
    },
    vegetarian: {
      lose: {
        breakfast: "شوفان بنباتي/ماء + موز + بذور شيا أو كتان + شاي",
        snack: "تفاحة + حفنة لوز أو حمّص مسلوق قليل",
        lunch: "عدس أو فول مطبوخ + سلطة كبيرة + أرز بني أو برغل + زيت زيتون",
        dinner: "خضار مشوية + بيضتين أو جبن قليل الدسم + خبز أسمر شريحة",
        water: "اشرب ماء جيداً وادعم البروتين من البقول والبيض والألبان النباتية إن احتجت",
      },
      fatloss: {
        breakfast: "زبادي يوناني أو نباتي + توت + ملعقة بذور",
        snack: "خيار وجزر + حفنة مكسرات نيئة",
        lunch: "سلطة كبيرة + حمص أو فول + كينوا أو نصف كوب أرز",
        dinner: "شوربة عدس خفيفة + سلطة + بيضة مسلوقة",
        water: "ركز على الخضار والبقول — قلل المقليات والجبن الثقيل",
      },
      muscle: {
        breakfast: "شوفان بالحليب (أو نباتي) + زبدة فول سوداني + موز + بيضتين",
        snack: "زبادي + تمر أو مكسرات + موزة",
        lunch: "أرز + عدس/فول بكمية وافرة + سلطة + طحينة خفيفة",
        dinner: "بطاطا حلوة + بيض أو جبن قريش + خضار مطبوخة + لبن",
        water: "وزّع بروتين نباتي/بيض على الوجبات لدعم البناء العضلي",
      },
    },
    lowcarb: {
      lose: {
        breakfast: "بيضتين + أفوكادو أو زيت زيتون + خضار ورقية — بدون خبز",
        snack: "حفنة مكسرات أو جبنة قليلة أو خيار",
        lunch: "صدر دجاج أو سمك مشوي + سلطة كبيرة جداً بزيت زيتون (بدون أرز/بطاطس)",
        dinner: "لحم قليل الدهن أو تونة + خضار مطبوخة بالبخار أو مشوية",
        water: "قلل الخبز والأرز والمعكرونة والسكر — زِد البروتين والخضار",
      },
      fatloss: {
        breakfast: "عجة خضار ببيضتين + شاي بدون سكر",
        snack: "زبادي يوناني كامل أو حفنة لوز",
        lunch: "سمك مشوي + سلطة خضراء كبيرة + زيت زيتون وليمون",
        dinner: "لحم مشوي + بروكلي/كوسا/فطر مطبوخ — بدون نشويات ثقيلة",
        water: "اشرب ماء كويس وتجنّب العصائر والحلويات",
      },
      muscle: {
        breakfast: "3 بيضات + خضار + أفوكادو أو زبدة فول سوداني (بدون شوفان كثير)",
        snack: "زبادي يوناني + مكسرات",
        lunch: "صدر دجاج كبير + سلطة كبيرة + ملعقة زيت زيتون (أرز قليل جداً إن احتجت طاقة)",
        dinner: "لحم/سمك + خضار كثيرة + جبن قليل إن ناسبك",
        water: "بروتين عالي وكارب منخفض — إن تمرنت بقوة أضف كارب بسيط بعد التمرين فقط",
      },
    },
    lactose: {
      lose: {
        breakfast: "بيضتين + خبز أسمر + خيار وطماطم + شاي (بدون حليب)",
        snack: "تفاحة أو موز أو حفنة مكسرات — بدون زبادي تقليدي",
        lunch: "دجاج أو سمك مشوي + سلطة + نصف كوب أرز (بدون جبن/قشطة)",
        dinner: "شوربة خضار + تونة أو بيض + خضار — بدائل خالية من اللاكتوز إن احتجت",
        water: "تجنّب الحليب والزبادي والجبن العادي — استخدم بدائل دون لاكتوز أو نباتية",
      },
      fatloss: {
        breakfast: "شوفان بماء أو حليب لوز/شوفان دون لاكتوز + فواكه",
        snack: "فاكهة طازجة أو مكسرات",
        lunch: "سمك مشوي + سلطة كبيرة + ربع كوب أرز",
        dinner: "لحم قليل الدهن + خضار مطبوخة بدون قشطة أو جبن",
        water: "اقرأ الملصقات: كثير من الصلصات والمخبوزات فيها حليب مخفي",
      },
      muscle: {
        breakfast: "شوفان بحليب خالٍ من اللاكتوز + موز + بيضتين + زبدة فول سوداني",
        snack: "بروتين دون لاكتوز أو تونة + فواكه + مكسرات",
        lunch: "أرز + دجاج مشوي + سلطة بزيت زيتون (بدون جبن)",
        dinner: "بطاطا أو أرز + سمك/لحم + خضار + لبن خالٍ من اللاكتوز إن توفر",
        water: "بعد التمرين: بروتين دون لاكتوز أو بيض/لحم بدل الحليب العادي",
      },
    },
  };

  const source = mealPlans[dietMode] || mealPlans.normal;
  const m = source[goal] || source.lose;

  return {
    macros: { protein, carbs, fat },
    meals: [
      { titleKey: "breakfast", text: m.breakfast },
      { titleKey: "snack", text: m.snack },
      { titleKey: "lunch", text: m.lunch },
      { titleKey: "dinner", text: m.dinner },
      { titleKey: "water", text: m.water },
    ],
  };
}

function loadState() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || null;
  } catch {
    return null;
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function ensureFreshCycle(state) {
  if (!state) return null;
  const now = Date.now();
  if (!state.cycleStart || now - state.cycleStart >= DAY_MS) {
    state.cycleStart = now;
    state.checks = {};
    saveState(state);
  }
  return state;
}

function formatRemaining(ms) {
  const total = Math.max(0, ms);
  const h = Math.floor(total / 3600000);
  const m = Math.floor((total % 3600000) / 60000);
  return `${h}س ${m}د`;
}

function taskHtml(id, title, text, checked) {
  return `
    <label class="task">
      <input type="checkbox" data-task-id="${id}" ${checked ? "checked" : ""} />
      <span class="task__check" aria-hidden="true"></span>
      <span class="task__text">
        <strong>${title}</strong>
        <p>${text}</p>
      </span>
    </label>
  `;
}

function exerciseTaskHtml(id, item, checked) {
  const howToAttr = encodeURIComponent(JSON.stringify(item.howTo || []));
  const safeName = item.name.replace(/"/g, "&quot;");
  return `
    <div class="task task--exercise">
      <input type="checkbox" id="${id}" data-task-id="${id}" ${checked ? "checked" : ""} />
      <label class="task__check" for="${id}" aria-hidden="true"></label>
      <label class="task__text" for="${id}">
        <strong>${item.name}</strong>
        <p>${item.detail}</p>
        <span class="place-tag">${placeTag(item.place)}</span>
      </label>
      <button
        type="button"
        class="task__help"
        data-howto-title="${safeName}"
        data-howto-place="${placeTag(item.place)}"
        data-howto-steps="${howToAttr}"
        aria-label="${t("howExercise")}"
        title="${t("howExercise")}"
      >؟</button>
    </div>
  `;
}

function openHowToModal(title, place, steps) {
  document.getElementById("howToTitle").textContent = title;
  document.getElementById("howToPlace").textContent = place;
  document.getElementById("howToSteps").innerHTML = steps
    .map((s) => `<li>${s}</li>`)
    .join("");
  document.getElementById("howToModal").classList.remove("hidden");
}

function closeHowToModal() {
  document.getElementById("howToModal").classList.add("hidden");
}

function bindHowToButtons() {
  document.querySelectorAll("[data-howto-steps]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const steps = JSON.parse(decodeURIComponent(btn.dataset.howtoSteps));
      openHowToModal(btn.dataset.howtoTitle, btn.dataset.howtoPlace, steps);
    });
  });
}

function updateProgressUI(state) {
  const boxes = document.querySelectorAll("input[data-task-id]");
  const total = boxes.length;
  const done = [...boxes].filter((b) => b.checked).length;
  const pct = total ? Math.round((done / total) * 100) : 0;

  document.getElementById("dayProgressFill").style.width = `${pct}%`;
  document.getElementById("dayProgressText").textContent = `${done} / ${total} ${t("completed")}`;

  const left = DAY_MS - (Date.now() - state.cycleStart);
  document.getElementById("dayCountdown").textContent = `${t("renewAfter")} ${formatRemaining(left)}`;
}

function bindTaskChecks(state) {
  document.querySelectorAll("input[data-task-id]").forEach((input) => {
    input.addEventListener("change", () => {
      const fresh = ensureFreshCycle(loadState()) || state;
      fresh.checks = fresh.checks || {};
      fresh.checks[input.dataset.taskId] = input.checked;
      saveState(fresh);
      updateProgressUI(fresh);
    });
  });
}

function renderPlan(state) {
  const { plan } = state;
  if (!plan) return;

  const checks = state.checks || {};

  document.getElementById("stats").innerHTML = `
    <div class="stat">
      <span class="stat__label">${t("idealWeight")}</span>
      <span class="stat__value">${plan.ideal} ${t("kg")}</span>
      <span class="stat__note">${plan.diffText}</span>
    </div>
    <div class="stat">
      <span class="stat__label">النطاق الصحي</span>
      <span class="stat__value stat__value--sm">${plan.healthyMin}–${plan.healthyMax} ${t("kg")}</span>
      <span class="stat__note">حسب طولك · BMI 18.5–24.9 (WHO / وزارات الصحة)</span>
    </div>
    <div class="stat">
      <span class="stat__label">${t("bmi")}</span>
      <span class="stat__value">${plan.bmi}</span>
      <span class="stat__note">${plan.bmiText}</span>
    </div>
    <div class="stat">
      <span class="stat__label">${t("calories")}</span>
      <span class="stat__value">${plan.calories}</span>
      <span class="stat__note">${t("byGoal")}</span>
    </div>
    <div class="stat stat--wide">
      <span class="stat__label">الوصول للوزن المثالي</span>
      <span class="stat__value stat__value--sm">${
        plan.timeline && plan.timeline.days
          ? `${plan.timeline.days} يوم`
          : "—"
      }</span>
      <span class="stat__note">${plan.timeline ? plan.timeline.text : ""}</span>
    </div>
    <p class="kcal-banner stat-explain">الوزن المثالي بالـ <strong>كيلوغرام</strong> ويُحسب من <strong>طولك</strong> (مو من وزنك الحالي). مثال: وزنك 100 ${t("kg")} وطولك يحدد هل المثالي 65 أو 75 ${t("kg")}.</p>
  `;

  const diet = plan.diet;
  document.getElementById("dietBody").innerHTML = `
    <p class="kcal-banner">${t("kcalAbout")} ${plan.calories} ${t("kcalDay")} — ${t("protein")} ${diet.macros.protein}g · ${t("carbs")} ${diet.macros.carbs}g · ${t("fat")} ${diet.macros.fat}g</p>
    ${diet.meals
      .map((m, i) =>
        taskHtml(
          `diet-${i}`,
          m.titleKey ? t(m.titleKey) : m.title,
          m.text,
          !!checks[`diet-${i}`]
        )
      )
      .join("")}
  `;

  const workoutTitle = document.getElementById("workoutTitle");
  const exercises = plan.exercises || [];
  const placeText =
    plan.place === "home"
      ? t("placeHome")
      : plan.place === "gym"
        ? t("placeGym")
        : t("placeBoth");

  const baseTitle =
    plan.goal === "fatloss"
      ? t("workoutFat")
      : plan.goal === "muscle"
        ? t("workoutMuscle")
        : t("workoutLose");
  const tierNote = plan.tierLabel ? ` · ${plan.tierLabel}` : "";
  workoutTitle.textContent = `${baseTitle} (${placeText}${tierNote})`;

  document.getElementById("workoutBody").innerHTML =
    `<p class="kcal-banner">تمارين مخصّصة حسب وزنك ومؤشر كتلة الجسم — مو نفس الخطة لكل الأوزان.</p>` +
    exercises
      .map((x, i) => exerciseTaskHtml(`ex-${i}`, x, !!checks[`ex-${i}`]))
      .join("");

  const musclePanel = document.getElementById("musclePanel");
  if (plan.musclePlan) {
    document.getElementById("muscleTitle").textContent = plan.musclePlan.title;
    document.getElementById("muscleBody").innerHTML = plan.musclePlan.items
      .map((x, i) => exerciseTaskHtml(`muscle-${i}`, x, !!checks[`muscle-${i}`]))
      .join("");
    musclePanel.classList.remove("hidden");
  } else {
    musclePanel.classList.add("hidden");
    document.getElementById("muscleBody").innerHTML = "";
  }

  const guidePanel = document.getElementById("guidePanel");
  if (plan.goal === "fatloss") {
    document.getElementById("guideTitle").textContent = t("howFat");
    document.getElementById("guideBody").innerHTML = fatLossGuide
      .map((g) => `<div class="guide-item"><strong>${g.title}</strong><p>${g.text}</p></div>`)
      .join("");
    guidePanel.classList.remove("hidden");
  } else {
    guidePanel.classList.add("hidden");
    document.getElementById("guideBody").innerHTML = "";
  }

  document.getElementById("results").classList.remove("hidden");
  bindTaskChecks(state);
  bindHowToButtons();
  updateProgressUI(state);
}

function fillForm(form) {
  if (!form) return;
  document.getElementById("gender").value = form.gender;
  document.getElementById("age").value = form.age;
  document.getElementById("height").value = form.height;
  document.getElementById("weight").value = form.weight;
  document.getElementById("activity").value = form.activity;
  document.getElementById("goal").value = form.goal;
  document.getElementById("dietMode").value = form.dietMode || "normal";
  document.getElementById("place").value = form.place || "both";
  syncMuscleBox();
  syncTayibatInfoBtn();
  if (form.muscle) {
    const radio = document.querySelector(`input[name="muscle"][value="${form.muscle}"]`);
    if (radio) radio.checked = true;
  }
}

function createPlanFromForm() {
  const gender = document.getElementById("gender").value;
  const age = Number(document.getElementById("age").value);
  const height = Number(document.getElementById("height").value);
  const weight = Number(document.getElementById("weight").value);
  const activity = Number(document.getElementById("activity").value);
  const goal = document.getElementById("goal").value;
  const dietMode = document.getElementById("dietMode").value;
  const place = document.getElementById("place").value;
  const muscleInput = document.querySelector('input[name="muscle"]:checked');
  const muscle = muscleInput ? muscleInput.value : null;

  if (goal === "muscle" && !muscle) {
    alert(t("pickMuscle"));
    muscleBox.scrollIntoView({ behavior: "smooth", block: "center" });
    return null;
  }

  const healthy = healthyWeightFromHeight(height);
  const ideal = healthy.ideal;
  const currentBmi = bmi(weight, height);
  const idealDiff = Math.round((weight - ideal) * 10) / 10;
  const bmr = bmrMifflin({ gender, weight, height, age });
  const tdee = bmr * activity;
  const calories = Math.max(1200, targetCalories(tdee, goal));
  const diet = buildDiet(calories, goal, dietMode);
  const tier = weightTier(currentBmi, weight);

  const diffText =
    idealDiff > 1
      ? `${t("aboveIdeal")} ${idealDiff} ${t("kg")}`
      : idealDiff < -1
        ? `${t("belowIdeal")} ${Math.abs(idealDiff)} ${t("kg")}`
        : t("nearIdeal");

  const exercises = filterByPlace(getDailyExercises(goal, tier), place);
  const timeline = estimateDaysToIdeal({
    weight,
    ideal,
    tdee,
    calories,
    goal,
  });

  let musclePlan = null;
  if (goal === "muscle" && muscle && musclePlans[muscle]) {
    const src = musclePlans[muscle];
    musclePlan = {
      title: src.title,
      items: filterByPlace(src.items, place),
    };
  }

  return {
    form: { gender, age, height, weight, activity, goal, muscle, place, dietMode },
    plan: {
      goal,
      place,
      dietMode,
      tier,
      tierLabel: tierLabel(tier),
      ideal,
      healthyMin: healthy.min,
      healthyMax: healthy.max,
      diffText,
      bmi: currentBmi.toFixed(1),
      bmiText: bmiLabel(currentBmi),
      calories,
      diet,
      exercises,
      musclePlan,
      timeline,
    },
  };
}

const goalSelect = document.getElementById("goal");
const muscleBox = document.getElementById("muscleBox");

function syncMuscleBox() {
  const isMuscle = goalSelect.value === "muscle";
  muscleBox.classList.toggle("hidden", !isMuscle);
  if (!isMuscle) {
    document.querySelectorAll('input[name="muscle"]').forEach((el) => {
      el.checked = false;
    });
  }
}

function syncTayibatInfoBtn() {
  const btn = document.getElementById("tayibatInfoBtn");
  const isTayibat = document.getElementById("dietMode").value === "tayibat";
  btn.classList.toggle("hidden", !isTayibat);
  if (!isTayibat) closeTayibatModal();
}

goalSelect.addEventListener("change", syncMuscleBox);
document.getElementById("dietMode").addEventListener("change", syncTayibatInfoBtn);
syncMuscleBox();
syncTayibatInfoBtn();

document.getElementById("howToModal").addEventListener("click", (e) => {
  if (e.target.matches("[data-close-modal]")) closeHowToModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeHowToModal();
    closeTayibatModal();
  }
});

document.getElementById("planForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const built = createPlanFromForm();
  if (!built) return;

  const prev = ensureFreshCycle(loadState());
  const state = {
    cycleStart: prev && prev.plan ? prev.cycleStart : Date.now(),
    checks: {},
    form: built.form,
    plan: built.plan,
  };

  if (
    !prev ||
    !prev.form ||
    prev.form.goal !== built.form.goal ||
    prev.form.muscle !== built.form.muscle ||
    prev.form.place !== built.form.place ||
    prev.form.dietMode !== built.form.dietMode ||
    prev.form.weight !== built.form.weight ||
    prev.form.height !== built.form.height
  ) {
    state.cycleStart = Date.now();
    state.checks = {};
  } else {
    state.checks = prev.checks || {};
    state.cycleStart = prev.cycleStart || Date.now();
  }

  saveState(state);
  showStep("results");
  renderPlan(state);
  document.getElementById("results").scrollIntoView({ behavior: "smooth", block: "start" });
});

function showStep(step) {
  const hero = document.querySelector(".hero");
  const calc = document.getElementById("calc");
  const results = document.getElementById("results");
  const scan = document.getElementById("scanSection");
  const navCalc = document.getElementById("navCalc");
  const navPlan = document.getElementById("navPlan");

  const hideScan = () => {
    scan.classList.add("hidden");
    scan.classList.remove("reveal");
  };
  const showScan = () => {
    scan.classList.remove("hidden");
    scan.classList.add("reveal");
  };

  if (step === "home") {
    hero.classList.remove("is-compact");
    calc.classList.add("hidden");
    calc.classList.remove("reveal");
    results.classList.add("hidden");
    results.classList.remove("reveal");
    hideScan();
    navCalc.classList.add("hidden");
    navPlan.classList.add("hidden");
    return;
  }

  if (step === "scan") {
    hero.classList.add("is-compact");
    calc.classList.add("hidden");
    results.classList.add("hidden");
    showScan();
    return;
  }

  if (step === "form") {
    hero.classList.add("is-compact");
    calc.classList.remove("hidden");
    calc.classList.add("reveal");
    results.classList.add("hidden");
    results.classList.remove("reveal");
    hideScan();
    navCalc.classList.remove("hidden");
    navPlan.classList.add("hidden");
    return;
  }

  hero.classList.add("is-compact");
  calc.classList.remove("hidden");
  calc.classList.add("reveal");
  results.classList.remove("hidden");
  results.classList.add("reveal");
  showScan();
  navCalc.classList.remove("hidden");
  navPlan.classList.remove("hidden");
}

function fillTayibatLists() {
  document.getElementById("tayibatAllowedList").innerHTML = TAYIBAT_ALLOWED.map(
    (x) => `<li>${x}</li>`
  ).join("");
  document.getElementById("tayibatForbiddenList").innerHTML = TAYIBAT_FORBIDDEN.map(
    (x) => `<li>${x}</li>`
  ).join("");
}

function openTayibatModal() {
  fillTayibatLists();
  document.getElementById("tayibatModal").classList.remove("hidden");
}

function closeTayibatModal() {
  document.getElementById("tayibatModal").classList.add("hidden");
}

function tickDayReset() {
  let state = loadState();
  if (!state || !state.plan) return;

  const before = state.cycleStart;
  state = ensureFreshCycle(state);
  if (state.cycleStart !== before) {
    renderPlan(state);
  } else {
    updateProgressUI(state);
  }
}

(function init() {
  applyLanguage(currentLang);

  document.getElementById("startBtn").addEventListener("click", () => {
    showStep("form");
    document.getElementById("calc").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  const openScan = (e) => {
    if (e) e.preventDefault();
    showStep("scan");
    document.getElementById("scanSection").scrollIntoView({ behavior: "smooth", block: "start" });
  };
  document.getElementById("scanHeroBtn").addEventListener("click", openScan);
  document.getElementById("navScan").addEventListener("click", openScan);

  if (typeof initCalorieScan === "function") initCalorieScan();

  document.getElementById("logoHome").addEventListener("click", (e) => {
    e.preventDefault();
    showStep("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  document.getElementById("tayibatInfoBtn").addEventListener("click", (e) => {
    e.preventDefault();
    openTayibatModal();
  });

  document.getElementById("tayibatModal").addEventListener("click", (e) => {
    if (e.target.matches("[data-close-tayibat]")) closeTayibatModal();
  });

  document.getElementById("langSelect").addEventListener("change", (e) => {
    applyLanguage(e.target.value);
    const state = ensureFreshCycle(loadState());
    if (state && state.plan && !document.getElementById("results").classList.contains("hidden")) {
      const p = state.plan;
      const idealDiff = Math.round((Number(state.form.weight) - p.ideal) * 10) / 10;
      p.diffText =
        idealDiff > 1
          ? `${t("aboveIdeal")} ${idealDiff} ${t("kg")}`
          : idealDiff < -1
            ? `${t("belowIdeal")} ${Math.abs(idealDiff)} ${t("kg")}`
            : t("nearIdeal");
      p.bmiText = bmiLabel(Number(p.bmi));
      saveState(state);
      renderPlan(state);
    }
  });

  showStep("home");

  const state = ensureFreshCycle(loadState());
  if (state && state.form) {
    fillForm(state.form);
  }

  setInterval(tickDayReset, 30000);
})();
