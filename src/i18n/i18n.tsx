import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "ar" | "zh";

type Dict = Record<string, string>;

const en: Dict = {
  "nav.home": "Home",
  "nav.about": "About",
  "nav.services": "Services",
  "nav.fleet": "Fleet",
  "nav.projects": "Projects",
  "nav.industries": "Industries",
  "nav.safety": "Safety",
  "nav.careers": "Careers",
  "nav.news": "News",
  "nav.contact": "Contact",
  "cta.quote": "Request a Quote",
  "cta.explore": "Explore Capabilities",
  "cta.learn": "Learn More",
  "hero.eyebrow": "Global Heavy Lifting Solutions",
  "hero.title.1": "Engineering",
  "hero.title.2": "the Vertical Future",
  "hero.subtitle":
    "From mega‑projects to precision installations, SINOSTAR CRANE delivers world‑class lifting power, certified safety, and 24/7 operational excellence across four continents.",
  "hero.stat.projects": "Mega Projects",
  "hero.stat.units": "Equipment Units",
  "hero.stat.countries": "Countries Served",
  "hero.stat.safety": "Safety Record",
  "section.solutions.eyebrow": "Global Capability",
  "section.solutions.title": "Heavy Equipment, Engineered for Scale",
  "section.solutions.body":
    "We orchestrate complex lifts, logistics, and turnkey site operations with a fleet built for the world's most demanding industries.",
  "section.services.eyebrow": "What We Do",
  "section.services.title": "End‑to‑End Lifting Services",
  "service.rental.title": "Crane Rental",
  "service.rental.desc": "Tower, crawler, mobile and all‑terrain cranes available worldwide.",
  "service.operation.title": "Heavy Equipment Operation",
  "service.operation.desc": "Certified operators, riggers and lift directors on demand.",
  "service.lifting.title": "Industrial Lifting",
  "service.lifting.desc": "Engineered heavy lifts for energy, marine and infrastructure.",
  "service.logistics.title": "Logistics Support",
  "service.logistics.desc": "Multimodal heavy haul, port handling and customs clearance.",
  "service.pm.title": "Project Management",
  "service.pm.desc": "Turnkey planning, scheduling and execution by senior engineers.",
  "service.maintenance.title": "Maintenance & Technical",
  "service.maintenance.desc": "OEM‑grade maintenance, inspections and field repair.",
  "section.fleet.eyebrow": "Equipment Fleet",
  "section.fleet.title": "A Fleet Built for the Impossible",
  "section.projects.eyebrow": "Selected Work",
  "section.projects.title": "Mega Projects, Delivered",
  "section.industries.title": "Industries We Serve",
  "industries.energy": "Energy & Petrochemical",
  "industries.construction": "Construction & Infrastructure",
  "industries.marine": "Marine & Ports",
  "industries.renewables": "Renewables",
  "industries.mining": "Mining",
  "industries.manufacturing": "Manufacturing",
  "section.testimonials.title": "Trusted by Industry Leaders",
  "section.partners.title": "Partners & Certifications",
  "cta.banner.title": "Lift Beyond Limits.",
  "cta.banner.body": "Talk to our engineering team about your next mega‑project.",
  "footer.about": "SINOSTAR CRANE is a global heavy lifting and crane operations company delivering engineered solutions to mission‑critical industries.",
  "footer.links": "Quick Links",
  "footer.contact": "Contact",
  "footer.newsletter": "Stay informed",
  "footer.subscribe": "Subscribe",
  "footer.rights": "All rights reserved.",
  "page.about.title": "About SINOSTAR",
  "page.about.body": "Built on decades of engineering heritage, SINOSTAR CRANE unites Chinese manufacturing precision with global operational excellence. Our teams operate across the Middle East, Asia, Africa and Europe — delivering safe, certified, and on‑time lifting on the world's most ambitious projects.",
  "page.contact.title": "Get in Touch",
  "page.contact.body": "Tell us about your project. Our engineering desk responds within 24 hours.",
  "form.name": "Full Name",
  "form.email": "Email",
  "form.company": "Company",
  "form.message": "Project Brief",
  "form.send": "Send Message",
  "page.safety.title": "Safety & Quality",
  "page.safety.body": "Zero‑harm is our license to operate. ISO 9001, ISO 45001 and OHSAS certified — with a 99.98% incident‑free record across more than 12 million man‑hours.",
  "page.careers.title": "Build the Future With Us",
  "page.careers.body": "Join engineers, operators and project leaders building the world's most ambitious infrastructure.",
  "page.news.title": "News & Media",
  "page.news.body": "Latest projects, milestones, and insights from our teams worldwide.",
};

const ar: Dict = {
  "nav.home": "الرئيسية",
  "nav.about": "من نحن",
  "nav.services": "الخدمات",
  "nav.fleet": "الأسطول",
  "nav.projects": "المشاريع",
  "nav.industries": "القطاعات",
  "nav.safety": "السلامة والجودة",
  "nav.careers": "الوظائف",
  "nav.news": "الأخبار",
  "nav.contact": "تواصل معنا",
  "cta.quote": "اطلب عرض سعر",
  "cta.explore": "استكشف قدراتنا",
  "cta.learn": "اعرف المزيد",
  "hero.eyebrow": "حلول الرفع الثقيل العالمية",
  "hero.title.1": "نهندس",
  "hero.title.2": "المستقبل العمودي",
  "hero.subtitle":
    "من المشاريع العملاقة إلى عمليات التركيب الدقيقة، توفر سينوستار كرين قدرة رفع عالمية، وسلامة معتمدة، وتميزاً تشغيلياً على مدار الساعة في أربع قارات.",
  "hero.stat.projects": "مشروع عملاق",
  "hero.stat.units": "وحدة معدات",
  "hero.stat.countries": "دولة",
  "hero.stat.safety": "سجل السلامة",
  "section.solutions.eyebrow": "قدرة عالمية",
  "section.solutions.title": "معدات ثقيلة مصممة للكبرى",
  "section.solutions.body":
    "ننسق عمليات الرفع المعقدة والخدمات اللوجستية وإدارة المواقع بأسطول مصمم لأكثر الصناعات تطلباً في العالم.",
  "section.services.eyebrow": "ماذا نقدم",
  "section.services.title": "خدمات رفع متكاملة",
  "service.rental.title": "تأجير الرافعات",
  "service.rental.desc": "رافعات برجية وزاحفة ومتنقلة وجميع التضاريس.",
  "service.operation.title": "تشغيل المعدات الثقيلة",
  "service.operation.desc": "مشغلون معتمدون ومديرو رفع عند الطلب.",
  "service.lifting.title": "الرفع الصناعي",
  "service.lifting.desc": "عمليات رفع هندسية للطاقة والبحرية والبنية التحتية.",
  "service.logistics.title": "الدعم اللوجستي",
  "service.logistics.desc": "نقل ثقيل متعدد الوسائط ومناولة الموانئ.",
  "service.pm.title": "إدارة المشاريع",
  "service.pm.desc": "تخطيط وتنفيذ متكامل من قبل كبار المهندسين.",
  "service.maintenance.title": "الصيانة والدعم الفني",
  "service.maintenance.desc": "صيانة وفحوصات وإصلاحات بمستوى المصنّع.",
  "section.fleet.eyebrow": "الأسطول",
  "section.fleet.title": "أسطول مبني للمستحيل",
  "section.projects.eyebrow": "أعمال مختارة",
  "section.projects.title": "مشاريع عملاقة منجزة",
  "section.industries.title": "القطاعات التي نخدمها",
  "industries.energy": "الطاقة والبتروكيماويات",
  "industries.construction": "البناء والبنية التحتية",
  "industries.marine": "البحرية والموانئ",
  "industries.renewables": "الطاقة المتجددة",
  "industries.mining": "التعدين",
  "industries.manufacturing": "التصنيع",
  "section.testimonials.title": "ثقة قادة الصناعة",
  "section.partners.title": "الشركاء والاعتمادات",
  "cta.banner.title": "ارفع بلا حدود.",
  "cta.banner.body": "تحدث إلى فريقنا الهندسي عن مشروعك القادم.",
  "footer.about": "سينوستار كرين شركة عالمية متخصصة في الرفع الثقيل وعمليات الرافعات، تقدم حلولاً هندسية للصناعات الحيوية.",
  "footer.links": "روابط سريعة",
  "footer.contact": "تواصل",
  "footer.newsletter": "ابقَ على اطلاع",
  "footer.subscribe": "اشترك",
  "footer.rights": "جميع الحقوق محفوظة.",
  "page.about.title": "عن سينوستار",
  "page.about.body": "ببناء على عقود من الإرث الهندسي، توحد سينوستار كرين دقة التصنيع الصيني مع التميز التشغيلي العالمي.",
  "page.contact.title": "تواصل معنا",
  "page.contact.body": "أخبرنا عن مشروعك. يرد فريقنا الهندسي خلال 24 ساعة.",
  "form.name": "الاسم الكامل",
  "form.email": "البريد الإلكتروني",
  "form.company": "الشركة",
  "form.message": "تفاصيل المشروع",
  "form.send": "إرسال",
  "page.safety.title": "السلامة والجودة",
  "page.safety.body": "السلامة هي رخصتنا للعمل. حاصلون على ISO 9001 وISO 45001 وOHSAS بسجل خالٍ من الحوادث بنسبة 99.98%.",
  "page.careers.title": "ابنِ المستقبل معنا",
  "page.careers.body": "انضم إلى مهندسين ومشغلين وقادة مشاريع يبنون أكثر مشاريع البنية التحتية طموحاً في العالم.",
  "page.news.title": "الأخبار والإعلام",
  "page.news.body": "أحدث المشاريع والإنجازات والرؤى من فرقنا حول العالم.",
};

const zh: Dict = {
  "nav.home": "首页",
  "nav.about": "关于我们",
  "nav.services": "服务",
  "nav.fleet": "设备",
  "nav.projects": "项目",
  "nav.industries": "行业",
  "nav.safety": "安全与质量",
  "nav.careers": "招贤纳士",
  "nav.news": "新闻",
  "nav.contact": "联系我们",
  "cta.quote": "获取报价",
  "cta.explore": "探索能力",
  "cta.learn": "了解更多",
  "hero.eyebrow": "全球重型起重解决方案",
  "hero.title.1": "构筑",
  "hero.title.2": "垂直未来",
  "hero.subtitle": "从超大型项目到精密安装,SINOSTAR CRANE 在四大洲提供世界级的起重能力、认证安全和全天候卓越运营。",
  "hero.stat.projects": "大型项目",
  "hero.stat.units": "设备单元",
  "hero.stat.countries": "服务国家",
  "hero.stat.safety": "安全记录",
  "section.solutions.eyebrow": "全球能力",
  "section.solutions.title": "为规模而生的重型设备",
  "section.solutions.body": "我们以为全球最严苛行业打造的设备,统筹复杂吊装、物流和现场作业。",
  "section.services.eyebrow": "我们的服务",
  "section.services.title": "端到端起重服务",
  "service.rental.title": "起重机租赁",
  "service.rental.desc": "塔式、履带式、移动式和全地形起重机全球可用。",
  "service.operation.title": "重型设备运营",
  "service.operation.desc": "认证操作员、索具工和吊装总监按需提供。",
  "service.lifting.title": "工业吊装",
  "service.lifting.desc": "为能源、海事和基础设施提供工程化重型吊装。",
  "service.logistics.title": "物流支持",
  "service.logistics.desc": "多式联运重载运输、港口装卸与清关。",
  "service.pm.title": "项目管理",
  "service.pm.desc": "由资深工程师提供的交钥匙规划与执行。",
  "service.maintenance.title": "维护与技术",
  "service.maintenance.desc": "原厂级维护、检验与现场维修。",
  "section.fleet.eyebrow": "设备",
  "section.fleet.title": "为不可能而生的设备",
  "section.projects.eyebrow": "精选案例",
  "section.projects.title": "已交付的超大型项目",
  "section.industries.title": "服务行业",
  "industries.energy": "能源与石化",
  "industries.construction": "建筑与基础设施",
  "industries.marine": "海事与港口",
  "industries.renewables": "可再生能源",
  "industries.mining": "采矿",
  "industries.manufacturing": "制造业",
  "section.testimonials.title": "行业领导者信赖之选",
  "section.partners.title": "合作伙伴与认证",
  "cta.banner.title": "超越极限。",
  "cta.banner.body": "与我们的工程团队探讨您的下一个超大型项目。",
  "footer.about": "SINOSTAR CRANE 是一家全球性的重型起重和起重机运营公司,为关键任务行业提供工程化解决方案。",
  "footer.links": "快速链接",
  "footer.contact": "联系",
  "footer.newsletter": "保持关注",
  "footer.subscribe": "订阅",
  "footer.rights": "版权所有。",
  "page.about.title": "关于 SINOSTAR",
  "page.about.body": "凭借数十年的工程传承,SINOSTAR CRANE 将中国制造的精度与全球运营卓越融为一体。",
  "page.contact.title": "联系我们",
  "page.contact.body": "告诉我们您的项目。我们的工程部将在 24 小时内回复。",
  "form.name": "姓名",
  "form.email": "邮箱",
  "form.company": "公司",
  "form.message": "项目简介",
  "form.send": "发送",
  "page.safety.title": "安全与质量",
  "page.safety.body": "零伤害是我们的运营准则。通过 ISO 9001、ISO 45001 和 OHSAS 认证,1200 万工时的 99.98% 无事故记录。",
  "page.careers.title": "与我们共建未来",
  "page.careers.body": "加入正在建设全球最雄心勃勃基础设施的工程师、操作员和项目负责人。",
  "page.news.title": "新闻与媒体",
  "page.news.body": "来自全球团队的最新项目、里程碑和洞察。",
};

const dictionaries: Record<Lang, Dict> = { en, ar, zh };

interface I18nCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
  dir: "ltr" | "rtl";
}

const Ctx = createContext<I18nCtx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = (typeof window !== "undefined" && localStorage.getItem("lang")) as Lang | null;
    if (saved && dictionaries[saved]) setLangState(saved);
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") localStorage.setItem("lang", l);
  };

  const t = (key: string) => dictionaries[lang][key] ?? dictionaries.en[key] ?? key;
  const dir = lang === "ar" ? "rtl" : "ltr";

  return <Ctx.Provider value={{ lang, setLang, t, dir }}>{children}</Ctx.Provider>;
}

export function useI18n() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
