import React, { useEffect, useRef, useState } from 'react'

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Inter:wght@300;400;500;600&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --walnut:    #3B2A1A;
    --oak:       #7B5B3A;
    --linen:     #F5F0E8;
    --ash:       #E8E0D4;
    --gold:      #C49A3C;
    --sage:      #6B7C5C;
    --charcoal:  #2C2C2C;
    --white:     #FDFCFA;
  }

  .furniture-page {
    font-family: 'Inter', sans-serif;
    background: var(--white);
    color: var(--charcoal);
    overflow-x: hidden;
  }

  /* ── NAV ── */
  .nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    display: flex; justify-content: space-between; align-items: center;
    padding: 20px 60px;
    background: rgba(253,252,250,0.92);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--ash);
  }
  .nav-logo {
    font-family: 'Playfair Display', serif;
    font-size: 22px; font-weight: 700; color: var(--walnut);
    letter-spacing: 1px;
  }
  .nav-logo span { color: var(--gold); }
  .nav-tagline {
    font-size: 11px; color: var(--oak); letter-spacing: 2px;
    text-transform: uppercase;
  }

  /* ── HERO ── */
  .hero {
    min-height: 100vh;
    display: grid; grid-template-columns: 1fr 1fr;
    padding-top: 80px;
  }
  .hero-content {
    display: flex; flex-direction: column; justify-content: center;
    padding: 80px 60px 80px 80px;
    background: var(--linen);
    position: relative;
  }
  .hero-content::after {
    content: '';
    position: absolute; right: -1px; top: 0; bottom: 0; width: 1px;
    background: var(--gold);
  }
  .hero-eyebrow {
    font-size: 11px; letter-spacing: 4px; text-transform: uppercase;
    color: var(--gold); margin-bottom: 24px; display: flex; align-items: center; gap: 12px;
  }
  .hero-eyebrow::before {
    content: ''; display: block; width: 32px; height: 1px; background: var(--gold);
  }
  .hero-headline {
    font-family: 'Playfair Display', serif;
    font-size: clamp(40px, 5vw, 68px);
    line-height: 1.1; font-weight: 700; color: var(--walnut);
    margin-bottom: 12px;
  }
  .hero-headline-ne {
    font-family: 'Playfair Display', serif;
    font-size: clamp(22px, 2.5vw, 32px);
    line-height: 1.3; font-weight: 400; font-style: italic;
    color: var(--oak); margin-bottom: 32px;
  }
  .hero-desc-en {
    font-size: 16px; line-height: 1.8; color: var(--oak);
    max-width: 420px; margin-bottom: 10px;
  }
  .hero-desc-ne {
    font-size: 14px; line-height: 1.9; color: #9B8060;
    max-width: 420px; margin-bottom: 48px;
  }
  .hero-cta {
    display: inline-flex; align-items: center; gap: 12px;
    background: var(--walnut); color: var(--linen);
    padding: 16px 36px; font-size: 13px; letter-spacing: 2px;
    text-transform: uppercase; border: none; cursor: pointer;
    transition: background 0.3s;
    text-decoration: none; width: fit-content;
  }
  .hero-cta:hover { background: var(--gold); color: var(--walnut); }
  .hero-cta-arrow { font-size: 18px; }

  .hero-image {
    position: relative; overflow: hidden;
    background: var(--walnut);
  }
  .hero-image img {
    width: 100%; height: 100%; object-fit: cover;
    opacity: 0.85;
    transition: transform 8s ease;
  }
  .hero-image:hover img { transform: scale(1.04); }
  .hero-image-label {
    position: absolute; bottom: 40px; left: 40px;
    background: rgba(59,42,26,0.85); color: var(--gold);
    padding: 12px 20px; font-size: 11px; letter-spacing: 3px;
    text-transform: uppercase;
  }
  .hero-stat-bar {
    display: flex; gap: 0;
    background: var(--walnut);
  }
  .hero-stat {
    flex: 1; padding: 28px 32px; border-right: 1px solid rgba(255,255,255,0.1);
    text-align: center;
  }
  .hero-stat:last-child { border-right: none; }
  .hero-stat-num {
    font-family: 'Playfair Display', serif;
    font-size: 32px; color: var(--gold); display: block; font-weight: 700;
  }
  .hero-stat-label-en { font-size: 10px; color: #C8B99A; letter-spacing: 2px; text-transform: uppercase; display: block; margin-top: 4px; }
  .hero-stat-label-ne { font-size: 10px; color: #9B8060; display: block; }

  /* ── SECTION COMMONS ── */
  .section { padding: 100px 80px; }
  .section-alt { background: var(--linen); }

  .section-header { text-align: center; margin-bottom: 72px; }
  .section-eyebrow {
    font-size: 10px; letter-spacing: 5px; text-transform: uppercase;
    color: var(--gold); margin-bottom: 16px; display: block;
  }
  .section-title-en {
    font-family: 'Playfair Display', serif;
    font-size: clamp(32px, 4vw, 52px); font-weight: 700;
    color: var(--walnut); margin-bottom: 8px; line-height: 1.15;
  }
  .section-title-ne {
    font-family: 'Playfair Display', serif;
    font-size: clamp(18px, 2vw, 26px); font-style: italic;
    color: var(--oak); margin-bottom: 20px;
  }
  .section-divider {
    width: 48px; height: 2px; background: var(--gold);
    margin: 0 auto;
  }

  /* ── TEAM ── */
  .team-grid {
    display: grid; grid-template-columns: repeat(3, 1fr);
    gap: 2px; background: var(--ash);
  }
  .team-card {
    background: var(--white);
    position: relative; overflow: hidden;
    cursor: default;
    transition: transform 0.3s;
  }
  .team-card:hover { transform: translateY(-4px); z-index: 2; }
  .team-card-img {
    width: 100%; aspect-ratio: 3/4; object-fit: cover;
    display: block; filter: sepia(15%);
    transition: filter 0.4s;
  }
  .team-card:hover .team-card-img { filter: sepia(0%); }
  .team-card-body {
    padding: 24px 28px 32px;
    border-top: 2px solid var(--gold);
  }
  .team-name-en {
    font-family: 'Playfair Display', serif;
    font-size: 20px; font-weight: 700; color: var(--walnut);
    margin-bottom: 2px;
  }
  .team-name-ne {
    font-size: 12px; color: var(--oak); margin-bottom: 10px;
    font-style: italic;
  }
  .team-role-en {
    font-size: 10px; letter-spacing: 3px; text-transform: uppercase;
    color: var(--gold); margin-bottom: 6px; display: block;
  }
  .team-role-ne { font-size: 11px; color: #9B8060; display: block; margin-bottom: 14px; }
  .team-bio-en { font-size: 13px; line-height: 1.7; color: var(--oak); margin-bottom: 6px; }
  .team-bio-ne { font-size: 12px; line-height: 1.8; color: #B0977A; }

  /* ── HISTORY ── */
  .history-intro {
    display: grid; grid-template-columns: 1fr 1fr;
    gap: 80px; align-items: center; margin-bottom: 80px;
  }
  .history-text-en {
    font-size: 17px; line-height: 1.9; color: var(--oak); margin-bottom: 16px;
  }
  .history-text-ne {
    font-size: 14px; line-height: 2; color: #B0977A;
  }
  .history-feature-img {
    width: 100%; aspect-ratio: 4/3; object-fit: cover;
    filter: sepia(10%);
  }

  .timeline { position: relative; padding-left: 48px; }
  .timeline::before {
    content: ''; position: absolute; left: 0; top: 0; bottom: 0;
    width: 1px; background: linear-gradient(to bottom, var(--gold), transparent);
  }
  .timeline-item {
    position: relative; padding-bottom: 56px;
  }
  .timeline-item:last-child { padding-bottom: 0; }
  .timeline-dot {
    position: absolute; left: -52px; top: 6px;
    width: 10px; height: 10px; border-radius: 50%;
    background: var(--gold); border: 2px solid var(--linen);
    box-shadow: 0 0 0 3px var(--gold);
  }
  .timeline-year {
    font-family: 'Playfair Display', serif;
    font-size: 13px; color: var(--gold); letter-spacing: 3px;
    margin-bottom: 8px; display: block;
  }
  .timeline-title-en {
    font-family: 'Playfair Display', serif;
    font-size: 22px; font-weight: 700; color: var(--walnut);
    margin-bottom: 4px;
  }
  .timeline-title-ne {
    font-size: 13px; font-style: italic; color: var(--oak);
    margin-bottom: 12px; display: block;
  }
  .timeline-body-en { font-size: 14px; line-height: 1.8; color: var(--oak); margin-bottom: 6px; }
  .timeline-body-ne { font-size: 12px; line-height: 1.9; color: #B0977A; }

  /* ── FOOTER ── */
  .footer {
    background: var(--walnut); padding: 48px 80px;
    display: flex; justify-content: space-between; align-items: center;
  }
  .footer-brand {
    font-family: 'Playfair Display', serif;
    font-size: 20px; color: var(--linen);
  }
  .footer-brand span { color: var(--gold); }
  .footer-copy { font-size: 12px; color: #9B8060; letter-spacing: 1px; }

  /* ── RESPONSIVE ── */
  @media (max-width: 900px) {
    .nav { padding: 16px 24px; }
    .hero { grid-template-columns: 1fr; }
    .hero-content { padding: 60px 24px 48px; }
    .hero-image { min-height: 60vw; }
    .section { padding: 72px 24px; }
    .team-grid { grid-template-columns: 1fr; }
    .history-intro { grid-template-columns: 1fr; gap: 40px; }
    .footer { flex-direction: column; gap: 16px; text-align: center; padding: 40px 24px; }
  }
`

const teamMembers = [
  {
    nameEn: 'Nishan Bastola',
    nameNe: 'Nishan Bastola',
    roleEn: 'Founder & Master Craftsman',
    roleNe: 'संस्थापक र मुख्य कारीगर',
    bioEn: 'With over 30 years of experience in traditional Nepali woodworking, Nishan blends ancient joinery techniques with modern sensibility.',
    bioNe: '३० वर्षभन्दा बढीको अनुभव सहित, निशान बास्तोला ले परम्परागत नेपाली काठको काम र आधुनिक शैलीलाई एकसाथ जोड्नुहुन्छ।',
    img: 'src/Image/540466938_1466917641125273_1033093452956241126_n.jpg',
  },
  {
    nameEn: 'Sunita Tamang',
    nameNe: 'सुनिता तामाङ',
    roleEn: 'Lead Designer',
    roleNe: 'प्रमुख डिजाइनर',
    bioEn: 'Sunita draws inspiration from Himalayan geometry and natural materials to create furniture that feels both timeless and alive.',
    bioNe: 'सुनिताले हिमालयन ज्यामिति र प्राकृतिक सामग्रीबाट प्रेरणा लिएर कालातीत फर्निचर सिर्जना गर्नुहुन्छ।',
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80',
  },
  {
    nameEn: 'Bikash Poudel',
    nameNe: 'विकाश पौडेल',
    roleEn: 'Head of Restoration',
    roleNe: 'पुनर्स्थापना प्रमुख',
    bioEn: 'Bikash specialises in breathing new life into heirloom pieces, preserving the soul of antique furniture for future generations.',
    bioNe: 'विकाशले पुरानो फर्निचरलाई नयाँ जीवन दिन विशेषज्ञता राख्नुहुन्छ, भविष्यका पुस्ताका लागि सम्पदा जोगाउनुहुन्छ।',
    img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=80',
  },
]

const historyItems = [
  {
    year: '1991',
    titleEn: 'A Workshop in Belbari',
    titleNe: 'भक्तपुरमा एउटा कार्यशाला',
    bodyEn: 'Arjun Shrestha opened a small workshop in the heart of Bhaktapur\'s artisan quarter, handcrafting traditional Newari furniture with reclaimed sal wood.',
    bodyNe: 'अर्जुन श्रेष्ठले भक्तपुरको कारीगर क्षेत्रमा एउटा सानो कार्यशाला खोल्नुभयो र पुनः प्राप्त साल काठबाट परम्परागत नेवारी फर्निचर बनाउनुभयो।',
  },
  {
    year: '2002',
    titleEn: 'Growing Into Kathmandu',
    titleNe: 'काठमाडौंमा विस्तार',
    bodyEn: 'Demand outgrew the workshop. We opened our first showroom in Patan, combining Newari craft with contemporary Scandinavian minimalism.',
    bodyNe: 'मागले कार्यशालाको क्षमता नाघ्यो। हामीले पाटनमा पहिलो शोरुम खोल्यौं, नेवारी शिल्पलाई समकालीन स्क्यान्डिनेभियन न्यूनतमवादसँग मिलाउँदै।',
  },
  {
    year: '2010',
    titleEn: 'The Timber Pledge',
    titleNe: 'काठ प्रतिज्ञा',
    bodyEn: 'We committed to sourcing only from FSC-certified forests and reclaimed timber, making sustainability the backbone of every piece we build.',
    bodyNe: 'हामीले केवल FSC-प्रमाणित जंगल र पुनः प्राप्त काठबाट मात्र सामग्री लिने प्रतिज्ञा गर्‍यौं, दिगोपनलाई हाम्रो प्रत्येक काम को आधार बनाउँदै।',
  },
  {
    year: '2018',
    titleEn: 'International Recognition',
    titleNe: 'अन्तर्राष्ट्रिय मान्यता',
    bodyEn: 'Featured at Milan Design Week, our Himalayan Joinery collection earned a place on the global stage, bringing Nepali woodworking tradition to the world.',
    bodyNe: 'मिलान डिजाइन वीकमा प्रदर्शित, हाम्रो हिमालयन जोइनरी संग्रहले विश्व मञ्चमा स्थान पायो र नेपाली काठ कला विश्वमाझ पुर्‍यायो।',
  },
  {
    year: '2024',
    titleEn: 'Crafting the Future',
    titleNe: 'भविष्य निर्माण',
    bodyEn: 'Today, three generations of craftspeople work side by side in our Bhaktapur atelier — honouring the past while designing for tomorrow.',
    bodyNe: 'आज, हाम्रो भक्तपुर एटेलियरमा तीन पुस्ताका कारीगरहरू एकसाथ काम गर्छन् — विगतलाई सम्मान गर्दै भोलिको लागि डिजाइन गर्दै।',
  },
]

const Middle = () => {
  const heroImgRef = useRef(null)

  return (
    <div className="furniture-page">
      <style>{styles}</style>

   

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-eyebrow">Est. 1991 · Belbari, Nepal</div>
          <h1 className="hero-headline">
            Furniture Born<br />from the Forest.
          </h1>
          <p className="hero-headline-ne">जंगलबाट जन्मेको फर्निचर।</p>
          <p className="hero-desc-en">
            "From Our Hands to Your Home — Furniture Made with Pride, Built to Last."
          </p>
          <p className="hero-desc-ne">
           घरलाई केवल सजाउनु होइन, जीवनभरका सम्झनाहरू बस्ने ठाउँ बनाऔँ।

हामी बनाउँछौँ यस्तो फर्निचर, जसले आराम, सौन्दर्य र विश्वासलाई पुस्तौँसम्म जोगाइराख्छ।
          </p>
          <a className="hero-cta" href="#">
            Explore Collection <span className="hero-cta-arrow">→</span>
          </a>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="hero-image" style={{ flex: 1 }}>
            <img
              ref={heroImgRef}
              src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&q=85"
              alt="Handcrafted wooden furniture in warm light"
            />
            <div className="hero-image-label">Himalayan Joinery Collection</div>
          </div>
          <div className="hero-stat-bar">
            {[
              { num: '33+', en: 'Years', ne: 'वर्ष' },
              { num: '4,200', en: 'Pieces Made', ne: 'टुक्राहरू' },
              { num: '12', en: 'Countries', ne: 'देशहरू' },
            ].map((s, i) => (
              <div className="hero-stat" key={i}>
                <span className="hero-stat-num">{s.num}</span>
                <span className="hero-stat-label-en">{s.en}</span>
                <span className="hero-stat-label-ne">{s.ne}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section className="section">
        <div className="section-header">
          <span className="section-eyebrow">The People Behind Every Piece</span>
          <h2 className="section-title-en">Our Core Team</h2>
          <p className="section-title-ne">हाम्रो मुख्य टोली</p>
          <div className="section-divider"></div>
        </div>

        <div className="team-grid">
          {teamMembers.map((m, i) => (
            <div className="team-card" key={i}>
              <img className="team-card-img" src={m.img} alt={m.nameEn} />
              <div className="team-card-body">
                <div className="team-name-en">{m.nameEn}</div>
                <div className="team-name-ne">{m.nameNe}</div>
                <span className="team-role-en">{m.roleEn}</span>
                <span className="team-role-ne">{m.roleNe}</span>
                <p className="team-bio-en">{m.bioEn}</p>
                <p className="team-bio-ne">{m.bioNe}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── HISTORY ── */}
      <section className="section section-alt">
        <div className="section-header">
          <span className="section-eyebrow">Three Decades of Craft</span>
          <h2 className="section-title-en">Our History</h2>
          <p className="section-title-ne">हाम्रो इतिहास</p>
          <div className="section-divider"></div>
        </div>

        <div className="history-intro">
          <div>
            <p className="history-text-en">
               मेरो नाम निशान बास्तोला हो। आज म सफल फर्निचर व्यवसायीको रूपमा चिनिएको भए पनि मेरो यात्रा सजिलो थिएन। यो कथा संघर्ष, मेहनत, इमानदारी र ग्राहकप्रतिको विश्वासको कथा हो।

सानैदेखि मलाई आफ्नै व्यवसाय गर्ने ठूलो सपना थियो। आर्थिक अवस्था सामान्य थियो, तर मनमा ठूलो लक्ष्य थियो—"आफ्नो मेहनतले केही यस्तो काम गर्ने, जसले परिवारको मात्र होइन समाजको पनि सम्मान बढाओस्।" यही सोचका साथ मैले फर्निचर व्यवसायमा पाइला टेकेको थिएँ।

सुरुवाती दिनहरू निकै चुनौतीपूर्ण थिए। सीमित पूँजी, थोरै उपकरण र केही ग्राहकको भरोसामा मैले आफ्नो सानो फर्निचर पसल सुरु गरेँ। कहिलेकाहीँ ग्राहक नआउने, सामान बिक्री नहुने र व्यवसाय चलाउन कठिन हुने अवस्था पनि आयो। धेरैले "यो व्यवसायबाट सफल हुन गाह्रो छ" भनेर निरुत्साहित समेत गरे। तर मैले हार मानिनँ।

मैले एउटा कुरा कहिल्यै बिर्सिनँ—ग्राहक नै व्यवसायको भगवान् हुन्। त्यसैले प्रत्येक फर्निचरमा गुणस्तर, मजबुती र आकर्षक डिजाइन दिन सधैं प्रयास गरें। ग्राहकको आवश्यकता बुझेर काम गर्न थालेँ। उनीहरूको सन्तुष्टि नै मेरो सफलताको आधार बन्यो।

दिनरातको अथक मेहनत, इमानदार सेवा र ग्राहकको विश्वासले बिस्तारै मेरो व्यवसाय अगाडि बढ्न थाल्यो। सानो पसलबाट सुरु भएको यात्रा आज धेरै ग्राहकको रोजाइ बन्न सफल भएको छ। आज मेरो कम्पनीले उत्कृष्ट सोफा, बेड, डाइनिङ सेट, आल्मारी लगायत विभिन्न आधुनिक तथा गुणस्तरीय फर्निचर उत्पादन र बिक्री गर्दै आएको छ।

मेरो सफलताको पछाडि मेरो परिवारको साथ, कर्मचारीहरूको मेहनत र ग्राहकहरूको अटल विश्वास रहेको छ। उनीहरूबिना यो सम्भव हुने थिएन। त्यसैले म सधैं सबैप्रति कृतज्ञ छु।

आज पनि मेरो लक्ष्य केवल व्यापार गरेर नाफा कमाउनु मात्र होइन, नेपाली ग्राहकलाई गुणस्तरीय फर्निचर उचित मूल्यमा उपलब्ध गराउनु, रोजगारी सिर्जना गर्नु र नेपाली फर्निचर उद्योगलाई अझ उचाइमा पुर्‍याउनु हो।

"सफलता एकै दिनमा प्राप्त हुँदैन। निरन्तर मेहनत, धैर्यता र इमानदार प्रयासले असम्भव देखिएको सपना पनि एक दिन वास्तविकतामा बदलिन्छ।"

यो मेरो मात्र कथा होइन, ठूलो सपना देख्ने र त्यसलाई पूरा गर्न निरन्तर संघर्ष गर्ने प्रत्येक नेपाली युवाको कथा हो।

– निशान बास्तोला
संस्थापक तथा सञ्चालक
निशान फर्निचर उद्योग
            </p>
            <p className="history-text-ne">
              काठवर्क्स एउटा बोर्डरुममा बनेको थिएन — यो भक्तपुरको साँघुरो गल्लीमा
              आरा र परम्पराबाट हुर्केको हो जहाँ श्रेष्ठ परिवारका तीन पुस्ताले काठलाई
              सम्पदामा रूपान्तरण गरे। हाम्रो इतिहास एउटा शिल्पको कथा हो जुन
              समयले गुमाउन सकेन।
            </p>
          </div>
          <img
            className="history-feature-img"
            src="https://images.unsplash.com/photo-1416339306562-f3d12fefd36f?w=900&q=80"
            alt="Craftsman at work in a timber workshop"
          />
        </div>

        <div className="timeline">
          {historyItems.map((h, i) => (
            <div className="timeline-item" key={i}>
              <div className="timeline-dot"></div>
              <span className="timeline-year">{h.year}</span>
              <div className="timeline-title-en">{h.titleEn}</div>
              <span className="timeline-title-ne">{h.titleNe}</span>
              <p className="timeline-body-en">{h.bodyEn}</p>
              <p className="timeline-body-ne">{h.bodyNe}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-brand">Kāṭh<span>Works</span></div>
        <div className="footer-copy">© 2024 · Bhaktapur, Nepal · नेपाल</div>
      </footer>
    </div>
  )
}

export default Middle