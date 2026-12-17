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
  videos?: PackageVideo[];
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
        en: "Three ABB air circuit breakers lined up on a bench before fitting",
        ar: "ثلاثة قواطع هوائية ABB مصفوفة على طاولة قبل التركيب",
      },
      {
        file: "02.jpg",
        width: 1080,
        height: 1440,
        en: "Row of low-voltage distribution panels along a plant room wall",
        ar: "صف من لوحات التوزيع منخفضة الجهد على جدار غرفة المحطات",
      },
      {
        file: "03.jpg",
        width: 1080,
        height: 1440,
        en: "Six moulded-case breakers laid out with their copper busbars on the workshop floor",
        ar: "ستة قواطع مقولبة مصفوفة مع قضبانها النحاسية على أرضية الورشة",
      },
      {
        file: "04.jpg",
        width: 1080,
        height: 1440,
        en: "Copper busbar assembly and cable lugs inside an open panel",
        ar: "تجميع قضبان نحاسية وأطراف كابلات داخل لوحة مفتوحة",
      },
      {
        file: "05.jpg",
        width: 1440,
        height: 1080,
        en: "Busbar compartment of a panel with the covers off",
        ar: "حجيرة القضبان في لوحة والأغطية مفكوكة",
      },
      {
        file: "06.jpg",
        width: 1080,
        height: 1440,
        en: "Cable lugs bolted onto copper busbars inside a panel",
        ar: "أطراف كابلات مربوطة على قضبان نحاسية داخل لوحة",
      },
      {
        file: "07.jpg",
        width: 1440,
        height: 1080,
        en: "Three air circuit breakers mounted in a switchgear section",
        ar: "ثلاثة قواطع هوائية مركّبة في قطاع توزيع",
      },
      {
        file: "08.jpg",
        width: 1440,
        height: 1080,
        en: "Two tiers of breakers and contactors with their wiring looms",
        ar: "صفّان من القواطع والكونتاكتورات مع ضفائر الأسلاك",
      },
      {
        file: "09.jpg",
        width: 1440,
        height: 1080,
        en: "Rows of breakers and terminal blocks carrying numbered labels",
        ar: "صفوف من القواطع وكتل الأطراف تحمل أرقام تعريف",
      },
      {
        file: "10.jpg",
        width: 1080,
        height: 1440,
        en: "Masterpact air circuit breaker with its Micrologic trip unit",
        ar: "قاطع هوائي Masterpact مع وحدة الفصل Micrologic",
      },
      {
        file: "11.jpg",
        width: 1440,
        height: 1080,
        en: "Row of finished switchgear panels standing outdoors before installation",
        ar: "صف من لوحات التوزيع المنتهية في الساحة قبل التركيب",
      },
      {
        file: "12.jpg",
        width: 1440,
        height: 1080,
        en: "Panel interior with the red breaker compartment open and the busbars exposed",
        ar: "داخل لوحة والحجيرة الحمراء للقاطع مفتوحة والقضبان مكشوفة",
      },
    ],
    en: {
      title: "Electrical switchgear and distribution",
      category: "MEP · Electrical",
      summary:
        "Low-voltage switchgear, air circuit breakers, busbars and distribution boards, assembled and installed on site.",
      description:
        "Panels, breakers and busbar assemblies photographed through assembly, testing and installation: the working end of the electrical scope, from the incoming air circuit breakers down to the distribution boards.",
    },
    ar: {
      title: "لوحات التوزيع والجهد المنخفض",
      category: "الأعمال الكهروميكانيكية · كهرباء",
      summary:
        "لوحات جهد منخفض وقواطع هوائية وقضبان نحاسية ولوحات توزيع، تُجمّع وتُركّب في الموقع.",
      description:
        "لوحات وقواطع وتجميعات قضبان نحاسية مصوّرة أثناء التجميع والاختبار والتركيب: الجزء التنفيذي من نطاق الأعمال الكهربائية، من القواطع الهوائية الرئيسية حتى لوحات التوزيع.",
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
        en: "Control panel open, showing the control modules, breakers and terminal strips",
        ar: "لوحة تحكم مفتوحة تُظهر وحدات التحكم والقواطع وشرائح الأطراف",
      },
      {
        file: "02.jpg",
        width: 1440,
        height: 1081,
        en: "Inside a control panel with contactors, relays and the wiring loom",
        ar: "داخل لوحة تحكم مع كونتاكتورات ومرحّلات وضفيرة الأسلاك",
      },
      {
        file: "03.jpg",
        width: 1081,
        height: 1440,
        en: "Control panel with a display unit and two pressure gauges on the door",
        ar: "لوحة تحكم بشاشة تشغيل وعدادَي ضغط على الباب",
      },
      {
        file: "04.jpg",
        width: 1080,
        height: 1440,
        en: "Tall control panel with rows of terminals and breakers on the door",
        ar: "لوحة تحكم طويلة بصفوف أطراف وقواطع على الباب",
      },
      {
        file: "05.jpg",
        width: 1080,
        height: 1440,
        en: "Relays and terminal blocks on DIN rail inside a panel",
        ar: "مرحّلات وكتل أطراف على سكة DIN داخل لوحة",
      },
      {
        file: "06.jpg",
        width: 1080,
        height: 1440,
        en: "Contactors and overload relays on DIN rail",
        ar: "كونتاكتورات ومرحّلات حماية حرارية على سكة DIN",
      },
      {
        file: "07.jpg",
        width: 1440,
        height: 1080,
        en: "Four digital meters above a bank of terminal blocks",
        ar: "أربعة عدادات رقمية أعلى مجموعة كتل أطراف",
      },
      {
        file: "08.jpg",
        width: 1080,
        height: 1440,
        en: "Three digital meters wired inside a panel door",
        ar: "ثلاثة عدادات رقمية موصّلة داخل باب لوحة",
      },
    ],
    en: {
      title: "Control and automation panels",
      category: "MEP · Control",
      summary:
        "Motor control centres, variable frequency drives, controllers and relay logic, wired, labelled and tested.",
      description:
        "The inside of a control panel is where the wiring discipline shows. These panels carry motor control, drives and relay logic, wired in numbered ferrules and dressed bundles rather than left loose.",
    },
    ar: {
      title: "لوحات التحكم والأتمتة",
      category: "الأعمال الكهروميكانيكية · تحكم",
      summary:
        "لوحات تحكم المحركات ومحوّلات التردد والمتحكمات ومنطق الريليهات، تُوصَّل وتُرقَّم وتُختبر.",
      description:
        "داخل لوحة التحكم يظهر انتظام التوصيل. هذه اللوحات تضم تحكم المحركات ومحوّلات التردد ومنطق الريليهات، بتوصيلات مرقّمة وضفائر أسلاك مرتبة لا سائبة.",
    },
  },
  {
    slug: "mechanical-power",
    icon: "cog",
    accentColor: "from-ink-900 to-ink-950",
    photos: [
      {
        file: "01.jpg",
        width: 1280,
        height: 720,
        en: "Plant room with a large generator set, pipework and a technician on the access stairs",
        ar: "غرفة محطات بمولد كبير ومواسير وفنّي على سلم الصعود",
      },
      {
        file: "02.jpg",
        width: 1440,
        height: 1080,
        en: "Top of the engine with the rocker covers off and the cylinder heads exposed",
        ar: "أعلى المحرك والأغطية مفكوكة ورؤوس الأسطوانات مكشوفة",
      },
      {
        file: "03.jpg",
        width: 1280,
        height: 720,
        en: "Six connecting rods and pistons laid out on cardboard beside the engine",
        ar: "ستة أذرع توصيل ومكابس مصفوفة على كرتون بجانب المحرك",
      },
      {
        file: "04.jpg",
        width: 720,
        height: 1280,
        en: "Hands guiding a connecting rod into the crankcase",
        ar: "يدان توجّهان ذراع توصيل داخل علبة المرفق",
      },
      {
        file: "05.jpg",
        width: 720,
        height: 1280,
        en: "Dial gauge set up on the engine block during measurement",
        ar: "مقياس قرصي مثبّت على جسم المحرك أثناء القياس",
      },
      {
        file: "06.jpg",
        width: 720,
        height: 1280,
        en: "Generator control panel open, with the wiring being terminated on the terminals",
        ar: "لوحة تحكم المولد مفتوحة والأسلاك تُوصَّل على الأطراف",
      },
      {
        file: "07.jpg",
        width: 720,
        height: 1280,
        en: "Technician working from the service platform alongside the exhaust pipework",
        ar: "فنّي يعمل من منصة الخدمة بجانب مواسير العادم",
      },
      {
        file: "08.jpg",
        width: 1440,
        height: 1080,
        en: "Crew of three working on the generator with the removed parts set out on the floor",
        ar: "ثلاثة فنيين يعملون على المولد والأجزاء المفكوكة موضوعة على الأرض",
      },
      {
        file: "09.jpg",
        width: 1280,
        height: 720,
        en: "Removed engine components laid out on the plant room floor",
        ar: "مكوّنات المحرك المفكوكة مصفوفة على أرضية غرفة المحطات",
      },
    ],
    videos: [
      {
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
            {
              label: "الموقع",
              value: "محطة معالجة مياه، المملكة العربية السعودية",
            },
            { label: "تاريخ التصوير", value: "25 أغسطس 2026" },
          ],
        },
      },
      {
        file: "diesel-generator-overhaul-478x850.mp4",
        poster: "diesel-generator-overhaul-poster-480x853.jpg",
        width: 478,
        height: 850,
        en: {
          title: "Top-end work on the generator set",
          chipLabel: "Video",
          description:
            "Filmed at the engine: rocker covers off, and the injectors and valve gear worked on by hand. Tight on the job, not set up for the camera.",
          caption: "Generator top-end work filmed on site in December 2026.",
          playLabel: "Play the generator top-end work clip",
          facts: [
            { label: "Scope", value: "Generator top-end overhaul" },
            { label: "Recorded", value: "17 December 2026" },
          ],
        },
        ar: {
          title: "أعمال رأس المحرك على المولد",
          chipLabel: "فيديو",
          description:
            "مصوّر عند المحرك: الأغطية مفكوكة، والحقن ومجموعة الصمامات تُعمل يدويًا. قريب من العمل، غير مُرتّب للكاميرا.",
          caption: "أعمال رأس المولد مصوّرة في الموقع في ديسمبر 2026.",
          playLabel: "تشغيل مقطع أعمال رأس المولد",
          facts: [
            { label: "نطاق العمل", value: "عمرة رأس المولد" },
            { label: "تاريخ التصوير", value: "17 ديسمبر 2026" },
          ],
        },
      },
    ],
    en: {
      title: "Mechanical works and power generation",
      category: "Mechanical · Power",
      summary:
        "Generator sets, engines and plant-room installations, from assembly and alignment through to servicing.",
      description:
        "Generator work, photographed where it happens: in the plant room, on the engine, with the parts laid out and the measuring tools in hand.",
    },
    ar: {
      title: "الأعمال الميكانيكية وتوليد الطاقة",
      category: "ميكانيكا · طاقة",
      summary:
        "مولدات ومحركات وتركيبات غرف المعدات، من التجميع وضبط المحاذاة حتى الصيانة.",
      description:
        "أعمال المولدات مصوّرة في مكانها: داخل غرفة المحطات، على المحرك، والأجزاء مفكوكة وأدوات القياس في اليد.",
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
      summary:
        "Linear drainage channels, grating runs and buried pipework built around kerbs, roads and buildings.",
      description:
        "Surface water work in sequence: excavation and membrane lining, formwork and grout, then the grating run bedded along the kerb. Photographed as built, not after the site was tidied.",
    },
    ar: {
      title: "الصرف والبنية التحتية",
      category: "أعمال مدنية · صرف",
      summary:
        "قنوات صرف خطية وامتدادات مشابك الصرف ومواسير مدفونة حول الأرصفة والطرق والمباني.",
      description:
        "أعمال تصريف المياه السطحية بالتتابع: الحفر والتبطين بالغشاء، ثم الشدّات والمونة، ثم امتداد مشابك الصرف على الرصيف. مصوّرة كما نُفّذت، لا بعد ترتيب الموقع.",
    },
  },
  {
    slug: "chlorine-pipeline-rerouting",
    icon: "activity",
    accentColor: "from-ink-900 to-ink-950",
    photos: [
      {
        file: "09.jpg",
        width: 1080,
        height: 1440,
        en: "Finished channel and grating running along the building edge",
        ar: "قناة وشبك منتهيان بمحاذاة المبنى",
      },
      {
        file: "01.jpg",
        width: 1440,
        height: 1080,
        en: "Open trench with the new pipeline and the steel grating laid alongside",
        ar: "خندق مفتوح والخط الجديد والشبك المعدني بجانبه",
      },
      {
        file: "02.jpg",
        width: 1080,
        height: 1440,
        en: "Two workers setting tools and pipework in the trench",
        ar: "عاملان يجهّزان الأدوات والمواسير في الخندق",
      },
      {
        file: "03.jpg",
        width: 1080,
        height: 1440,
        en: "Trench shuttered and the grating trial-fitted over the channel",
        ar: "خندق مسنّد والشبك مُجرَّب فوق القناة",
      },
      {
        file: "04.jpg",
        width: 1080,
        height: 1440,
        en: "Concrete channel with timber spacers holding the grating at level",
        ar: "قناة خرسانية مع فراغات خشبية تضبط منسوب الشبك",
      },
      {
        file: "05.jpg",
        width: 1080,
        height: 1440,
        en: "Crew lifting a grating section into place beside the channel",
        ar: "فريق يرفع قطاع شبك ليضعه بجانب القناة",
      },
      {
        file: "06.jpg",
        width: 810,
        height: 1440,
        en: "Worker finishing the concrete haunch along the channel with a float",
        ar: "عامل ينهي الصبة الخرسانية على جانبي القناة بالمالج",
      },
      {
        file: "07.jpg",
        width: 810,
        height: 1440,
        en: "Concrete being poured from a bucket into the formwork",
        ar: "صب الخرسانة من دلو داخل الشدّة الخشبية",
      },
      {
        file: "08.jpg",
        width: 810,
        height: 1440,
        en: "Channel sealed with a bituminous membrane before backfill",
        ar: "قناة معزولة بطبقة بيتومينية قبل الردم",
      },
      {
        file: "10.jpg",
        width: 1080,
        height: 1440,
        en: "Pipeline running under the palms to the channel",
        ar: "الخط ممدود أسفل النخيل حتى القناة",
      },
      {
        file: "11.jpg",
        width: 1080,
        height: 1440,
        en: "Pipe passing the roots of an existing tree on its new route",
        ar: "المواسير تمر بجوار جذور شجرة قائمة في المسار الجديد",
      },
      {
        file: "12.jpg",
        width: 810,
        height: 1440,
        en: "Grating cover closed over the completed channel",
        ar: "غطاء الشبك مغلق على القناة المنتهية",
      },
    ],
    en: {
      title: "Chlorine pipeline rerouting",
      category: "Pipelines · Infrastructure",
      summary:
        "A chlorine line rerouted through a new cast concrete channel: excavation, pipe laying, formwork, waterproofing and grating.",
      description:
        "The work ran along the edge of the plant, from the open trench and the new pipeline through the shuttered channel and the concrete pour to the membrane and the grating cover, with the crew on site through every stage.",
    },
    ar: {
      title: "تحويل مسار خط الكلور",
      category: "خطوط مواسير · بنية تحتية",
      summary:
        "خط كلور جديد داخل قناة خرسانية مصبوبة: حفر، وتمديد مواسير، وشدّة خشبية، وعزل، وشبك معدني.",
      description:
        "العمل جرى بمحاذاة المصنع: من الخندق المفتوح والخط الجديد، إلى القناة المسنّدة وصب الخرسانة، حتى العزل البيتوميني وغطاء الشبك، والفريق موجود في كل مرحلة.",
    },
  },
  {
    slug: "landscaping",
    icon: "leaf",
    accentColor: "from-ink-900 to-ink-950",
    photos: [
      {
        file: "01.jpg",
        width: 1024,
        height: 768,
        en: "Planted path with slab steps and low planting between the borders",
        ar: "ممر مزروع ببلاطات درج وزراعات منخفضة بين الأحواض",
      },
      {
        file: "02.jpg",
        width: 801,
        height: 1440,
        en: "Finished side garden with lawn, hedge and pool edge",
        ar: "حديقة جانبية منتهية بمسطح أخضر وسياج وشاطئ حمام السباحة",
      },
      {
        file: "03.jpg",
        width: 972,
        height: 1296,
        en: "Slab path running between clipped hedges",
        ar: "ممر بلاطات بين سياجات مشذّبة",
      },
      {
        file: "04.jpg",
        width: 1080,
        height: 1440,
        en: "Pool edge with bamboo planting and a worker finishing the coping",
        ar: "حافة حمام السباحة بزراعة بامبو وعامل ينهي الحافة",
      },
      {
        file: "05.jpg",
        width: 810,
        height: 1440,
        en: "Pool surround with palms and a planted bed",
        ar: "محيط حمام السباحة بالنخيل وحوض زراعة",
      },
      {
        file: "06.jpg",
        width: 1080,
        height: 1440,
        en: "Two workers setting plants in a prepared bed beside the pergola",
        ar: "عاملان يزرعان في حوض مجهّز بجانب البرجولا",
      },
      {
        file: "07.jpg",
        width: 960,
        height: 1280,
        en: "Worker laying paving slabs on the prepared sand bed",
        ar: "عامل يضع بلاطات على فرشة الرمل المجهّزة",
      },
      {
        file: "08.jpg",
        width: 1080,
        height: 1440,
        en: "Hardscape and soil preparation with the crew on site",
        ar: "تجهيز الأرضيات والتربة مع الفريق في الموقع",
      },
      {
        file: "09.jpg",
        width: 768,
        height: 1024,
        en: "Stepping-stone path with planting either side",
        ar: "ممر حجري بزراعة على الجانبين",
      },
      {
        file: "10.jpg",
        width: 1024,
        height: 768,
        en: "Shade sails over a planted border beside the building",
        ar: "مظلات قماشية فوق حوض مزروع بجانب المبنى",
      },
      {
        file: "11.jpg",
        width: 960,
        height: 1280,
        en: "Close view of the joint and soil line between two paving slabs",
        ar: "لقطة قريبة للفاصل وخط التربة بين بلاطتين",
      },
      {
        file: "12.jpg",
        width: 768,
        height: 1024,
        en: "Pergola and lawn lit at night",
        ar: "البرجولا والمسطح الأخضر مضاءان ليلًا",
      },
    ],
    videos: [
      {
        file: "landscaping-pergola-clearance-576x1024.mp4",
        poster: "landscaping-pergola-clearance-poster-480x853.jpg",
        width: 576,
        height: 1024,
        en: {
          title: "Clearing the pergola roof planting",
          chipLabel: "Video",
          description:
            "A short clip from the garden job: the crew clearing the old planting off the pergola roof, with the ground below cleared with it.",
          caption:
            "Pergola roof clearance during the garden works, filmed on site in December 2026.",
          playLabel: "Play the pergola clearance clip",
          facts: [
            {
              label: "Scope",
              value: "Clearing and replanting the pergola roof",
            },
            { label: "Recorded", value: "10 December 2026" },
          ],
        },
        ar: {
          title: "تنظيف زراعة سطح البرجولا",
          chipLabel: "فيديو",
          description:
            "مقطع قصير من أعمال الحديقة: الفريق ينظّف الزراعة القديمة من سطح البرجولا، والأرض تحته تُنظّف معه.",
          caption:
            "تنظيف سطح البرجولا أثناء أعمال الحديقة، مصوّر في الموقع في ديسمبر 2026.",
          playLabel: "تشغيل مقطع تنظيف البرجولا",
          facts: [
            { label: "نطاق العمل", value: "تنظيف وإعادة زراعة سطح البرجولا" },
            { label: "تاريخ التصوير", value: "10 ديسمبر 2026" },
          ],
        },
      },
    ],
    en: {
      title: "Landscaping and hardscape",
      category: "Landscaping",
      summary:
        "Planting, turf, paving and garden lighting brought together into finished outdoor spaces.",
      description:
        "Garden work from bare soil to the finished lawn: slab paths, pebble borders, planting beds and low bollard lighting, with the same crews finishing the paving and the planting.",
    },
    ar: {
      title: "تنسيق الحدائق والأعمال الحجرية",
      category: "تنسيق حدائق",
      summary:
        "زراعة ونجيل وأعمال بلاط وإضاءة حدائق، مجتمعة في مساحات خارجية مكتملة.",
      description:
        "أعمال الحدائق من التربة العارية حتى المسطح الأخضر المنتهي: ممرات بلاط وحدود حصى وأحواض زراعة وإضاءة أرضية منخفضة، بنفس الفرق التي تُنهي أعمال البلاط والزراعة.",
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
      summary:
        "Structured cabling, network racks, telephone cabinets and equipment enclosures.",
      description:
        "The low-current side of a building: racks, patch panels, fibre and the enclosures that hold standby batteries and control modules.",
    },
    ar: {
      title: "التيار الخفيف وأنظمة الاتصالات",
      category: "تيار خفيف · اتصالات",
      summary: "تمديدات منظمة وأرفف شبكات وخزائن هاتف وصناديق تجهيزات.",
      description:
        "الجانب الخاص بالتيار الخفيف في المبنى: الأرفف ولوحات التوصيل والألياف والصناديق التي تحتوي بطاريات احتياطية ووحدات تحكم.",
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
      videos: pkg.videos?.map((video) => ({
        src: `/assets/projects/${pkg.slug}/${video.file}`,
        poster: `/assets/projects/${pkg.slug}/${video.poster}`,
        width: video.width,
        height: video.height,
        ...(locale === "en" ? video.en : video.ar),
      })),
    };
  });
}
