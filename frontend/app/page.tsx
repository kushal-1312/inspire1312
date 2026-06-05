'use client';

import React, { useState } from 'react';

export default function Home() {
  const [activeTab, setActiveTab] = useState('industrial');
  const [formData, setFormData] = useState({ name: '', company: '', nature: '', geography: '', message: '' });
  const [consent, setConsent] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState('IDLE');

  // Organized & Fully Completed Industry Verticals Matrix
  const sectors = {
    industrial: {
      title: "Advanced Manufacturing, Materials & Heavy Operations",
      desc: "Supporting industrial promoters and global operations managers in navigating capacity expansions, asset-heavy scaling, and advanced green plant infrastructure.",
      verticals: "Precision Manufacturing, Heavy Engineering, Specialty Chemicals, Metallurgy & Materials Processing, Construction Infrastructure, and Turnkey Engineering Contracts.",
      mandates: "Plant Head, Chief Operating Officer (COO), Operations Director, Manufacturing Excellence Lead, and Quality Assurance/HSE Heads."
    },
    mobility: {
      title: "Automobile Corridors & Future Mobility Systems",
      desc: "Mapping talent for classical automotive value chains transforming rapidly under electrification, autonomous architectures, and advanced mechanical systems.",
      verticals: "Automotive OEMs, Component Manufacturing, Tier-1 & Tier-2 Industrial Suppliers, Electric Vehicle (EV) Powertrains, and Smart Logistics Fleet Integration.",
      mandates: "Global Sourcing Director, Head of Engineering, Component Design Lead, EV Infrastructure Program Manager, and Procurement Lead."
    },
    freight: {
      title: "Freight, Shipping, Insurance & Supply Chain Networks",
      desc: "Securing executives who build resilient global distribution channels, mitigate risk via structural insurance assets, and optimize cross-border shipping nodes.",
      verticals: "Global Freight Forwarding, Maritime Shipping Lines, Commercial Insurance Underwriting, Third-Party Logistics (3PL), and Multi-Modal Transit Infrastructure.",
      mandates: "Chief Supply Chain Officer (CSCO), Freight Sourcing Director, Risk Management Head, Regional Logistics Lead, and Marine Operations Advisory."
    },
    deeptech: {
      title: "IT, ITES, Semiconductor Design & Cognitive Tech",
      desc: "Identifying elite digital leaders capable of turning infrastructure modernization and artificial intelligence models into secure, margin-protective enterprise strategies.",
      verticals: "IT Architecture, ITES Delivery Platforms, Semiconductor Design (VLSI), Enterprise Software-as-a-Service (SaaS), Cloud Infrastructure, and Cognitive AI Engineering Systems.",
      mandates: "Chief Technology Officer (CTO), Chief Information Officer (CIO), Software Engineering Director, AI Implementation Lead, and Technical VP."
    },
    governance: {
      title: "Corporate Finance, Legal Services & Board Governance",
      desc: "Advising managing partners and private equity desks on appointing absolute guardians of corporate capital, complex commercial litigation, and regulatory compliance frameworks.",
      verticals: "National & International Law Firms, Corporate Legal Departments, Private Equity Portfolio Assets, Large Scale Family Offices, and Merchant Banking Entities.",
      mandates: "Managing Partner, Chief Financial Officer (CFO), Corporate General Counsel, Legal & Compliance Head, Chief Investment Officer (CIO), and Governance Lead."
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSecureSubmission = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) return;
    setSubmissionStatus('PROCESSING');

    try {
      const targetEndpoint = process.env.NEXT_PUBLIC_API_URL || 'https://api.inspireconsultancy.com/v1/secure-briefing';
      const transitResponse = await fetch(targetEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (transitResponse.ok) {
        setSubmissionStatus('SUCCESS');
        setFormData({ name: '', company: '', nature: '', geography: '', message: '' });
        setConsent(false);
      } else {
        setSubmissionStatus('ERROR');
      }
    } catch (err) {
      setSubmissionStatus('ERROR');
    }
  };

  return (
    <div className="bg-white text-[#1F2937] font-sans antialiased selection:bg-[#00C853] selection:text-[#11141A]">
      
      {/* Top Header Bar */}
      <header className="sticky top-0 z-50 bg-[#11141A] border-b border-white/5 px-6 py-5">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <a href="#" className="flex items-center gap-3">
  <img
    src="/logo.png"
    alt="Inspire Logo"
    className="h-6 w-auto"
  />
  <span className="font-serif text-white text-xl font-bold tracking-widest">
    INSPIRE<span className="text-[#00C853]">.</span>
  </span>
</a>
          <nav className="hidden md:flex space-x-8">
            {['about', 'capabilities', 'sectors', 'methodology', 'contact'].map((item) => (
              <a
  key={item}
  href={`#${item}`}
  className="text-white text-xs font-semibold uppercase tracking-wider hover:text-[#00C853] transition-colors duration-300"
>
                {item}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* Hero Canvas Area with Architectural Graphics */}
      <section className="bg-gradient-to-b from-[#11141A] to-[#1A222F] text-white py-40 px-6 border-b-4 border-[#00C853] relative">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="max-w-3xl">
            <span className="inline-block text-xs font-bold text-[#00C853] uppercase tracking-[3px] border-l-2 border-[#00C853] pl-3 mb-6">
              Executive Search & Board Advisory Since 2018
            </span>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.15] mb-8">
              Leaders Shape the Future.<br />We Help You Find Them.
            </h1>
            <p className="text-xl text-[#D1D5DB] font-light leading-relaxed mb-12 max-w-2xl">
              In an era defined by compounding disruption, macroeconomic volatility, and rapid technological transformation, leadership is no longer merely a corporate support function; it is the ultimate strategic differentiator.
            </p>
            <div className="flex flex-wrap gap-5">
              <a href="#contact" className="bg-[#00C853] text-[#11141A] px-9 py-4 text-xs font-semibold uppercase tracking-wider transition-all duration-300 hover:bg-white hover:-translate-y-0.5">
                Discuss A Mandate
              </a>
              <a href="#contact" className="border border-[#9CA3AF] text-white px-9 py-4 text-xs font-semibold uppercase tracking-wider transition-all duration-300 hover:bg-white/10 hover:border-[#00C853] hover:text-[#00C853] hover:-translate-y-0.5">
                Connect Confidentially
              </a>
            </div>
          </div>

          {/* Visual Asset 1: Abstract Executive Network Illustration (Inline SVG) */}
          <div className="hidden lg:block w-[380px] h-[380px] opacity-20 border border-white/10 p-6 relative">
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#00C853]"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#00C853]"></div>
            <svg viewBox="0 0 100 100" className="w-full h-full stroke-[#D1D5DB] stroke-[0.5] fill-none">
              <circle cx="50" cy="50" r="40" className="stroke-dashed opacity-40" />
              <circle cx="50" cy="50" r="25" />
              <path d="M50 10 L50 90 M10 50 L90 50 M22 22 L78 78 M22 78 L78 22" className="opacity-30" />
              <circle cx="50" cy="25" r="3" className="fill-[#00C853]" />
              <circle cx="25" cy="50" r="3" className="fill-[#00C853]" />
              <circle cx="75" cy="50" r="3" className="fill-[#00C853]" />
              <circle cx="50" cy="75" r="3" className="fill-[#00C853]" />
              <circle cx="50" cy="50" r="5" className="fill-white" />
            </svg>
          </div>
        </div>
      </section>

      {/* Split Comparison Frame */}
      <section id="about" className="flex flex-col md:flex-row bg-[#11141A] text-white border-b border-white/5">
        <div className="flex-1 p-16 md:p-24 bg-[#171B24] border-b md:border-b-0 md:border-r border-white/5">
          <h3 className="text-2xl font-semibold text-[#9CA3AF] tracking-tight mb-6">Conventional Recruitment</h3>
          <p className="text-lg text-[#D1D5DB] leading-relaxed">
            High-volume, database-driven vacancy filling designed to process broad candidate pools for standard execution frameworks.
          </p>
        </div>
        <div className="flex-1 p-16 md:p-24">
          <h3 className="text-2xl font-semibold text-white tracking-tight mb-6 border-l-3 border-[#00C853] pl-4">
            Inspire Executive Search
          </h3>
          <p className="text-lg text-[#D1D5DB] leading-relaxed">
            Insight-driven, market-mapped leadership advisory. We dissect the mandate, map the baseline competitor landscape, and engage high-calibre passive talent directly.
          </p>
        </div>
      </section>

      {/* Motto Quote Section */}
      <div className="max-w-5xl mx-auto py-24 px-6 text-center text-2xl font-normal text-[#11141A] border-b border-[#E5E7EB] leading-relaxed">
        "Our work begins where ordinary recruitment ends. We focus on business-critical mandates where the cost of a wrong hire is too high to calculate."
      </div>

      {/* Corporate Philosophy Assertions with Graphic Anchors */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-20">
        <div className="border-l-3 border-[#00C853] pl-6 relative">
          <div className="absolute right-0 top-0 w-16 h-16 opacity-5 hidden lg:block">
            <svg viewBox="0 0 40 40" className="w-full h-full fill-current text-[#11141A]">
              <rect width="4" height="4" x="0" y="0" /><rect width="4" height="4" x="10" y="0" /><rect width="4" height="4" x="20" y="0" /><rect width="4" height="4" x="30" y="0" />
              <rect width="4" height="4" x="0" y="10" /><rect width="4" height="4" x="10" y="10" /><rect width="4" height="4" x="20" y="10" /><rect width="4" height="4" x="30" y="10" />
              <rect width="4" height="4" x="0" y="20" /><rect width="4" height="4" x="10" y="20" /><rect width="4" height="4" x="20" y="20" /><rect width="4" height="4" x="30" y="20" />
            </svg>
          </div>
          <h3 className="text-3xl font-semibold text-[#11141A] tracking-tight mb-5">Systematic Accomplishment Frameworks</h3>
          <p className="text-lg text-[#4B5563] leading-relaxed mb-4">
            The individuals capable of leading your enterprise through a structural transition are rarely looking for their next role. They are currently fully engaged, anchoring a competitor's business, navigating a market disruption, or driving capital efficiency elsewhere.
          </p>
          <p className="text-lg text-[#4B5563] leading-relaxed">
            They do not respond to job postings, and they do not reside in standard databases. Engaging them requires a level of industry credibility, intellectual peerage, and nuanced positioning that conventional recruitment cannot provide.
          </p>
        </div>
        <div className="border-l-3 border-[#00C853] pl-6">
          <h3 className="text-3xl font-semibold text-[#11141A] tracking-tight mb-5">De-risking Senior Appointments</h3>
          <p className="text-lg text-[#4B5563] leading-relaxed mb-4">
            A mismatch at the executive layer impacts corporate momentum, partner trust, and shareholder metrics. True talent mapping looks past resumes to evaluate hidden performance variables.
          </p>
          <p className="text-lg text-[#4B5563] leading-relaxed">
            Our evaluation infrastructure measures real-world operational execution, leadership stamina under market constraints, and the strategic agility needed to drive outstanding corporate performance.
          </p>
        </div>
      </section>

      {/* Advisory Capabilities Grid */}
      <section id="capabilities" className="bg-[#F4F6F8] border-t border-b border-[#E5E7EB] py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-[#11141A] tracking-tight mb-4">Our Advisory Capabilities</h2>
            <p className="text-lg text-[#6B7280]">Synchronizing executive alignment, boardroom parameters, and foundational governance architecture.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { t: 'Executive Search Advisory', p: 'Targeting and securing critical leaders, C-suite officers, and highly specialized managing partners for corporate boards.', l: ['Blinded Talent Intelligence', 'Global Compensation Mapping', 'Board-Level Access'], icon: 'M12 4.5v15m7.5-7.5h-15' },
              { t: 'Leadership Assessment', p: 'Evaluating executives using metrics grounded in operational agility, behavioral resilience, and strategic clarity.', l: ['Boardroom Stamina Analysis', 'Cultural Agility Calibration', 'Success Profile Benchmarking'], icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
              { t: 'Succession Advisory', p: 'De-risking long-term enterprise value by engineering crystal-clear, step-by-step internal and external talent benches.', l: ['Promoter Continuity Mapping', 'Pipeline Security Audits', 'Emergency Vacancy Benches'], icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' }
            ].map((item, idx) => (
              <div key={idx} className="border border-[#E5E7EB] p-10 bg-white transition-all duration-300 hover:border-[#00C853] hover:shadow-xl hover:-translate-y-1 group">
                <div className="w-10 h-10 mb-6 stroke-[#11141A] stroke-2 fill-none group-hover:stroke-[#00C853] transition-colors duration-300">
                  <svg viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d={item.icon} /></svg>
                </div>
                <h4 className="text-xl font-semibold text-[#11141A] mb-4">{item.t}</h4>
                <p className="text-[#4B5563] text-sm mb-6">{item.p}</p>
                <ul className="border-t border-[#E5E7EB] pt-5 space-y-3 text-xs font-medium text-[#11141A]">
                  {item.l.map(li => <li key={li} className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-[#00C853]"></span>{li}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mandate Dynamics Section */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-[#11141A] tracking-tight mb-4">Mandate Dynamics: When Enterprise Stakes Are High</h2>
          <p className="text-lg text-[#6B7280]">We translate complex corporate inflection points into precise leadership architectures, intervening when appointments directly impact organizational trajectory.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            { t: 'The Professionalization Transition', d: 'Guiding family-owned enterprises and promoter-led businesses through the delicate cultural shift of transitioning operational command to institutionalized, professional C-suite executives.' },
            { t: 'The Cross-Border Mandate', d: 'Mapping and engaging global talent capable of executing high-growth expansions, particularly within tight-deadline industrial, manufacturing, and future-mobility corridors across India and the UAE.' },
            { t: 'The Confidential Replacement', d: 'Managing high-risk leadership transitions where an incumbent replacement must be identified, evaluated, and secured under complete market invisibility to safeguard equity and internal stability.' },
            { t: 'The Transformation Pivot', d: 'Securing operational and technology leaders who treat infrastructure upgrades and advanced AI adoption not as speculative IT cost centers, but as defensive margin-protection strategies.' }
          ].map((item, idx) => (
            <div key={idx} className="border-l-4 border-[#11141A] p-8 bg-[#F4F6F8] hover:border-[#00C853] hover:bg-white transition-all duration-300">
              <h4 className="text-lg font-bold text-[#11141A] mb-2">{item.t}</h4>
              <p className="text-[#4B5563] text-sm leading-relaxed">{item.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Sector Tab Matrix */}
      <section id="sectors" className="bg-[#F4F6F8] border-t border-b border-[#E5E7EB] py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-4xl font-bold text-[#11141A] tracking-tight mb-3">Sector Specialization & Domain Depth</h2>
            <p className="text-lg text-[#6B7280]">Organized enterprise matrices covering key engineering, maritime, logistics, digital, and asset management practices.</p>
          </div>

          <div className="flex border-b border-[#E5E7EB] mb-12 overflow-x-auto whitespace-nowrap scrollbar-none">
            {Object.keys(sectors).map((key) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`px-6 py-4 text-xs font-bold uppercase tracking-wider transition-all duration-300 relative focus:outline-none ${
  activeTab === key
    ? 'text-[#11141A]'
    : 'text-[#6B7280] hover:text-[#11141A]'
}`}
              >
                {key === 'industrial' && 'Manufacturing & Engineering'}
                {key === 'mobility' && 'Automotive & Mobility'}
                {key === 'freight' && 'Freight, Logistics & Insurance'}
                {key === 'deeptech' && 'IT, ITES & Semiconductors'}
                {key === 'governance' && 'Legal & Corporate Governance'}
                {activeTab === key && <span className="absolute bottom-0 left-0 w-full h-[3px] bg-[#00C853]"></span>}
              </button>
            ))}
          </div>

          <div className="bg-white border border-[#E5E7EB] p-12 transition-all duration-500">
            <h3 className="text-3xl font-bold text-[#11141A] mb-4">{sectors[activeTab as keyof typeof sectors].title}</h3>
            <p className="text-lg text-[#4B5563] max-w-4xl mb-8">{sectors[activeTab as keyof typeof sectors].desc}</p>
            <div className="grid md:grid-cols-2 gap-8 border-t border-[#E5E7EB] pt-8 text-sm">
              <div>
                <strong className="text-xs uppercase tracking-wider text-[#11141A] block mb-2">Detailed Industry Verticals</strong>
                <p className="text-[#4B5563]">{sectors[activeTab as keyof typeof sectors].verticals}</p>
              </div>
              <div>
                <strong className="text-xs uppercase tracking-wider text-[#11141A] block mb-2">Core Mandates Placed</strong>
                <p className="text-[#4B5563]">{sectors[activeTab as keyof typeof sectors].mandates}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9-Phase Lifecycle Methodology Engine */}
      <section id="methodology" className="bg-[#11141A] text-white py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold tracking-tight mb-4">Our Search Methodology</h2>
            <p className="text-lg text-[#9CA3AF]">Balancing disciplined empirical market research with refined human judgment across an institutional lifecycle framework.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {[
              { p: 'Phase 01', t: 'Context Discovery', d: 'Deconstructing corporate priorities, growth paths, culture, and clear stakeholder expectations.' },
              { p: 'Phase 02', t: 'Mandate Definition', d: 'Formalizing core competencies, cultural non-negotiables, compensation paths, and performance frameworks.' },
              { p: 'Phase 03', t: 'Market Mapping', d: 'Exhaustive mapping across targeted industries, direct competitors, and parallel passive talent indices.' },
              { p: 'Phase 04', t: 'Discreet Engagement', d: 'Initiating consultative, respectful career dialogues with passive prospects under absolute brand safety.' },
              { p: 'Phase 05', t: 'Leadership Evaluation', d: 'Assessing real-world execution track records, behavioral agility, and boardroom stamina.' },
              { p: 'Phase 06', t: 'Shortlist Presentation', d: 'Delivering a highly curated dossier of deeply vetted finalists contextualized with operational remarks.' },
              { p: 'Phase 07', t: 'Interview Advisory', d: 'Facilitating direct strategic client-candidate interactions and aligning feedback indicators on both sides.' },
              { p: 'Phase 08', t: 'Offer & Negotiation', d: 'Managing complex equity, long-term performance incentives, notice parameters, and structural expectations.' },
              { p: 'Phase 09', t: 'Joining Risk Mgmt', d: 'Continuous integration monitoring during resignation, notice cycles, and early onboarding to eliminate friction.' }
            ].map((phase, i) => (
              <div key={i} className="bg-[#171B24] border border-white/5 p-8 hover:border-[#00C853] transition-all duration-300">
                <span className="text-xs font-bold text-[#00C853] uppercase tracking-wider block mb-3">{phase.p}</span>
                <h4 className="text-lg font-semibold text-white mb-2">{phase.t}</h4>
                <p className="text-[#9CA3AF] text-sm leading-relaxed">{phase.d}</p>
              </div>
            ))}
          </div>

          <div className="bg-white text-[#1F2937] p-10 border-l-4 border-[#00C853] mb-16">
            <h3 className="text-2xl font-bold text-[#11141A] mb-4">Beyond the Placement: Guarding the Integration Lifecycle</h3>
            <p className="text-[#4B5563] mb-8">A successful search process does not conclude when an employment agreement is signed. The operational risk remains active until the leader is fully institutionalized into your corporate ecosystem.</p>
            <div className="grid md:grid-cols-3 gap-8 border-t border-[#E5E7EB] pt-8 text-sm">
              <div>
                <h5 className="font-bold text-[#11141A] mb-2">Notice-Period Insulation</h5>
                <p className="text-[#6B7280] leading-relaxed">Maintaining continuous, strategic contact with the selected executive through their resignation phase to neutralize aggressive internal counter-offers and buy-out maneuvers from their current employer.</p>
              </div>
              <div>
                <h5 className="font-bold text-[#11141A] mb-2">First 100 Days Calibration</h5>
                <p className="text-[#6B7280] leading-relaxed">Serving as a confidential, objective sounding board between the newly appointed leader and the Board or Promoter to clear early alignment friction before it impacts execution momentum.</p>
              </div>
              <div>
                <h5 className="font-bold text-[#11141A] mb-2">The Stability Guarantee</h5>
                <p className="text-[#6B7280] leading-relaxed">Standing entirely behind our refined evaluation metrics. In the rare event that an appointed executive transitions out within an agreed introductory tenure, we re-mobilize our search engine at zero additional advisory cost.</p>
              </div>
            </div>
          </div>

          {/* Cross-Border Execution Corridors Section */}
          <div className="border border-white/10 p-12 bg-[#171B24]">
            <span className="text-xs font-bold text-[#00C853] uppercase tracking-widest block mb-3">Cross-Border Mandate Capability</span>
            <h3 className="text-3xl font-bold text-white mb-6">Global Search Corridors</h3>
            <p className="text-[#9CA3AF] text-lg max-w-4xl mb-10">
              Enterprise transformation knows no geographic limits. While headquartered in India's technology core, our execution networks actively source, vet, and transition high-stakes leadership capital across three vital macro-economic corridors.
            </p>
            <div className="grid md:grid-cols-3 gap-8 border-t border-white/5 pt-8 text-sm">
              <div>
                <h4 className="font-semibold text-white text-base mb-3 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#00C853]"></span> MENA Region
                </h4>
                <p className="text-[#9CA3AF] leading-relaxed">
                  Navigating high-velocity industrial pivots, smart logistics infrastructure, and localized free-zone regulatory frameworks, with continuous market mapping active across Dubai, Abu Dhabi, and Riyadh corridors.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-white text-base mb-3 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#00C853]"></span> Europe
                </h4>
                <p className="text-[#9CA3AF] leading-relaxed">
                  Engaging highly disciplined engineering specialists, technical advisors, and compliance-driven operational heads from major industrial manufacturing hubs to anchor modern facility assets.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-white text-base mb-3 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#00C853]"></span> North America
                </h4>
                <p className="text-[#9CA3AF] leading-relaxed">
                  Targeting enterprise platform architects, silicon design innovators, and venture-backed SaaS leadership from elite tech centers to fuel deep-tech digital roadmaps globally.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Secure Data Ingestion Portal (DPDP Compliant) */}
      <section id="contact" className="flex flex-col md:flex-row border-t border-[#E5E7EB]">
        <div className="flex-1 bg-[#F4F6F8] p-16 md:p-24 border-b md:border-b-0 md:border-r border-[#E5E7EB]">
          <h2 className="text-4xl font-bold tracking-tight text-[#11141A] mb-6">Start a Leadership Conversation</h2>
          <p className="text-lg text-[#4B5563] mb-12">Connect directly with our senior corporate desk to discuss national or cross-border executive search mandates, talent mapping requests, or succession architecture transitions.</p>
          <div className="border-t border-[#E5E7EB] pt-10 space-y-4 text-base">
            <p className="font-bold text-[#11141A]">Inspire Consultancy Services</p>
            <p className="text-[#6B7280] text-sm leading-relaxed">
             Phone: +91 9341636400 / +91 8310568358<br/>
             Address: 2nd Floor, No. 8, Shop No. 226, Shankalp Business Bay,<br />
              Near City Railway Metro Station, Magadi Road,<br />
              Bengaluru, Karnataka 560054
            </p>
            <p className="text-[#11141A]"><strong>Managing Partner Desk:</strong> Mr. Kamalesh Dumawat</p>
            <p className="text-[#11141A]"><strong>Corporate Route Inquiries:</strong> info@inspireconsultancy.com</p>
          </div>
        </div>

        <div className="flex-1 p-16 md:p-24 bg-white">
          <form onSubmit={handleSecureSubmission} className="space-y-6">
            <div className="flex flex-col">
              <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-[#11141A] mb-2">Full Name & Corporate Title</label>
              <input type="text" id="name" value={formData.name} onChange={handleInputChange} className="border-b-2 border-[#D1D5DB] py-3 bg-transparent text-base focus:outline-none focus:border-b-[#00C853] transition-colors" required autoComplete="off" />
            </div>
            <div className="flex flex-col">
              <label htmlFor="company" className="text-xs font-bold uppercase tracking-wider text-[#11141A] mb-2">Corporate Entity / Fund Name</label>
              <input type="text" id="company" value={formData.company} onChange={handleInputChange} className="border-b-2 border-[#D1D5DB] py-3 bg-transparent text-base focus:outline-none focus:border-b-[#00C853] transition-colors" required autoComplete="off" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col">
                <label htmlFor="nature" className="text-xs font-bold uppercase tracking-wider text-[#11141A] mb-2">Nature of Inquiry</label>
                <select id="nature" value={formData.nature} onChange={handleInputChange} className="border-b-2 border-[#D1D5DB] py-3 bg-transparent text-base focus:outline-none focus:border-b-[#00C853] transition-colors text-[#1F2937]" required>
                  <option value="" disabled hidden>Select Assignment</option>
                  <option value="csuite">Enterprise C-Suite Search</option>
                  <option value="assessment">Leadership Assessment Support</option>
                  <option value="succession">Confidential Succession Advisory</option>
                  <option value="mapping">Talent Intelligence & Mapping</option>
                </select>
              </div>
              <div className="flex flex-col">
                <label htmlFor="geography" className="text-xs font-bold uppercase tracking-wider text-[#11141A] mb-2">Geographic Scope</label>
                <select id="geography" value={formData.geography} onChange={handleInputChange} className="border-b-2 border-[#D1D5DB] py-3 bg-transparent text-base focus:outline-none focus:border-b-[#00C853] transition-colors text-[#1F2937]" required>
                  <option value="" disabled hidden>Select Target Market</option>
                  <option value="india">India (Domestic Market)</option>
                  <option value="mena">MENA Region Corridor</option>
                  <option value="europe">European Market Ecosystem</option>
                  <option value="na">North America Tech Corridor</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col">
              <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-[#11141A] mb-2">Strategic Context Overview</label>
              <textarea id="message" rows={3} value={formData.message} onChange={handleInputChange} className="border-b-2 border-[#D1D5DB] py-3 bg-transparent text-base focus:outline-none focus:border-b-[#00C853] transition-colors resize-none" required></textarea>
            </div>

            <div className="border border-[#E5E7EB] p-6 bg-[#f6fff8]">
              <h5 className="text-xs font-bold uppercase tracking-wider text-[#11141A] mb-3">The Inspire Charter of Discretion</h5>
              <ul className="text-xs text-[#4B5563] space-y-2 list-disc pl-4">
                <li><strong>No Public Databases:</strong> We do not trade, aggregate, or expose professional profile structures across public tracking portals.</li>
                <li><strong>Blinded Briefings:</strong> Client identifying marks are completely isolated until non-disclosure verification is secured.</li>
              </ul>
            </div>

            <div className="bg-[#F4F6F8] border border-[#E5E7EB] p-5 text-xs text-[#4B5563] leading-relaxed">
              <strong className="text-[#11141A] block mb-1">Itemized Privacy Notice (DPDP Act Compliance)</strong>
              Inspire Consultancy Services processes inbound corporate details solely to evaluate, authenticate, and fulfill executive mandate inquiries. Your metrics remain securely isolated within our protected communication network and are never sold or pooled. You maintain full rights to audit or withdraw permissions via direct contact to info@inspireconsultancy.com.
            </div>

            <label className="flex items-start gap-3 text-sm text-[#374151] cursor-pointer leading-normal">
              <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 w-4 h-4 accent-[#11141A]" />
              <span>I explicitly verify the Itemized Privacy Notice and authorize data processing under these specified security boundaries.</span>
            </label>

            <button type="submit" disabled={!consent || submissionStatus === 'PROCESSING'} className="w-full py-4 bg-[#11141A] text-white font-semibold text-xs uppercase tracking-widest transition-all duration-300 hover:bg-[#00C853] hover:text-[#11141A] disabled:bg-[#E5E7EB] disabled:text-[#9CA3AF] disabled:cursor-not-allowed">
              {submissionStatus === 'PROCESSING' ? 'Transiting Brief...' : 'Request Private Briefing'}
            </button>
            {submissionStatus === 'SUCCESS' && <p className="text-[#00C853] text-xs font-bold text-center">Inquiry securely logged under DPDP framework.</p>}
            {submissionStatus === 'ERROR' && <p className="text-red-600 text-xs font-bold text-center">Inbound transit error. Please submit direct electronic mail.</p>}
          </form>
        </div>
      </section>

      <footer className="bg-[#11141A] text-[#9CA3AF] text-xs py-10 text-center border-t border-white/5 tracking-wider">
        &copy; 2026 Inspire Consultancy Services. All Rights Reserved. | Executive Search & Leadership Advisory
      </footer>
    </div>
  );
}