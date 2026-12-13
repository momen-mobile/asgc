// Work packages shown under /projects.
// Photo alt text is written per language; paths and dimensions are shared so the two
// locales can never drift apart.

import type { Locale, ProjectItem } from "@/types/site";

interface PhotoText {
  en: string;
  ar: string;
}

interface PackagePhoto extends PhotoText {
  file: string;
  width: number;
  height: number;
}

interface PackageText {
  title: string;
  category: string;
  summary: string;
  description: string;
}

interface VideoText {
  title: string;
  chipLabel: string;
  description: string;
  caption: string;
  playLabel: string;
  facts: { label: string; value: string }[];
}

/**
 * A clip that belongs to a package. The file and its poster sit next to the
 * photographs in `public/assets/projects/<slug>/`; the box keeps the file's own
 * ratio so the page does not move while it loads.
 */
interface PackageVideo {
  file: string;
  poster: string;
  width: number;
  height: number;
  en: VideoText;
  ar: VideoText;
}

interface PackageDef {
  slug: string;
  icon: ProjectItem["icon"];
  accentColor: string;
  photos: PackagePhoto[];
  video?: PackageVideo;
  en: PackageText;
  ar: PackageText;
}

const PACKAGES: PackageDef[] = [
  {
    slug: "electrical-switchgear",
    icon: "zap",
    accentColor: "from-ink-900 to-ink-950",
    photos: [
      {
        file: "01.jpg",
        width: 1440,
        height: 1080,
        en: "Row of low-voltage switchgear panels in a plant room",
        ar: "صف من لوحات التوزيع منخفض الجهد في غرفة المحطات",
      },
      {
        file: "02.jpg",
        width: 1080,
        height: 1440,
        en: "Top view inside a motor control centre with breakers and coloured busbars",
        ar: "منظر علوي داخل لوحة تحكم المحركات مع القواطع والقضبان الملوّنة",
      },
      {
        file: "03.jpg",
        width: 1440,
        height: 1080,
        en: "Three ABB air circuit breakers lined up during assembly",
        ar: "ثلاثة قواطع هوائية ABB مصفوفة أثناء التجميع",
      },
      {
        file: "04.jpg",
        width: 1080,
        height: 1440,
        en: "Copper busbars L1, L2 and L3 with bolted cable lugs",
        ar: "قضبان نحاسية L1 وL2 وL3 مع أطراف كابلات مربوطة",
      },
      {
        file: "05.jpg",
        width: 1080,
        height: 1440,
        en: "Copper busbar assembly with insulated supports and cables",
        ar: "تجميع قضبان نحاسية مع حوامل معزولة وكابلات",
      },
      {
        file: "06.jpg",
        width: 1440,
        height: 1080,
        en: "Close-up of copper busbars and colour-coded cables inside a panel",
        ar: "لقطة قريبة لقضبان نحاسية وكابلات مرمّزة بالألوان داخل لوحة",
      },
      {
        file: "07.jpg",
        width: 1080,
        height: 1440,
        en: "Masterpact air circuit breaker with its Micrologic trip unit",
        ar: "قاطع هوائي Masterpact مع وحدة الفصل Micrologic",
      },
      {
        file: "08.jpg",
        width: 1080,
        height: 1440,
        en: "Two air circuit breakers with busbars and covers",
        ar: "قاطعان هوائيان مع القضبان والأغطية",
      },
      {
        file: "09.jpg",
        width: 1080,
        height: 1440,
        en: "Low-voltage panel door with meter, phase lamps and pushbuttons",
        ar: "باب لوحة منخفضة الجهد مع عدّاد ومصابيح الأطوار وأزرار",
      },
      {
        file: "10.jpg",
        width: 1440,
        height: 1080,
        en: "Open draw-out breaker cassette with its red safety barrier",
        ar: "سلة قاطع سحب مفتوحة مع الحاجز الأحمر",
      },
      {
        file: "11.jpg",
        width: 1440,
        height: 1080,
        en: "Three air circuit breakers ready for installation",
        ar: "ثلاثة قواطع هوائية جاهزة للتركيب",
      },
      {
        file: "12.jpg",
        width: 1080,
        height: 1440,
        en: "Grey distribution cabinet standing in a tiled room",
        ar: "خزانة توزيع رمادية في غرفة مبلّطة",
      },
      {
        file: "13.jpg",
        width: 1440,
        height: 1080,
        en: "Outdoor switchgear cabinets under a steel canopy",
        ar: "خزائن توزيع خارجية تحت مظلة حديدية",
      },
      {
        file: "14.jpg",
        width: 1280,
        height: 720,
        en: "Technician repairing a circuit breaker on the floor",
        ar: "فني يصلح قاطعًا كهربائيًا على الأرض",
      },
      {
        file: "15.jpg",
        width: 1280,
        height: 960,
        en: "Rooftop photovoltaic arrays seen from above",
        ar: "مصفوفات طاقة شمسية على الأسطح من الأعلى",
      },
    ],
    en: {
      title: "Electrical switchgear and distribution",
      category: "MEP · Electrical",
      summary: "Low-voltage switchgear, air circuit breakers, busbars and distribution boards, assembled and installed on site.",
      description: "Panels, breakers and busbar assemblies photographed through assembly, testing and installation: the working end of the electrical scope, from the incoming air circuit breakers down to the distribution boards.",
    },
    ar: {
      title: "لوحات التوزيع والجهد المنخفض",
      category: "الأعمال الكهروميكانيكية · كهرباء",
      summary: "لوحات جهد منخفض وقواطع هوائية وقضبان نحاسية ولوحات توزيع، تُجمّع وتُركّب في الموقع.",
      description: "لوحات وقواطع وتجميعات قضبان نحاسية مصوّرة أثناء التجميع والاختبار والتركيب: قلب نطاق الأعمال الكهربائية، من القواطع الهوائية الرئيسية حتى لوحات التوزيع.",
    },
  },
  {
    slug: "control-automation",
    icon: "cpu",
    accentColor: "from-ink-900 to-ink-950",
    photos: [
      {
        file: "01.jpg",
        width: 1440,
        height: 1080,
        en: "Four variable frequency drives above a row of contactors",
        ar: "أربعة محوّلات تردد فوق صف من الكونتاكتورات",
      },
      {
        file: "02.jpg",
        width: 1440,
        height: 1080,
        en: "Contactor bank labelled K1 to K8 with its isolator",
        ar: "صف كونتاكتورات مرقّم من K1 إلى K8 مع قاطع العزل",
      },
      {
        file: "03.jpg",
        width: 1080,
        height: 1440,
        en: "Control panel interior with contactors, relays and a drive",
        ar: "داخل لوحة تحكم مع كونتاكتورات وريليهات ومحوّل تردد",
      },
      {
        file: "04.jpg",
        width: 1080,
        height: 1440,
        en: "Drives and contactors mounted on a busbar inside a panel",
        ar: "محوّلات تردد وكونتاكتورات مركّبة على قضيب داخل لوحة",
      },
      {
        file: "05.jpg",
        width: 1080,
        height: 1440,
        en: "Neat indicator lamp and relay wiring",
        ar: "توصيلات مرتبة لمصابيح البيان والريليهات",
      },
      {
        file: "06.jpg",
        width: 1080,
        height: 1440,
        en: "Panel wiring detail with terminal blocks and relays",
        ar: "تفصيل توصيلات اللوحة مع أطراف التوصيل والريليهات",
      },
      {
        file: "07.jpg",
        width: 960,
        height: 1280,
        en: "Panel door carrying a contactor bank and harness",
        ar: "باب لوحة يحمل صف كونتاكتورات وضفيرة أسلاك",
      },
      {
        file: "08.jpg",
        width: 1440,
        height: 1081,
        en: "Contactors and breakers inside an orange enclosure",
        ar: "كونتاكتورات وقواطع داخل صندوق برتقالي",
      },
      {
        file: "09.jpg",
        width: 1440,
        height: 1080,
        en: "Siemens S7-1200 controller with breakers in a control panel",
        ar: "متحكم Siemens S7-1200 مع قواطع داخل لوحة تحكم",
      },
      {
        file: "10.jpg",
        width: 1080,
        height: 1440,
        en: "Tall distribution cabinet open, showing contactor rows and terminal blocks",
        ar: "خزانة توزيع عالية مفتوحة تُظهر صفوف الكونتاكتورات وأطراف التوصيل",
      },
      {
        file: "11.jpg",
        width: 1440,
        height: 1080,
        en: "Rows of relays and contactors inside a control panel",
        ar: "صفوف من الريليهات والكونتاكتورات داخل لوحة تحكم",
      },
    ],
    en: {
      title: "Control and automation panels",
      category: "MEP · Control",
      summary: "Motor control centres, variable frequency drives, controllers and relay logic, wired, labelled and tested.",
      description: "The inside of a control panel is where the wiring discipline shows. These panels carry motor control, drives and relay logic, wired in numbered ferrules and dressed bundles rather than left loose.",
    },
    ar: {
      title: "لوحات التحكم والأتمتة",
      category: "الأعمال الكهروميكانيكية · تحكم",
      summary: "لوحات تحكم المحركات ومحوّلات التردد والمتحكمات ومنطق الريليهات، تُوصَّل وتُرقَّم وتُختبر.",
      description: "داخل لوحة التحكم يظهر انتظام التوصيل. هذه اللوحات تضم تحكم المحركات ومحوّلات التردد ومنطق الريليهات، بتوصيلات مرقّمة وضفائر أسلاك مرتبة لا متروكة.",
    },
  },
  {
    slug: "mechanical-power",
    icon: "cog",
    accentColor: "from-ink-900 to-ink-950",
    photos: [
      {
        file: "04.jpg",
        width: 1280,
        height: 960,
        en: "Three workers assembling a generator engine",
        ar: "ثلاثة عمال يجمّعون محرك مولد",
      },
      {
        file: "01.jpg",
        width: 1280,
        height: 960,
        en: "Two technicians servicing a generator set in a plant room",
        ar: "فنّيان يقومان بصيانة مولد كهربائي في غرفة المحطات",
      },
      {
        file: "02.jpg",
        width: 1280,
        height: 960,
        en: "Diesel generator set with exhaust ducting and scaffolding",
        ar: "مولد ديزل مع مجرى العادم والسقالات",
      },
      {
        file: "03.jpg",
        width: 1280,
        height: 960,
        en: "Technicians working on a large diesel engine with parts laid out",
        ar: "فنيون يعملون على محرك ديزل كبير مع أجزاء مفكوكة",
      },
      {
        file: "05.jpg",
        width: 960,
        height: 1280,
        en: "Workers tightening a fitting on a large engine head",
        ar: "عمال يشدّون وصلة على رأس محرك كبير",
      },
      {
        file: "06.jpg",
        width: 960,
        height: 1280,
        en: "Engine block with a technician on the platform and a chain hoist",
        ar: "جسم المحرك مع فني على المنصة ورافعة سلسلة",
      },
      {
        file: "07.jpg",
        width: 960,
        height: 1280,
        en: "Measuring a crankshaft journal with a micrometer",
        ar: "قياس عنق عمود المرفق بميكرومتر",
      },
      {
        file: "08.jpg",
        width: 720,
        height: 1280,
        en: "Generator control panels A and B with analogue meters",
        ar: "لوحتا تحكم المولد A وB مع عدادات تناظرية",
      },
    ],
    video: {
      file: "generator-service-576x864.mp4",
      poster: "generator-service-poster-480x720.jpg",
      width: 576,
      height: 864,
      en: {
        title: "Carpella generator servicing, on site",
        chipLabel: "Video",
        description:
          "Covers off on a large Carpella generator set in the plant room, with two fitters working from the service platform. Filmed during the job, not set up for the camera.",
        caption:
          "Carpella generator maintenance inside a water treatment plant in Saudi Arabia, filmed on site in August 2026.",
        playLabel: "Play the Carpella generator maintenance clip",
        facts: [
          { label: "Scope", value: "Carpella generator set servicing" },
          { label: "Site", value: "Water treatment plant, Saudi Arabia" },
          { label: "Recorded", value: "25 August 2026" },
        ],
      },
      ar: {
        title: "صيانة مولد Carpella في الموقع",
        chipLabel: "فيديو",
        description:
          "الأغطية مفكوكة على مولد Carpella كبير داخل غرفة المحطات، وفنّيان يعملان من منصة الخدمة. مصوّر أثناء العمل، لا مُرتّب للكاميرا.",
        caption:
          "صيانة مولد Carpella داخل محطة معالجة مياه في المملكة العربية السعودية، مصوّرة في الموقع في أغسطس 2026.",
        playLabel: "تشغيل مقطع صيانة مولد Carpella",
        facts: [
          { label: "نطاق العمل", value: "صيانة مولد Carpella" },
          { label: "الموقع", value: "محطة معالجة مياه، المملكة العربية السعودية" },
          { label: "تاريخ التصوير", value: "25 أغسطس 2026" },
        ],
      },
    },
    en: {
      title: "Mechanical works and power generation",
      category: "Mechanical · Power",
      summary: "Generator sets, engines and plant-room installations, from assembly and alignment through to servicing.",
      description: "Generator work, photographed where it happens: in the plant room, on the engine, with the parts laid out and the measuring tools in hand.",
    },
    ar: {
      title: "الأعمال الميكانيكية وتوليد الطاقة",
      category: "ميكانيكا · طاقة",
      summary: "مولدات ومحركات وتركيبات غرف المحطات، من التجميع والاستقامة حتى الصيانة.",
      description: "أعمال المولدات مصوّرة في مكانها: داخل غرفة المحطات، على المحرك، والأجزاء مفكوكة وأدوات القياس في اليد.",
    },
  },
  {
    slug: "drainage-infrastructure",
    icon: "anchor",
    accentColor: "from-ink-900 to-ink-950",
    photos: [
      {
        file: "03.jpg",
        width: 1080,
        height: 1440,
        en: "Channel with grating panels laid alongside and a road behind",
        ar: "قناة مع ألواح مشابك مصفوفة بجانبها وطريق خلفها",
      },
      {
        file: "01.jpg",
        width: 1080,
        height: 1440,
        en: "Linear drainage channel being built beside a kerb, with duct pipes",
        ar: "قناة صرف خطية قيد التنفيذ بجانب الرصيف مع مواسير",
      },
      {
        file: "02.jpg",
        width: 810,
        height: 1440,
        en: "Long lined channel with stacked grating frames and a worker",
        ar: "قناة مبطّنة طويلة مع إطارات مشابك مكوّمة وعامل",
      },
      {
        file: "04.jpg",
        width: 1080,
        height: 1440,
        en: "Grating being installed on a geotextile-lined channel",
        ar: "تركيب المشابك على قناة مبطّنة بالجيوتكستايل",
      },
      {
        file: "05.jpg",
        width: 810,
        height: 1440,
        en: "Slotted grating bedded in mortar inside a channel",
        ar: "مشبك مشقوق مثبّت بالمونة داخل قناة",
      },
      {
        file: "06.jpg",
        width: 1080,
        height: 1440,
        en: "Roadside drainage channel under construction with a worker",
        ar: "قناة صرف على جانب الطريق قيد التنفيذ مع عامل",
      },
      {
        file: "07.jpg",
        width: 810,
        height: 1440,
        en: "Worker in hi-vis inside a lined channel with a pipe clamp",
        ar: "عامل بسترة عاكسة داخل قناة مبطّنة مع مشبك ماسورة",
      },
      {
        file: "08.jpg",
        width: 810,
        height: 1440,
        en: "Hand pouring grout into a channel between formwork",
        ar: "صبّ المونة يدويًا في قناة بين الشدّات الخشبية",
      },
      {
        file: "09.jpg",
        width: 810,
        height: 1440,
        en: "Pouring grout into channel formwork",
        ar: "صبّ المونة في شدّة القناة",
      },
      {
        file: "10.jpg",
        width: 810,
        height: 1440,
        en: "Concrete channel lined with membrane and standing water",
        ar: "قناة خرسانية مبطّنة بالغشاء مع مياه راكدة",
      },
      {
        file: "11.jpg",
        width: 810,
        height: 1440,
        en: "Concrete channel with membrane lining and gravel",
        ar: "قناة خرسانية مع تبطين غشائي وحصى",
      },
      {
        file: "12.jpg",
        width: 1080,
        height: 1440,
        en: "Grating run along the base of a wall with a pipe",
        ar: "امتداد مشابك على أساس جدار مع ماسورة",
      },
      {
        file: "13.jpg",
        width: 810,
        height: 1440,
        en: "Worker laying PVC pipes in a lined trench",
        ar: "عامل يمدّ مواسير PVC في خندق مبطّن",
      },
      {
        file: "14.jpg",
        width: 810,
        height: 1440,
        en: "Finished concrete channel lining next to a pipe",
        ar: "تبطين قناة خرسانية منتهٍ بجانب ماسورة",
      },
      {
        file: "15.jpg",
        width: 810,
        height: 1440,
        en: "Slotted grating over a channel with a pipe and wet mortar",
        ar: "مشبك مشقوق فوق قناة مع ماسورة ومونة طازجة",
      },
    ],
    en: {
      title: "Drainage and civil infrastructure",
      category: "Civil · Drainage",
      summary: "Linear drainage channels, grating runs and buried pipework built around kerbs, roads and buildings.",
      description: "Surface water work in sequence: excavation and membrane lining, formwork and grout, then the grating run bedded along the kerb. Photographed as built, not after the site was tidied.",
    },
    ar: {
      title: "الصرف والبنية التحتية",
      category: "أعمال مدنية · صرف",
      summary: "قنوات صرف خطية وامتدادات مشابك ومواسير مدفونة حول الأرصفة والطرق والمباني.",
      description: "أعمال تصريف المياه السطحية بالتتابع: الحفر والتبطين بالغشاء، ثم الشدّات والمونة، ثم امتداد المشابك على الرصيف. مصوّرة كما نُفّذت، لا بعد ترتيب الموقع.",
    },
  },
  {
    slug: "landscaping",
    icon: "leaf",
    accentColor: "from-ink-900 to-ink-950",
    photos: [
      {
        file: "01.jpg",
        width: 1440,
        height: 1080,
        en: "Finished lawn, pool and paved terrace at a villa",
        ar: "مسطح أخضر وحوض سباحة وتراس مبلّط في فيلا",
      },
      {
        file: "02.jpg",
        width: 1440,
        height: 1080,
        en: "Finished lawn with a slab path and hedge",
        ar: "مسطح أخضر منتهٍ مع ممر بلاط وسياج نباتي",
      },
      {
        file: "03.jpg",
        width: 801,
        height: 1440,
        en: "Garden with hedge, flower border, lawn and loungers",
        ar: "حديقة مع سياج نباتي وأحواض زهور ومسطح أخضر وكراسي استلقاء",
      },
      {
        file: "04.jpg",
        width: 960,
        height: 1280,
        en: "Garden overview with slab path, pebble borders and bollard lights",
        ar: "منظر عام للحديقة مع ممر بلاط وحدود حصى وإضاءة أرضية",
      },
      {
        file: "05.jpg",
        width: 720,
        height: 1280,
        en: "Worker laying stone slabs with a pebble border",
        ar: "عامل يضع بلاطات حجرية مع حد من الحصى",
      },
      {
        file: "06.jpg",
        width: 1080,
        height: 1440,
        en: "Garden with stepping-stone path, planting and irrigation hose",
        ar: "حديقة مع ممر حجري وزراعات وخرطوم ري",
      },
      {
        file: "07.jpg",
        width: 1440,
        height: 1080,
        en: "View from a covered terrace to the lawn and hedges",
        ar: "منظر من تراس مغطى نحو المسطح الأخضر والسياجات",
      },
      {
        file: "08.jpg",
        width: 960,
        height: 1280,
        en: "Courtyard paving with white gravel joints",
        ar: "تبليط فناء مع فواصل حصى أبيض",
      },
      {
        file: "09.jpg",
        width: 1280,
        height: 591,
        en: "Stepping-stone path with pebbles and bollard lights under construction",
        ar: "ممر حجري مع حصى وإضاءة أرضية قيد التنفيذ",
      },
      {
        file: "10.jpg",
        width: 1280,
        height: 720,
        en: "Spreading sand in a garden with two workers",
        ar: "فرد الرمل في حديقة بعاملين",
      },
      {
        file: "11.jpg",
        width: 591,
        height: 1280,
        en: "Slab stepping path laid on soil beside a lawn",
        ar: "ممر بلاطات على التربة بجانب مسطح أخضر",
      },
      {
        file: "12.jpg",
        width: 1280,
        height: 591,
        en: "Turf laid against bare soil beside villa steps",
        ar: "نجيل مركّب مقابل تربة عارية بجانب درج الفيلا",
      },
      {
        file: "13.jpg",
        width: 960,
        height: 1280,
        en: "Planting bed with palms and paving under construction",
        ar: "أحواض زراعة مع نخيل وتبليط قيد التنفيذ",
      },
    ],
    en: {
      title: "Landscaping and hardscape",
      category: "Landscaping",
      summary: "Planting, turf, paving and garden lighting brought together into finished outdoor spaces.",
      description: "Garden work from bare soil to the finished lawn: slab paths, pebble borders, planting beds and low bollard lighting, with the same crews finishing the paving and the planting.",
    },
    ar: {
      title: "تنسيق الحدائق والأعمال الحجرية",
      category: "تنسيق حدائق",
      summary: "زراعة ونجيل وتبليط وإضاءة حدائق، مجتمعة في مساحات خارجية مكتملة.",
      description: "أعمال الحدائق من التربة العارية حتى المسطح الأخضر المنتهي: ممرات بلاط وحدود حصى وأحواض زراعة وإضاءة أرضية منخفضة، بنفس الفرق التي تُنهي التبليط والزراعة.",
    },
  },
  {
    slug: "low-current-ict",
    icon: "layers",
    accentColor: "from-ink-900 to-ink-950",
    photos: [
      {
        file: "01.jpg",
        width: 1440,
        height: 1080,
        en: "Network rack with patch panels and fibre patch leads",
        ar: "رف شبكات مع لوحات توصيل وكابلات ألياف",
      },
      {
        file: "02.jpg",
        width: 1080,
        height: 1440,
        en: "Network and telephone cabinet with patch panels and cabling",
        ar: "خزانة شبكات وبدالة مع لوحات توصيل وكابلات",
      },
      {
        file: "03.jpg",
        width: 960,
        height: 1280,
        en: "Control board and batteries inside an equipment enclosure",
        ar: "لوحة تحكم وبطاريات داخل صندوق تجهيزات",
      },
      {
        file: "04.jpg",
        width: 1081,
        height: 1440,
        en: "Orange enclosure housing a control module",
        ar: "صندوق برتقالي يحتوي وحدة تحكم",
      },
    ],
    en: {
      title: "Low-current and ICT systems",
      category: "Low current · ICT",
      summary: "Structured cabling, network racks, telephone cabinets and equipment enclosures.",
      description: "The low-current side of a building: racks, patch panels, fibre and the enclosures that hold standby batteries and control modules.",
    },
    ar: {
      title: "التيار الخفيف وأنظمة الاتصالات",
      category: "تيار خفيف · اتصالات",
      summary: "تمديدات منظمة وأرفف شبكات وخزائن هاتف وصناديق تجهيزات.",
      description: "الجانب الخاص بالتيار الخفيف في المبنى: الأرفف ولوحات التوصيل والألياف والصناديق التي تحتوي بطاريات احتياطية ووحدات تحكم.",
    },
  },
];

export function getProjects(locale: Locale): ProjectItem[] {
  return PACKAGES.map((pkg) => {
    const text = locale === "en" ? pkg.en : pkg.ar;
    const cover = pkg.photos[0];
    return {
      slug: pkg.slug,
      title: text.title,
      category: text.category,
      location: "",
      year: "",
      client: "",
      summary: text.summary,
      challenge: text.description,
      solution: "",
      results: [],
      specs: [],
      accentColor: pkg.accentColor,
      icon: pkg.icon,
      image: `/assets/projects/${pkg.slug}/${cover.file}`,
      imageAlt: locale === "en" ? cover.en : cover.ar,
      gallery: pkg.photos.map((photo) => ({
        src: `/assets/projects/${pkg.slug}/${photo.file}`,
        alt: locale === "en" ? photo.en : photo.ar,
        width: photo.width,
        height: photo.height,
      })),
      video: pkg.video
        ? {
            src: `/assets/projects/${pkg.slug}/${pkg.video.file}`,
            poster: `/assets/projects/${pkg.slug}/${pkg.video.poster}`,
            width: pkg.video.width,
            height: pkg.video.height,
            ...(locale === "en" ? pkg.video.en : pkg.video.ar),
          }
        : undefined,
    };
  });
}
