/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  CheckCircle2, 
  Search, 
  MousePointerClick, 
  ChevronLeft, 
  ChevronRight, 
  ChevronDown, 
  TrendingUp, 
  Star,
  ShieldCheck,
  Zap,
  BarChart3,
  Target
} from 'lucide-react';
import { motion } from 'motion/react';
import { useState, ReactNode } from 'react';

/**
 * Precision Architect Landing Page
 * Following the Performance Editorial design system.
 */

const NavItem = ({ href, children }: { href: string; children: ReactNode }) => (
  <a 
    href={href} 
    className="text-on-primary-container font-headline font-bold text-sm hover:text-secondary transition-all duration-300"
  >
    {children}
  </a>
);

const FeatureBadge = ({ children }: { children: ReactNode }) => (
  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tertiary-container text-secondary-fixed font-headline text-[10px] font-bold uppercase tracking-widest border border-secondary/20">
    <span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed-dim animate-pulse"></span>
    {children}
  </div>
);

const ServiceCard = ({ icon: Icon, title, description, benefits, tag }: any) => (
  <motion.div 
    whileHover={{ y: -8 }}
    transition={{ duration: 0.4, ease: "easeOut" }}
    className="group relative bg-surface-container-lowest p-8 rounded-2xl shadow-sm border border-transparent hover:border-secondary/10 transition-all duration-500"
  >
    <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-bl-full group-hover:scale-150 transition-transform duration-700 opacity-50"></div>
    <div className="relative z-10">
      <div className="w-14 h-14 bg-secondary/10 rounded-xl flex items-center justify-center mb-6 text-secondary group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
        <Icon size={28} />
      </div>
      <h3 className="text-2xl font-headline font-extrabold mb-4 text-primary-container tracking-tight">{title}</h3>
      <p className="text-on-primary-container mb-6 leading-relaxed font-medium">
        {description}
      </p>
      <ul className="space-y-3 mb-8">
        {benefits.map((benefit: string, idx: number) => (
          <li key={idx} className="flex items-center gap-3 text-sm font-semibold text-primary-container/80">
            <CheckCircle2 size={16} className="text-secondary" />
            {benefit}
          </li>
        ))}
      </ul>
      <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-primary-container text-secondary-fixed font-headline text-[10px] font-bold uppercase tracking-wider">
        {tag}
      </div>
    </div>
  </motion.div>
);

const TestimonialCard = ({ quote, author, role, image }: any) => (
  <div className="bg-white/5 p-8 rounded-2xl border border-white/10 flex flex-col justify-between hover:bg-white/[0.08] transition-colors duration-300">
    <div>
      <div className="flex gap-1 mb-6 text-secondary-fixed">
        {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
      </div>
      <p className="text-lg italic font-medium text-white/90 mb-8 leading-relaxed">
        "{quote}"
      </p>
    </div>
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 rounded-full border-2 border-secondary/30 overflow-hidden bg-slate-800">
        <img src={image} alt={author} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
      </div>
      <div>
        <p className="font-headline font-bold text-sm text-white tracking-tight">{author}</p>
        <p className="text-[10px] uppercase font-bold tracking-widest text-on-primary-container">{role}</p>
      </div>
    </div>
  </div>
);

const FAQItem = ({ question, answer }: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm border border-outline/5">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-6 flex justify-between items-center text-left hover:bg-surface-container-low transition-colors duration-300"
      >
        <span className="font-headline font-bold text-primary-container">{question}</span>
        <ChevronDown size={20} className={`text-secondary transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="px-6 pb-6 text-on-primary-container text-sm font-medium leading-relaxed animate-in fade-in slide-in-from-top-1">
          {answer}
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-outline/5">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 py-5 flex justify-between items-center">
          <div className="text-xl font-black text-primary-container font-headline tracking-tighter">
            PRECISION <span className="text-secondary">ARCHITECT</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <NavItem href="#services">Serviços</NavItem>
            <NavItem href="#process">Processo</NavItem>
            <NavItem href="#case-studies">Resultados</NavItem>
            <NavItem href="#faq">FAQ</NavItem>
          </div>
          <a 
            href="https://wa.me/5512981824339"
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-gradient text-white px-6 py-2.5 rounded-full font-headline font-bold text-sm hover:scale-105 active:scale-95 transition-all shadow-lg shadow-secondary/20"
          >
            Agendar Estratégia
          </a>
        </div>
      </nav>

      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-primary-container font-headline">
          <div className="absolute inset-0 opacity-20 scale-110">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCx6wBRbA1yoMt17u16nbHpbCzTaXmNlwFRZgHrMZwkxDQBuGhl7pFqrZTuSuEQjzHoCHUGzxWsxY8ZY8PAJHBrfHbz6OavoRiQgIrzpzRHIMyl7S97IUoFBZ38e6EPXzV5CKltwqMS-oJywPNPkglDcsa19OzbWlP83wkipJ_iR97XlfckxryhV2XC9FBcg61aqapSxDcesu00ZOGJymjFjC3wPcdao8NAfkND5WiW5Oh-eXg2BLy8Uo50x0CMDF_i5YbUmtMy4FY" 
              alt="Data Hero" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-primary-container via-primary-container/90 to-transparent"></div>
          
          <div className="relative max-w-7xl mx-auto px-8 w-full">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="max-w-3xl space-y-8"
            >
              <FeatureBadge>Performance Editorial</FeatureBadge>
              <h1 className="text-5xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter">
                Escalamos seu faturamento com tráfego pago de <span className="text-secondary-fixed">alta precisão.</span>
              </h1>
              <p className="text-lg md:text-xl text-on-primary-container max-w-xl font-sans font-medium">
                Transformamos dados em ROI previsível. Nossa metodologia de arquitetura de tráfego foca no que importa: lucro líquido e escala sustentável.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 pt-4 items-start sm:items-center">
                <a 
                  href="https://wa.me/5512981824339"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-10 py-5 bg-secondary text-white rounded-full font-bold text-lg editorial-gradient hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-secondary/40 group flex items-center"
                >
                  Agendar Consultoria Gratuita
                  <TrendingUp className="inline-block ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={20} />
                </a>
                <div className="flex items-center gap-3 px-2 text-white/90 text-sm font-bold">
                  <ShieldCheck className="text-secondary-fixed" size={24} />
                  <span>+R$ 50M Gerados em Vendas</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Partners Section */}
        <section className="bg-surface py-16 border-y border-outline/5">
          <div className="max-w-7xl mx-auto px-8">
            <p className="text-center font-headline text-[10px] font-black text-outline uppercase tracking-[0.3em] mb-12">
              PARCEIROS QUE CONFIAM EM NOSSA ESTRATÉGIA
            </p>
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale contrast-125">
              <img alt="Stripe" className="h-7" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCw4k6L3DXVOuWmot1q_FPZ9aQckdUv9HS7_ZfTmK8SUp0c-HeDX94DNf2SJwEu6BX9Y8jLQETQCWSZ6LrTfyjvURNNw1bxfuC2-MNe_7u-wwxh-z5SfzlzGNxrAPYPJnhASpiqWir9y_6kdCsbWe3b0JFpyaXDshyPKqQ_bGGZLMvhrzfRJ5goAQS36brbrAeSk4K3JYcbopRy9b38gL6KAl2BosvDUy5p63RnRrfCQFOLCWqzkIG_Cut3HF_NQK_ugHZhihidOB8" referrerPolicy="no-referrer" />
              <img alt="Shopify" className="h-7" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwrOd_ab13m07LA23U6pqK_-o25QuSItreuhwGTINR8i-fx0FqObuOzJ99iHFx41cAWpfdxtm4dE3oP6XSUUAFAYtuHJ8mPZLmEaP2-WtK6RIJ3VPfzI4B54wfQFkjMu-Xs30LF64UCrK1v_D6x2h10brfA5Re7_uzK1n-butXi2m7z-7v-eUdDEj-8ykNJztPb6nptJzyxO9cJ83qUW-tSl5BO91j-U-76o4Ay7GEhFPG2B3f6i-jz9z_5_E62NPQJ1nzBEsQUoU" referrerPolicy="no-referrer" />
              <img alt="Hubspot" className="h-7" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-MkngmQ7otQRP5UUqYm1eUx4uqdIM4m2vPu8crsb-kKIwLhGsP0931vgp_RVeNpOPgnCteOaXzXVrnAPxzlDdguIf4THHPaaEDtO7mBdzZAIVXzj4hmJRcPDlwREj-D5fyyTjtj1P4LsFJpsi5RjoPcOOvuo8odCFgewkZY1Lmi5iK4jkzxA5lt_OdsLZf5DJfJbuU3vLkhgsYFKz_MwViK3ejNtGT6rCt56j2ekFFeo3A4ggLeipMeqISbmRaFR3WPZwNqZzjDo" referrerPolicy="no-referrer" />
              <img alt="Airbnb" className="h-7" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCQc6C1Wc7vOD52OvHGhdXK9gNXg364oyubia0RFsD8nKbggBoMJIH1nJe4ZJaRwfpHfW0P2VTgOCBaEX15UvpTjj90OXhcJ--Y05e85Nj9a6i1LbIilMpLAoHmJr_0lkb56ki3Ix0dbPai3vszKwPvYCihu0dBF4672Kw2RxLOrHP9IHMhGpYE5XTAegoG344VSk3-n5xlQQOGD7WeHp5BRe2o6nKL0MoEixbQ7qMRTBpq51kzuIy-LrEd7vIzXEz3gIBonwa-VHM" referrerPolicy="no-referrer" />
              <img alt="Intercom" className="h-7" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCMAE3HyJnN9ET6BmpSg3BqnoWad_MVnMskpzY2m8d-cgyXqeODIjRGTfhBfstGPOK2lxxmG9-I5orwkVL4FQJr_8i9ntflvEUYWKKtowQJBF-iJ6Y0tDBIvXnQutv0kwe8KVr94OQTr6NyXnm27xFpXaBeB3guvVTbLEMrXf8hKcgrN0bG2sKGlPIr7-9zxVOsjAvuMkLsbgp5l1E2KQ6IMnN9RrL-4wpLqdxdGh-VWfIZynsXRbb75hzN4rEd0xfiTBPIbwUKAt8" referrerPolicy="no-referrer" />
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-24 bg-surface-container-low" id="services">
          <div className="max-w-7xl mx-auto px-8">
            <div className="mb-16">
              <h2 className="text-4xl md:text-6xl font-black text-primary-container tracking-tighter mb-4 leading-[0.9]">
                Especialistas em Aquisição
              </h2>
              <p className="text-on-primary-container max-w-2xl text-lg font-medium">
                Dominamos as plataformas onde seus clientes estão. Foco total em conversão e segmentação comportamental.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <ServiceCard 
                icon={Search}
                title="Google Ads"
                description="Capturamos a intenção de compra exata através de Search, YouTube Ads e Google Shopping. Estratégias de lance inteligentes para maximizar seu ROAS."
                benefits={["Rede de Pesquisa & Display", "YouTube Video Ads", "Performance Max (PMax)"]}
                tag="FOCO: ALTA INTENÇÃO"
              />
              <ServiceCard 
                icon={MousePointerClick}
                title="Meta Ads"
                description="Criamos desejo e reconhecimento no Instagram e Facebook. Segmentação avançada por interesse e Lookalike para escala de audiência."
                benefits={["Campanhas de Direct & WhatsApp", "Remarketing Dinâmico", "Escala de LTV & Retenção"]}
                tag="FOCO: CRIAÇÃO DE DESEJO"
              />
            </div>
          </div>
        </section>

        {/* Methodology Section */}
        <section className="py-32 bg-surface" id="process">
          <div className="max-w-7xl mx-auto px-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 gap-8">
              <div className="max-w-2xl">
                <h2 className="text-4xl md:text-6xl font-black text-primary-container mb-6 tracking-tighter leading-[0.9]">Nosso Processo de Engenharia</h2>
                <p className="text-on-primary-container text-lg font-medium">Não é apenas configurar anúncios; é construir uma máquina de vendas previsível.</p>
              </div>
              <div className="w-full md:w-auto h-px bg-outline/20 flex-grow hidden md:block mb-8 mx-12"></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16">
              {[
                { step: "01", title: "Auditoria", desc: "Analisamos sua conta atual, tracking selvagem e funil para identificar onde você está deixando dinheiro na mesa." },
                { step: "02", title: "Estratégia", desc: "Desenhamos a arquitetura de multicanais e o plano de mídia focado exclusivamente no seu CPL ideal e LTV." },
                { step: "03", title: "Execução", desc: "Lançamento massivo de criativos, testes A/B de landing pages e implementação de rastreamento server-side." },
                { step: "04", title: "Escala", desc: "Escalamos verticalmente o que funciona e pivotamos agressivamente o que não performa. ROI como métrica única." }
              ].map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="relative group lg:border-l lg:border-outline/10 lg:pl-8 first:border-0 first:pl-0"
                >
                  <div className="text-6xl font-black text-surface-container-high mb-6 group-hover:text-secondary-fixed-dim transition-colors duration-500">
                    {item.step}
                  </div>
                  <h4 className="text-2xl font-black mb-4 tracking-tight text-primary-container">{item.title}</h4>
                  <p className="text-sm font-medium text-on-primary-container leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 bg-primary-container text-white overflow-hidden" id="case-studies">
          <div className="max-w-7xl mx-auto px-8 relative">
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-secondary/10 rounded-full blur-[100px]"></div>
            
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6 relative z-10">
              <div className="max-w-xl">
                <h2 className="text-4xl md:text-7xl font-black tracking-tighter mb-4 leading-[0.8]">Resultados Tangíveis</h2>
                <p className="text-on-primary-container text-lg font-medium">O que nossos parceiros de negócios dizem sobre o crescimento real.</p>
              </div>
              <div className="flex gap-4">
                <button className="w-14 h-14 rounded-full border-2 border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all">
                  <ChevronLeft size={28} />
                </button>
                <button className="w-14 h-14 rounded-full border-2 border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all">
                  <ChevronRight size={28} />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
              <TestimonialCard 
                quote="A Precision Architect mudou o jogo para nós. Em 4 meses, reduzimos nosso CAC em 40% e escalamos o investimento em 3x com ROI positivo."
                author="Ricardo Mendes"
                role="CEO @ TechFlow"
                image="https://lh3.googleusercontent.com/aida-public/AB6AXuBeXOk5jkccaq12_VWSn1qAET7VarXjGVjQ7psd2F5GWnFUkNTASdyZZSzUUCMqXhVWgQy1Q9SYUTbsVg2Inc0IdcRDiT3yaaCgoukf7yJc_q2_Lsxs8dSQup19bhTglbjI3p_Q7wrSx_svNNqAbI5_Itq62cUl28U1YbRr2w2nCGtoOx_OVdfoN00mjZBRQgoq488qv35B3S6mVGPmQU8PNw45x2DneeF6FMtHjv9aQCZ4Zno8umHW7p1JxHmrx5cl66fvVowlzWs"
              />
              <TestimonialCard 
                quote="Finalmente encontramos uma agência que fala de negócios e margem, não apenas de métricas de vaidade. Aumentamos nosso ROI em 300%."
                author="Juliana Costa"
                role="Founder @ GlowUp E-com"
                image="https://lh3.googleusercontent.com/aida-public/AB6AXuBiRqik_annPnWJ2orohBNHuOOh8mQ7ryOkecf95muxVpMeP2YcrKFtoy-y91qUj9GSm0pv08LAxznGJB07Hta3TYwkC3Dhd-pZ5BPdYn-gNTq66giPGCasuZRrv3SunbT1eUR6QYlpMnzv_PbagC5M52yehgoT8AGjP_ztWfZykOx_oW0NxmN-gzelCoMLsiMM1QpqlGOfQiK6pZt3NXlamVpSm_ok3kAfwJRvigMi-1moNtLsN9N1MaOukrM9M5fQi64QLu1kdec"
              />
              <TestimonialCard 
                quote="O atendimento é excepcional e os dados são claros. Sabemos exatamente para onde cada real investido está indo."
                author="André Lucca"
                role="CMO @ Brizza Solutions"
                image="https://lh3.googleusercontent.com/aida-public/AB6AXuDX7W78621MrVTCxpSmX-L_LovvJMxmbh5j_zqhgdm-85RwCFOvdWefyBBsJAsDfEXuKkmC3gZipns4cCfeN2jVYBKDZPIMKyW0j5rhh6ylTyQDfdPBRlQ8UsrdROAfRf3dCfXeUEEDRtUF88eaupVJJQwDyAeqLnVRwGxqyVNIblCJ7tdewakyXTvtAlrQIl5HbWSzvin2KqMlv1wFa8RwBgTVMaxcCr0suZO3cmRzJtoGOhryRfJRZnnNLlD55DA_OpCs4CNbWcA"
              />
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-32 bg-surface" id="faq">
          <div className="max-w-3xl mx-auto px-8">
            <h2 className="text-4xl md:text-6xl font-black text-center mb-16 tracking-tighter leading-[0.8] text-primary-container">Perguntas Frequentes</h2>
            <div className="space-y-4">
              <FAQItem 
                question="Como funciona o contrato?" 
                answer="Trabalhamos com contratos de 6 meses para garantir tempo hábil de otimização e escala, mas focamos totalmente na entrega de resultados mensais. Não prendemos clientes; mantemos eles pelo resultado." 
              />
              <FAQItem 
                question="Quanto devo investir no início?" 
                answer="Recomendamos um investimento mínimo de R$ 3.000,00/mês em anúncios para que possamos realizar testes estatísticos válidos. Esse valor varia conforme a agressividade do seu nicho." 
              />
              <FAQItem 
                question="Vocês fazem os criativos (artes/vídeos)?" 
                answer="Sim! Nossa equipe de creative performance desenvolve as peças baseadas em gatilhos psicológicos e dados de retenção das plataformas, focando 100% em conversão." 
              />
              <FAQItem 
                question="Em quanto tempo vejo resultados?" 
                answer="Resultados em termos de dados e aprendizado são imediatos. Em termos de ROI positivo estabilizado, geralmente observamos entre o 1º e 2º mês, dependendo da maturidade da conta." 
              />
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-24 px-8">
          <div className="max-w-7xl mx-auto">
            <div className="bg-primary-container rounded-[3rem] p-12 md:p-24 relative overflow-hidden text-center border-4 border-secondary/10 shadow-3xl shadow-primary-container/20">
              <div className="absolute inset-0 opacity-10 scale-125">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZ_T44XZj5BvcNYAH8bDiaoWY6WfQRpcrAwWUdtasek0F7fw5h2R3jiCFh7w-1LiezUXxdYSY3CtKl4mcOAlnQDNu0uBMzPQvcJXE7NhtUviqCCetFBtkfIhIDBZc-1pqoObKxF_sp2uVjvMjthWrdmioos7nCzht0Hi8kYKdlGOvBSwZJpUUHNg7-xBpsXSL0tBArKOnkjIBaqU6MKyDlcbLPkzd6dxkmHEC1hwOwXB2qVTLHt6EBqsFOe_fpLAuR_I-3s2CvRgM" 
                  alt="Growth Chart" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="relative z-10 space-y-10">
                <h2 className="text-5xl md:text-8xl font-black text-white tracking-tighter leading-[0.8]">
                  Pronto para dominar o mercado?
                </h2>
                <p className="text-on-primary-container text-xl md:text-2xl max-w-2xl mx-auto font-medium">
                  Não deixe seu crescimento ao acaso do algoritmo. Reserve sua chamada estratégica e descubra o potencial real de escala do seu negócio.
                </p>
                <div className="flex flex-col items-center gap-6">
                  <a 
                    href="https://wa.me/5512981824339"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-12 py-6 bg-secondary text-white rounded-full font-black text-2xl editorial-gradient hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-secondary/50 flex items-center gap-4 group"
                  >
                    Falar com um Especialista
                    <ChevronRight size={32} className="group-hover:translate-x-2 transition-transform" />
                  </a>
                  <p className="text-on-primary-container text-xs font-black uppercase tracking-[0.2em]">AGENDA LIMITADA PARA ESTE MÊS</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-primary-container text-white py-20 px-8 border-t border-white/5 font-sans">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12 text-center md:text-left">
          <div className="space-y-4">
            <div className="text-2xl font-black tracking-tighter font-headline">
              PRECISION <span className="text-secondary">ARCHITECT</span>
            </div>
            <p className="text-on-primary-container text-sm max-w-xs font-medium">
              Transformando tráfego pago em arquitetura de lucros previsíveis e escala sustentável para negócios ambiciosos.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-10">
            <a href="#" className="text-on-primary-container hover:text-secondary-fixed transition-colors font-bold text-sm tracking-tight uppercase">Privacidade</a>
            <a href="#" className="text-on-primary-container hover:text-secondary-fixed transition-colors font-bold text-sm tracking-tight uppercase">Termos</a>
            <a href="#" className="text-on-primary-container hover:text-secondary-fixed transition-colors font-bold text-sm tracking-tight uppercase">Cookies</a>
            <a href="#" className="text-on-primary-container hover:text-secondary-fixed transition-colors font-bold text-sm tracking-tight uppercase">Contato</a>
          </div>
          <div className="text-on-primary-container font-black text-[10px] tracking-widest uppercase opacity-60">
            © 2024 PRECISION ARCHITECT. PERFORMANCE DRIVEN.
          </div>
        </div>
      </footer>
    </div>
  );
}

