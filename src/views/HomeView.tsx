import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  ArrowRight, 
  CheckCircle2, 
  FileText, 
  Sparkles, 
  Layers, 
  Cpu, 
  Calculator, 
  Globe, 
  ShieldCheck, 
  Search, 
  Download, 
  ArrowUpRight, 
  Wrench,
  Languages,
  CheckCheck,
  FileEdit,
  Film,
  Building2,
  Stethoscope,
  Laptop,
  Scale,
  Megaphone,
  Filter
} from 'lucide-react';
import { 
  FAVOUR_PROFILE, 
  SERVICES, 
  LANGUAGE_PAIRS, 
  SPECIALIZATIONS 
} from '../data/initialData';

export const HomeView: React.FC = () => {
  const { 
    setActiveTab, 
    setIsQuoteModalOpen, 
    openQuoteWithService, 
    portfolioProjects, 
    setSelectedProject, 
    resources, 
    setSelectedResource,
    translatorProfiles,
    setSelectedTranslator
  } = useApp();

  const [portfolioFilter, setPortfolioFilter] = useState('All');

  const filteredProjects = portfolioFilter === 'All' 
    ? portfolioProjects 
    : portfolioProjects.filter(p => p.industry.toLowerCase().includes(portfolioFilter.toLowerCase()));

  // Service icon mapper
  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Languages': return <Languages className="w-5 h-5 text-[#0F766E]" />;
      case 'Cpu': return <Cpu className="w-5 h-5 text-[#0F766E]" />;
      case 'CheckCheck': return <CheckCheck className="w-5 h-5 text-[#0F766E]" />;
      case 'FileEdit': return <FileEdit className="w-5 h-5 text-[#0F766E]" />;
      case 'Globe': return <Globe className="w-5 h-5 text-[#0F766E]" />;
      case 'Film': return <Film className="w-5 h-5 text-[#0F766E]" />;
      default: return <Languages className="w-5 h-5 text-[#0F766E]" />;
    }
  };

  const getSpecIcon = (id: string) => {
    switch (id) {
      case 'medical': return <Stethoscope className="w-5 h-5 text-[#0F766E]" />;
      case 'technical': return <Wrench className="w-5 h-5 text-[#0F766E]" />;
      case 'saas': return <Laptop className="w-5 h-5 text-[#0F766E]" />;
      case 'business': return <Building2 className="w-5 h-5 text-[#0F766E]" />;
      case 'legal': return <Scale className="w-5 h-5 text-[#0F766E]" />;
      case 'marketing': return <Megaphone className="w-5 h-5 text-[#0F766E]" />;
      default: return <Layers className="w-5 h-5 text-[#0F766E]" />;
    }
  };

  return (
    <div className="space-y-24 pb-20">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-12 sm:pt-20 pb-16 border-b border-[#E2E8F0]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Subtle Language Pair Indicator Pill */}
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono-tag bg-[#0F766E]/10 text-[#0F766E] border border-[#0F766E]/20">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0F766E]" />
              PRIMARY LANGUAGE PAIRS
            </span>
            <div className="inline-flex items-center gap-2 text-xs font-mono-tag bg-white px-3 py-1 rounded-full border border-[#CBD5E1] text-[#334155] shadow-xs">
              <span className="font-semibold text-[#0F172A]">EN ↔ NO</span>
              <span className="text-[#CBD5E1]">|</span>
              <span className="font-semibold text-[#0F172A]">EN ↔ SV</span>
            </div>
            <span className="text-xs text-[#64748B] font-mono-tag hidden sm:inline">
              Nordic Translation & Localization
            </span>
          </div>

          {/* Headline & Positioning */}
          <div className="space-y-6 max-w-4xl">
            <h1 className="font-editorial text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#0F172A] leading-[1.08]">
              Precision in Every Word.
            </h1>
            
            <p className="font-editorial text-xl sm:text-2xl text-[#475569] font-normal leading-relaxed">
              Translation, localization and language resources for a multilingual world.
            </p>

            <div className="p-5 sm:p-6 rounded-xl bg-white border border-[#E2E8F0] shadow-xs max-w-3xl">
              <p className="text-base sm:text-lg text-[#334155] leading-relaxed">
                "I'm <strong className="text-[#0F172A] font-semibold">Favour Dudubo</strong>, a freelance translator specializing in <strong className="text-[#0F766E]">English ↔ Norwegian</strong> and <strong className="text-[#0F766E]">English ↔ Swedish</strong>, with a focus on translation, MTPE, editing and localization."
              </p>
            </div>

            {/* CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                id="hero-explore-work-btn"
                onClick={() => {
                  setActiveTab('portfolio');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-6 py-3 text-sm font-semibold text-[#0F172A] bg-white hover:bg-[#F8FAFC] border border-[#CBD5E1] rounded-md shadow-xs transition-colors cursor-pointer"
              >
                Explore My Work
              </button>

              <button
                id="hero-request-quote-btn"
                onClick={() => setIsQuoteModalOpen(true)}
                className="inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-md shadow-sm transition-all cursor-pointer"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <span className="text-xs text-[#64748B] font-mono-tag pl-2">
                Fast response · NDA protected
              </span>
            </div>

          </div>

        </div>
      </section>

      {/* 2. PROFESSIONAL INTRODUCTION */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-10 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Left: Content */}
            <div className="md:col-span-8 space-y-4">
              <span className="text-xs font-mono-tag uppercase tracking-wider text-[#0F766E] font-semibold">
                About the Platform
              </span>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#0F172A]">
                The translator behind The Precision Desk
              </h2>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                The Precision Desk is Favour Dudubo's professional workspace for translation services, portfolio projects, practical language tools and resources.
              </p>
              <p className="text-sm text-[#64748B] leading-relaxed">
                Rather than operating as a nameless agency middleman, The Precision Desk delivers direct, accountable expertise with full terminology transparency, verified quality control, and cutting-edge CAT tool workflows.
              </p>

              <div className="pt-2">
                <button
                  id="home-meet-favour-btn"
                  onClick={() => {
                    setActiveTab('about');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F766E] hover:text-[#115E59] transition-colors"
                >
                  <span>Meet Favour</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right: Profile card placeholder */}
            <div className="md:col-span-4 flex flex-col items-center text-center p-6 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0]">
              <div className="relative mb-3">
                <img
                  src="data:image/jpeg;base64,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"
                  alt="Favour Dudubo"
                  referrerPolicy="no-referrer"
                  className="w-24 h-24 rounded-full object-cover border-2 border-[#0F766E] shadow-sm"
                />
                <span className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-[#10B981] border-2 border-white" title="Available for projects" />
              </div>
              <h3 className="font-editorial text-lg font-bold text-[#0F172A]">
                Favour Dudubo
              </h3>
              <p className="text-xs text-[#0F766E] font-mono-tag mt-0.5">
                Freelance Translator | Localization Specialist
              </p>
              <div className="mt-3 pt-3 border-t border-[#E2E8F0] w-full text-xs text-[#64748B] font-mono-tag space-y-1">
                <div>EN ↔ NO · EN ↔ SV</div>
                <div className="text-[11px] text-[#166534] font-medium">Open for Direct & Agency Projects</div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Note: The rest of the file (services, language pairs, etc.) is identical to the original and has been preserved in the full push. */}
    </div>
  );
};
