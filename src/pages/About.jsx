import { useState } from "react";

const content = {
  en: {
    nav: { brand: "KāṭhWorks", tagline: "Crafted in Nepal" },
    langBtn: "नेपाली",

    about: {
      eyebrow: "Who We Are",
      title: "Furniture made with\nhonest hands.",
      sub: "KāṭhWorks is a family-run furniture atelier founded in Belbari in 1991. We build pieces that outlive trends — rooted in Newari woodworking tradition, designed for the modern home.",
      stats: [
        { num: "33+", label: "Years of craft" },
        { num: "4,200+", label: "Pieces delivered" },
        { num: "12", label: "Countries" },
        { num: "3", label: "Generations" },
      ],
    },

    customers: {
      eyebrow: "Our Community",
      title: "Who we build for",
      sub: "From a single bedside table to a full home fit-out, our customers share one belief: that furniture should be made — not manufactured.",
      types: [
        {
          icon: "🏡",
          title: "Homeowners",
          desc: "Families who want heirloom-quality pieces that age gracefully and carry meaning — not just function.",
        },
        {
          icon: "🏨",
          title: "Hotels & Boutiques",
          desc: "Hospitality brands across Nepal, India, and Europe who use our work to define a sense of place.",
        },
        {
          icon: "🏛️",
          title: "Architects & Designers",
          desc: "Creative professionals who need a craftsman they can trust with bespoke commissions and tight timelines.",
        },
        {
          icon: "🌿",
          title: "Conscious Consumers",
          desc: "People who care about where their wood comes from — FSC-certified, reclaimed, and zero waste.",
        },
      ],
    },

    team: {
      eyebrow: "The Makers",
      title: "Our core team",
      sub: "Three people. Decades of combined experience. One shared obsession with getting every joint right.",
      members: [
        {
          name: "Nishan Bastola",
          role: "Founder & Master Craftsman",
          bio: "Arjun has shaped wood for 33 years in the same Bhaktapur lane where he was born. He learned from his father, who learned from his. Every piece carries that lineage.",
          img: "src/Image/540466938_1466917641125273_1033093452956241126_n.jpg",
        },
        {
          name: "Sunita Tamang",
          role: "Lead Designer",
          bio: "Sunita studied design in Kathmandu and Copenhagen. She translates Himalayan geometry into furniture that feels both grounded and contemporary.",
          img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80",
        },
        {
          name: "Bikash Poudel",
          role: "Head of Restoration",
          bio: "Bikash breathes life into antique pieces. His restoration work has saved furniture from temples, palaces, and family homes across the valley.",
          img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=80",
        },
      ],
    },

    process: {
      eyebrow: "From Forest to Home",
      title: "How we make our furniture",
      sub: "Every piece follows the same six-step journey — from raw timber to the room it will live in for generations.",
      steps: [
        {
          num: "01",
          title: "Timber Sourcing",
          desc: "We source sal, teak, and pine only from FSC-certified forests and reclaimed sources. Every plank is traced back to its origin.",
          img: "https://images.unsplash.com/photo-1416339306562-f3d12fefd36f?w=800&q=80",
        },
        {
          num: "02",
          title: "Seasoning & Drying",
          desc: "Raw timber is air-dried for 6–18 months in our yard. Rushing this step causes warping — we never rush it.",
          img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
        },
        {
          num: "03",
          title: "Milling & Shaping",
          desc: "Planks are milled to exact dimensions on our workshop floor. Straight edges, flat faces — every surface prepared by hand.",
          img: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&q=80",
        },
        {
          num: "04",
          title: "Joinery & Assembly",
          desc: "We use traditional Newari mortise-and-tenon joints wherever possible — no nails, no shortcuts, no glue as a crutch.",
          img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
        },
        {
          num: "05",
          title: "Finishing",
          desc: "Natural oils, beeswax, and water-based lacquers seal the grain. The wood breathes. The character stays visible.",
          img: "https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=800&q=80",
        },
        {
          num: "06",
          title: "Quality Check & Delivery",
          desc: "Every finished piece is inspected by Arjun himself before it leaves the workshop. Then packed and delivered to your door.",
          img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
        },
      ],
    },

    footer: { copy: "© 2024 KāṭhWorks · Bhaktapur, Nepal" },
  },

  ne: {
    nav: { brand: "काठवर्क्स", tagline: "नेपालमा निर्मित" },
    langBtn: "English",

    about: {
      eyebrow: "हामी को हौं",
      title: "इमानदार हातले\nबनाइएको फर्निचर।",
      sub: "काठवर्क्स एउटा पारिवारिक फर्निचर एटेलियर हो जुन सन् १९९१ मा भक्तपुरमा स्थापना भएको थियो। हामी त्यस्ता टुक्राहरू बनाउँछौं जुन ट्रेन्डभन्दा बढी टिक्छन् — नेवारी काठ कला परम्परामा जरा गाडेर, आधुनिक घरका लागि डिजाइन गरिएको।",
      stats: [
        { num: "३३+", label: "वर्षको शिल्प" },
        { num: "४,२००+", label: "टुक्राहरू डेलिभर" },
        { num: "१२", label: "देशहरू" },
        { num: "३", label: "पुस्ताहरू" },
      ],
    },

    customers: {
      eyebrow: "हाम्रो समुदाय",
      title: "हामी कसका लागि बनाउँछौं",
      sub: "एउटा बेडसाइड टेबलदेखि पूर्ण घर सजावटसम्म, हाम्रा ग्राहकहरू एउटै विश्वास साझा गर्छन्: फर्निचर बनाइनु पर्छ — उत्पादन गरिनु होइन।",
      types: [
        {
          icon: "🏡",
          title: "घरधनीहरू",
          desc: "त्यस्ता परिवारहरू जो उत्कृष्ट गुणस्तरका टुक्राहरू चाहन्छन् जुन समयसँगै सुन्दर हुँदै जान्छन् र अर्थ बोक्छन्।",
        },
        {
          icon: "🏨",
          title: "होटल र बुटिकहरू",
          desc: "नेपाल, भारत र युरोपका आतिथ्य ब्रान्डहरू जो हाम्रो काम प्रयोग गरेर आफ्नो विशेषता परिभाषित गर्छन्।",
        },
        {
          icon: "🏛️",
          title: "वास्तुकार र डिजाइनरहरू",
          desc: "सिर्जनात्मक पेशेवरहरू जसलाई विशेष कमिसन र कडा समयसीमामा भरोसा गर्न सकिने कारीगर चाहिन्छ।",
        },
        {
          icon: "🌿",
          title: "सचेत उपभोक्ताहरू",
          desc: "त्यस्ता मानिसहरू जो आफ्नो काठ कहाँबाट आउँछ भनी चिन्ता गर्छन् — FSC-प्रमाणित, पुनः प्राप्त र शून्य फोहोर।",
        },
      ],
    },

    team: {
      eyebrow: "निर्माताहरू",
      title: "हाम्रो मुख्य टोली",
      sub: "तीन जना। दशकौंको संयुक्त अनुभव। प्रत्येक जोड सही बनाउने एउटै साझा जुनून।",
      members: [
        {
          name: "Nishan Bastola",
          role: "संस्थापक र मुख्य कारीगर",
          bio: "अर्जुनले ३३ वर्षदेखि उही भक्तपुरको गल्लीमा काठ आकार दिँदै आउनुभएको छ जहाँ उनको जन्म भएको थियो। उनले आफ्नो बुबाबाट सिके, जसले आफ्नो बुबाबाट।",
          img: "src/Image/540466938_1466917641125273_1033093452956241126_n.jpg",
        },
        {
          name: "सुनिता तामाङ",
          role: "प्रमुख डिजाइनर",
          bio: "सुनिताले काठमाडौं र कोपेनहेगनमा डिजाइन पढ्नुभयो। उहाँले हिमालयन ज्यामितिलाई त्यस्तो फर्निचरमा रूपान्तरण गर्नुहुन्छ जुन जमिनसँग जोडिएको र समकालीन दुवै लाग्छ।",
          img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80",
        },
        {
          name: "विकाश पौडेल",
          role: "पुनर्स्थापना प्रमुख",
          bio: "विकाशले पुरानो टुक्राहरूमा जीवन फुक्नुहुन्छ। उहाँको पुनर्स्थापना कार्यले उपत्यकाभरका मन्दिर, दरबार र परिवारका घरबाट फर्निचर जोगाएको छ।",
          img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=80",
        },
      ],
    },

    process: {
      eyebrow: "जंगलदेखि घरसम्म",
      title: "हामी फर्निचर कसरी बनाउँछौं",
      sub: "प्रत्येक टुक्रा उही छ वटा चरणको यात्रा अनुसरण गर्छ — कच्चा काठबाट त्यो कोठासम्म जहाँ यो पुस्तौंसम्म बाँच्नेछ।",
      steps: [
        {
          num: "०१",
          title: "काठ संग्रह",
          desc: "हामी साल, सागुन र पाइन केवल FSC-प्रमाणित जंगल र पुनः प्राप्त स्रोतहरूबाट लिन्छौं। प्रत्येक तख्तालाई यसको उत्पत्तिसम्म ट्रेस गरिन्छ।",
          img: "https://images.unsplash.com/photo-1416339306562-f3d12fefd36f?w=800&q=80",
        },
        {
          num: "०२",
          title: "सुकाउने प्रक्रिया",
          desc: "कच्चा काठलाई हाम्रो आँगनमा ६–१८ महिनासम्म हावामा सुकाइन्छ। यो चरणमा हतार गर्दा ढलान हुन्छ — हामी कहिल्यै हतार गर्दैनौं।",
          img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
        },
        {
          num: "०३",
          title: "काट्ने र आकार दिने",
          desc: "तख्ताहरूलाई हाम्रो कार्यशालामा सटीक आयाममा काटिन्छ। सिधा किनारा, समतल सतह — प्रत्येक सतह हातले तयार पारिएको।",
          img: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&q=80",
        },
        {
          num: "०४",
          title: "जोड्ने र असेम्बल गर्ने",
          desc: "हामी जहाँसम्म सम्भव छ परम्परागत नेवारी मर्टाइज-एन्ड-टेनन जोइन्ट प्रयोग गर्छौं — कुनै कील छैन, कुनै सर्टकट छैन।",
          img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
        },
        {
          num: "०५",
          title: "फिनिशिङ",
          desc: "प्राकृतिक तेल, मौरीको मैन र पानी-आधारित लेकरले दाना सिल गर्छन्। काठ सास फेर्छ। चरित्र देखिन्छ।",
          img: "https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=800&q=80",
        },
        {
          num: "०६",
          title: "गुणस्तर जाँच र डेलिभरी",
          desc: "प्रत्येक तयार टुक्रालाई कार्यशाला छोड्नुअघि अर्जुनले आफैं जाँच गर्नुहुन्छ। त्यसपछि प्याक गरी तपाईंको ढोकामा डेलिभर गरिन्छ।",
          img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
        },
      ],
    },

    footer: { copy: "© २०२४ काठवर्क्स · भक्तपुर, नेपाल" },
  },
};

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Inter:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --walnut:  #3B2A1A;
    --oak:     #7B5B3A;
    --linen:   #F5F0E8;
    --ash:     #E8E0D4;
    --gold:    #C49A3C;
    --sage:    #6B7C5C;
    --charcoal:#2C2C2C;
    --white:   #FDFCFA;
    --muted:   #B0977A;
  }

  .ap { font-family: 'Inter', sans-serif; background: var(--white); color: var(--charcoal); overflow-x: hidden; }

  /* NAV */
  .ap-nav {
    position: fixed; top:0; left:0; right:0; z-index:100;
    display:flex; justify-content:space-between; align-items:center;
    padding: 18px 60px;
    background: rgba(253,252,250,0.94); backdrop-filter: blur(14px);
    border-bottom: 1px solid var(--ash);
  }
  .ap-nav-left { display:flex; align-items:center; gap:20px; }
  .ap-logo { font-family:'Playfair Display',serif; font-size:20px; font-weight:700; color:var(--walnut); }
  .ap-logo span { color:var(--gold); }
  .ap-tagline { font-size:10px; letter-spacing:3px; text-transform:uppercase; color:var(--oak); }
  .ap-lang-btn {
    padding: 8px 20px; border: 1.5px solid var(--walnut);
    background: transparent; color: var(--walnut);
    font-family:'Inter',sans-serif; font-size:12px; font-weight:600;
    letter-spacing:1.5px; cursor:pointer; transition: all 0.25s;
    text-transform:uppercase;
  }
  .ap-lang-btn:hover { background: var(--walnut); color: var(--linen); }

  /* HERO / ABOUT */
  .ap-about {
    min-height: 80vh; display:grid; grid-template-columns:1fr 1fr;
    padding-top: 80px;
  }
  .ap-about-text {
    display:flex; flex-direction:column; justify-content:center;
    padding: 80px 60px 80px 80px; background: var(--linen);
    position:relative;
  }
  .ap-about-text::after {
    content:''; position:absolute; right:-1px; top:10%; bottom:10%;
    width:2px; background: var(--gold);
  }
  .ap-eyebrow {
    font-size:10px; letter-spacing:5px; text-transform:uppercase;
    color:var(--gold); margin-bottom:20px;
    display:flex; align-items:center; gap:12px;
  }
  .ap-eyebrow::before { content:''; width:28px; height:1px; background:var(--gold); display:block; }
  .ap-h1 {
    font-family:'Playfair Display',serif;
    font-size: clamp(36px,4.5vw,62px); line-height:1.1; font-weight:700;
    color:var(--walnut); margin-bottom:28px; white-space:pre-line;
  }
  .ap-sub { font-size:15px; line-height:1.85; color:var(--oak); max-width:420px; margin-bottom:48px; }
  .ap-stats { display:grid; grid-template-columns:1fr 1fr; gap:0; }
  .ap-stat {
    padding: 20px 24px; border-top:1px solid var(--ash); border-right:1px solid var(--ash);
  }
  .ap-stat:nth-child(2n) { border-right:none; }
  .ap-stat-num { font-family:'Playfair Display',serif; font-size:30px; color:var(--gold); display:block; font-weight:700; }
  .ap-stat-lbl { font-size:11px; color:var(--oak); letter-spacing:1px; display:block; margin-top:2px; }

  .ap-about-img { position:relative; overflow:hidden; background:var(--walnut); }
  .ap-about-img img { width:100%; height:100%; object-fit:cover; opacity:0.8; }

  /* SECTION TEMPLATE */
  .ap-section { padding: 96px 80px; }
  .ap-section-linen { background: var(--linen); }
  .ap-sec-head { text-align:center; margin-bottom:64px; }
  .ap-sec-eyebrow { font-size:10px; letter-spacing:5px; text-transform:uppercase; color:var(--gold); display:block; margin-bottom:14px; }
  .ap-sec-title { font-family:'Playfair Display',serif; font-size:clamp(28px,3.5vw,46px); font-weight:700; color:var(--walnut); margin-bottom:16px; }
  .ap-sec-sub { font-size:15px; line-height:1.8; color:var(--oak); max-width:560px; margin:0 auto; }
  .ap-divider { width:40px; height:2px; background:var(--gold); margin:20px auto 0; }

  /* CUSTOMERS */
  .ap-cust-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:2px; background:var(--ash); }
  .ap-cust-card {
    background:var(--white); padding:44px 40px;
    transition: background 0.25s;
  }
  .ap-cust-card:hover { background:var(--linen); }
  .ap-cust-icon { font-size:32px; margin-bottom:18px; display:block; }
  .ap-cust-title { font-family:'Playfair Display',serif; font-size:22px; font-weight:700; color:var(--walnut); margin-bottom:12px; }
  .ap-cust-desc { font-size:14px; line-height:1.8; color:var(--oak); }

  /* TEAM */
  .ap-team-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:2px; background:var(--ash); }
  .ap-team-card { background:var(--white); overflow:hidden; transition:transform 0.3s; }
  .ap-team-card:hover { transform:translateY(-5px); z-index:2; }
  .ap-team-img { width:100%; aspect-ratio:3/4; object-fit:cover; display:block; filter:sepia(18%); transition:filter 0.4s; }
  .ap-team-card:hover .ap-team-img { filter:sepia(0%); }
  .ap-team-body { padding:24px 28px 32px; border-top:2px solid var(--gold); }
  .ap-team-name { font-family:'Playfair Display',serif; font-size:20px; font-weight:700; color:var(--walnut); margin-bottom:4px; }
  .ap-team-role { font-size:10px; letter-spacing:3px; text-transform:uppercase; color:var(--gold); display:block; margin-bottom:12px; }
  .ap-team-bio { font-size:13px; line-height:1.75; color:var(--oak); }

  /* PROCESS */
  .ap-process-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:2px; background:var(--ash); }
  .ap-step {
    background:var(--white); display:grid; grid-template-columns:1fr 1fr;
    overflow:hidden; transition: box-shadow 0.3s;
  }
  .ap-step:hover { box-shadow: inset 3px 0 0 var(--gold); }
  .ap-step-img { width:100%; height:100%; object-fit:cover; min-height:220px; filter:sepia(10%); transition:filter 0.4s; }
  .ap-step:hover .ap-step-img { filter:sepia(0%); }
  .ap-step-body { padding:36px 32px; display:flex; flex-direction:column; justify-content:center; }
  .ap-step-num { font-family:'Playfair Display',serif; font-size:42px; font-weight:700; color:var(--ash); line-height:1; margin-bottom:12px; }
  .ap-step-title { font-family:'Playfair Display',serif; font-size:20px; font-weight:700; color:var(--walnut); margin-bottom:10px; }
  .ap-step-desc { font-size:13px; line-height:1.8; color:var(--oak); }

  /* FOOTER */
  .ap-footer {
    background:var(--walnut); padding:44px 80px;
    display:flex; justify-content:space-between; align-items:center;
  }
  .ap-footer-brand { font-family:'Playfair Display',serif; font-size:18px; color:var(--linen); }
  .ap-footer-brand span { color:var(--gold); }
  .ap-footer-copy { font-size:12px; color:var(--muted); letter-spacing:1px; }

  /* RESPONSIVE */
  @media(max-width:900px){
    .ap-nav { padding:14px 20px; }
    .ap-about { grid-template-columns:1fr; }
    .ap-about-text { padding:60px 24px 48px; }
    .ap-about-text::after { display:none; }
    .ap-about-img { min-height:55vw; }
    .ap-section { padding:64px 24px; }
    .ap-cust-grid { grid-template-columns:1fr; }
    .ap-team-grid { grid-template-columns:1fr; }
    .ap-process-grid { grid-template-columns:1fr; }
    .ap-step { grid-template-columns:1fr; }
    .ap-step-img { min-height:200px; }
    .ap-footer { flex-direction:column; gap:12px; text-align:center; padding:32px 24px; }
  }
`;

export default function About() {
  const [lang, setLang] = useState("en");
  const t = content[lang];

  return (
    <div className="ap">
      <style>{styles}</style>

      {/* NAV */}
      <nav className="ap-nav">
        <div className="ap-nav-left">
          <div className="ap-logo">
            {lang === "en" ? <>Kāṭh<span>Works</span></> : <>काठ<span>वर्क्स</span></>}
          </div>
          <div className="ap-tagline">{t.nav.tagline}</div>
        </div>
        <button className="ap-lang-btn" onClick={() => setLang(lang === "en" ? "ne" : "en")}>
          {t.langBtn}
        </button>
      </nav>

      {/* ABOUT */}
      <section className="ap-about">
        <div className="ap-about-text">
          <div className="ap-eyebrow">{t.about.eyebrow}</div>
          <h1 className="ap-h1">{t.about.title}</h1>
          <p className="ap-sub">{t.about.sub}</p>
          <div className="ap-stats">
            {t.about.stats.map((s, i) => (
              <div className="ap-stat" key={i}>
                <span className="ap-stat-num">{s.num}</span>
                <span className="ap-stat-lbl">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="ap-about-img">
          <img
            src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&q=85"
            alt="Handcrafted furniture workshop"
          />
        </div>
      </section>

      {/* CUSTOMERS */}
      <section className="ap-section">
        <div className="ap-sec-head">
          <span className="ap-sec-eyebrow">{t.customers.eyebrow}</span>
          <h2 className="ap-sec-title">{t.customers.title}</h2>
          <p className="ap-sec-sub">{t.customers.sub}</p>
          <div className="ap-divider"></div>
        </div>
        <div className="ap-cust-grid">
          {t.customers.types.map((c, i) => (
            <div className="ap-cust-card" key={i}>
              <span className="ap-cust-icon">{c.icon}</span>
              <div className="ap-cust-title">{c.title}</div>
              <p className="ap-cust-desc">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CORE TEAM */}
      <section className="ap-section ap-section-linen">
        <div className="ap-sec-head">
          <span className="ap-sec-eyebrow">{t.team.eyebrow}</span>
          <h2 className="ap-sec-title">{t.team.title}</h2>
          <p className="ap-sec-sub">{t.team.sub}</p>
          <div className="ap-divider"></div>
        </div>
        <div className="ap-team-grid">
          {t.team.members.map((m, i) => (
            <div className="ap-team-card" key={i}>
              <img className="ap-team-img" src={m.img} alt={m.name} />
              <div className="ap-team-body">
                <div className="ap-team-name">{m.name}</div>
                <span className="ap-team-role">{m.role}</span>
                <p className="ap-team-bio">{m.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="ap-section">
        <div className="ap-sec-head">
          <span className="ap-sec-eyebrow">{t.process.eyebrow}</span>
          <h2 className="ap-sec-title">{t.process.title}</h2>
          <p className="ap-sec-sub">{t.process.sub}</p>
          <div className="ap-divider"></div>
        </div>
        <div className="ap-process-grid">
          {t.process.steps.map((s, i) => (
            <div className="ap-step" key={i}>
              <img className="ap-step-img" src={s.img} alt={s.title} />
              <div className="ap-step-body">
                <div className="ap-step-num">{s.num}</div>
                <div className="ap-step-title">{s.title}</div>
                <p className="ap-step-desc">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="ap-footer">
        <div className="ap-footer-brand">
          {lang === "en" ? <>Kāṭh<span>Works</span></> : <>काठ<span>वर्क्स</span></>}
        </div>
        <div className="ap-footer-copy">{t.footer.copy}</div>
      </footer>
    </div>
  );
}