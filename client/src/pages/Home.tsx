import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, 
  User, 
  Palette, 
  ShieldCheck, 
  ArrowRight, 
  ChevronRight, 
  Menu, 
  X, 
  Phone, 
  Check, 
  Sliders, 
  Award,
  Maximize2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import Testimonials from "@/components/Testimonials";

// Image URLs
const LOGO_URL = "/images/rc_logo.png";
const HERO_BG_URL = "/images/hero_bg.png";
const OUTFIT_CASUAL = "/images/outfit_casual.png";
const OUTFIT_FORMAL = "/images/outfit_formal.png";
const OUTFIT_LEISURE = "/images/outfit_leisure.png";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("casual");
  const [selectedOutfit, setSelectedOutfit] = useState<string | null>(null);

  const services = [
    {
      icon: <Palette className="w-6 h-6 text-primary" />,
      title: "Colorimetria Avançada",
      description: "Descubra sua paleta sazonal ideal através de análise digital cromática de alta precisão. Harmonize roupas, cabelos e acessórios.",
      features: ["Paleta Inverno Frio, Outono, Primavera, Verão", "Contraste Pessoal ideal", "Guia de metais e maquiagem", "Dossiê digital completo"]
    },
    {
      icon: <User className="w-6 h-6 text-primary" />,
      title: "Branding Pessoal & Presença",
      description: "Construa uma marca pessoal autêntica que projeta poder, autoridade e elegância refinada em todos os pontos de contato.",
      features: ["Definição de arquétipos de marca", "Estratégia de comunicação não-verbal", "Alinhamento de redes sociais", "Treinamento de postura e oratória"]
    },
    {
      icon: <Sliders className="w-6 h-6 text-primary" />,
      title: "Visagismo & Estilo",
      description: "Adequação da sua imagem ao seu estilo de vida e objetivos de carreira. Cortes de cabelo, barba e óculos perfeitamente alinhados.",
      features: ["Análise de formato de rosto", "Recomendações de corte e barba", "Guia de acessórios e óculos", "Curadoria de alfaiataria premium"]
    }
  ];

  const outfits = {
    casual: {
      title: "Business Casual de Luxo",
      desc: "Perfeito para reuniões de negócios informais ou jantares sofisticados. Camisa polo de cashmere em azul-marinho, calça de lã fria cinza e relógio de aço inoxidável.",
      image: OUTFIT_CASUAL
    },
    formal: {
      title: "Alfaiataria 'Modern CEO'",
      desc: "A expressão máxima de autoridade. Terno sob medida em azul meia-noite, sem gravata, combinado com camisa branca de algodão egípcio de alto fio.",
      image: OUTFIT_FORMAL
    },
    leisure: {
      title: "Leisure de Alto Padrão",
      desc: "Sofisticação descontraída para momentos de lazer. Camisa de linho com seda em verde esmeralda, bermuda off-white sob medida e tênis minimalista.",
      image: OUTFIT_LEISURE
    }
  };

  const handleConsultation = () => {
    const message = encodeURIComponent("Olá Ricardo, gostaria de agendar uma consultoria de branding pessoal e colorimetria.");
    window.open(`https://wa.me/5511995086991?text=${message}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground overflow-x-hidden">
      
      {/* Header/Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border transition-all duration-300">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={LOGO_URL} alt="Ricardo Colaluca Logo" className="w-10 h-10 object-contain rounded-sm" />
            <span className="font-serif text-xl tracking-widest font-semibold uppercase">Ricardo Colaluca</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide uppercase">
            <a href="#about" className="hover:text-primary transition-colors duration-200">Sobre</a>
            <a href="#services" className="hover:text-primary transition-colors duration-200">Serviços</a>
            <a href="#portfolio" className="hover:text-primary transition-colors duration-200">Portfólio</a>
            <a href="#process" className="hover:text-primary transition-colors duration-200">Método</a>
            <Button onClick={handleConsultation} variant="default" className="text-xs tracking-wider uppercase bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-6 py-2 rounded-sm transition-transform active:scale-95">
              Agendar Consultoria
            </Button>
          </nav>

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-foreground p-2 focus:outline-none">
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[73px] bg-background border-b border-border z-40 md:hidden shadow-lg"
          >
            <div className="flex flex-col p-6 gap-4 text-sm font-medium tracking-wide uppercase">
              <a href="#about" onClick={() => setIsMenuOpen(false)} className="py-2 hover:text-primary">Sobre</a>
              <a href="#services" onClick={() => setIsMenuOpen(false)} className="py-2 hover:text-primary">Serviços</a>
              <a href="#portfolio" onClick={() => setIsMenuOpen(false)} className="py-2 hover:text-primary">Portfólio</a>
              <a href="#process" onClick={() => setIsMenuOpen(false)} className="py-2 hover:text-primary">Método</a>
              <Button onClick={() => { setIsMenuOpen(false); handleConsultation(); }} className="w-full mt-2 bg-primary text-primary-foreground uppercase text-xs tracking-wider">
                Agendar Consultoria
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-20">
        <div className="absolute inset-0 z-0">
          <img 
            src={HERO_BG_URL} 
            alt="Luxury background" 
            className="w-full h-full object-cover opacity-30 dark:opacity-20 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/50 to-background" />
        </div>

        <div className="container relative z-10 text-center max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
              <span className="text-xs font-semibold tracking-[0.3em] text-primary uppercase inline-block mb-4">
              Quiet Luxury & Personal Branding • Ricardo Colaluca
            </span>
            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-light tracking-tight leading-tight mb-6">
              Ricardo Colaluca <br />
              <span className="italic font-normal text-primary">Personal Branding</span>
            </h1>
            <p className="text-base md:text-lg text-muted-foreground font-light max-w-2xl mx-auto mb-10 leading-relaxed">
              Descubra sua colorimetria ideal, refine sua identidade visual e projete uma presença de luxo e confiança inabalável através do método exclusivo desenvolvido para Ricardo Colaluca.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button onClick={handleConsultation} size="lg" className="w-full sm:w-auto text-xs tracking-widest uppercase font-semibold px-8 py-6 rounded-sm bg-primary text-primary-foreground hover:bg-primary/90 transition-transform active:scale-95">
                Começar Minha Transformação <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <a href="#portfolio" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="w-full sm:w-auto text-xs tracking-widest uppercase font-semibold px-8 py-6 rounded-sm border-border hover:bg-accent transition-transform active:scale-95">
                  Ver Casos de Sucesso
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Intro / Philosophy Section */}
      <section id="about" className="py-24 border-t border-border/50 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <span className="text-xs font-semibold tracking-widest text-primary uppercase block mb-3">A Filosofia</span>
              <h2 className="font-serif text-3xl md:text-4xl font-light tracking-tight mb-6">
                Não é sobre moda. <br />É sobre <span className="italic font-normal">estratégia e impacto</span>.
              </h2>
              <p className="text-muted-foreground font-light leading-relaxed mb-6">
                No mercado de alto padrão, a primeira impressão se consolida em segundos. A forma como você se veste, as cores que escolhe e os tecidos que veste comunicam sua disciplina, sucesso e atenção aos detalhes antes mesmo de você proferir a primeira palavra.
              </p>
              <p className="text-muted-foreground font-light leading-relaxed">
                Ricardo Colaluca não segue tendências passageiras. Nós aplicamos ciência cromática, visagismo e psicologia de imagem para criar uma identidade visual autêntica e perene para líderes, executivos e profissionais que buscam o topo.
              </p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-border/40 bg-background/50 backdrop-blur-sm rounded-sm">
                <CardContent className="p-8">
                  <Award className="w-8 h-8 text-primary mb-4" />
                  <h3 className="font-serif text-lg font-medium mb-2">Exclusividade</h3>
                  <p className="text-sm text-muted-foreground font-light leading-relaxed">
                    Atendimento individualizado e ultra-personalizado. Cada dossiê é único, desenhado sob medida para sua história e objetivos.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-border/40 bg-background/50 backdrop-blur-sm rounded-sm">
                <CardContent className="p-8">
                  <ShieldCheck className="w-8 h-8 text-primary mb-4" />
                  <h3 className="font-serif text-lg font-medium mb-2">Ciência Cromática</h3>
                  <p className="text-sm text-muted-foreground font-light leading-relaxed">
                    Método digital avançado para identificar com precisão matemática as tonalidades que rejuvenescem e fortalecem sua imagem.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 border-t border-border/50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold tracking-widest text-primary uppercase block mb-3">Nossos Serviços</span>
            <h2 className="font-serif text-3xl md:text-4xl font-light tracking-tight mb-4">
              Soluções de Imagem de <span className="italic font-normal">Alto Padrão</span>
            </h2>
            <p className="text-muted-foreground font-light text-sm md:text-base">
              Desenvolvemos um ecossistema completo de consultoria para lapidar sua presença executiva e social.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="border-border/40 bg-card/50 hover:border-primary/30 transition-all duration-300 rounded-sm flex flex-col justify-between">
                <CardContent className="p-8">
                  <div className="p-3 bg-primary/5 rounded-sm inline-block mb-6">
                    {service.icon}
                  </div>
                  <h3 className="font-serif text-xl font-medium mb-3">{service.title}</h3>
                  <p className="text-sm text-muted-foreground font-light leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <ul className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-xs text-muted-foreground">
                        <Check className="w-4 h-4 text-primary shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Portfolio / Outfit Showcase */}
      <section id="portfolio" className="py-24 border-t border-border/50 bg-card/20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <span className="text-xs font-semibold tracking-widest text-primary uppercase block mb-3">Estudo de Caso</span>
              <h2 className="font-serif text-3xl md:text-4xl font-light tracking-tight mb-6">
                Curadoria de Outfits: <br />
                <span className="italic font-normal text-primary">Inverno Frio & Porte Atlético</span>
              </h2>
              <p className="text-muted-foreground font-light leading-relaxed mb-8">
                Explore as combinações estratégicas desenvolvidas para o perfil de "Inverno Frio". Note como a seleção de metais frios, tecidos estruturados e paleta sóbria ressaltam a presença física de forma elegante e sutil.
              </p>

              {/* Tabs */}
              <div className="flex flex-col gap-3">
                {Object.entries(outfits).map(([key, value]) => (
                  <button
                    key={key}
                    onClick={() => setActiveTab(key)}
                    className={`text-left p-4 border-l-2 transition-all duration-200 ${
                      activeTab === key 
                        ? "border-primary bg-primary/5 text-foreground" 
                        : "border-border text-muted-foreground hover:border-muted-foreground/50"
                    }`}
                  >
                    <h4 className="font-serif font-medium text-base mb-1">{value.title}</h4>
                    <p className="text-xs font-light line-clamp-1">{value.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="relative group max-w-md w-full overflow-hidden border border-border/40 shadow-xl rounded-sm bg-background"
                >
                  <img 
                    src={outfits[activeTab as keyof typeof outfits].image} 
                    alt={outfits[activeTab as keyof typeof outfits].title} 
                    className="w-full aspect-[3/4] object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                    <span className="text-xs tracking-widest text-primary uppercase block mb-2 font-semibold">Exemplo Real</span>
                    <h3 className="font-serif text-2xl font-light mb-3">{outfits[activeTab as keyof typeof outfits].title}</h3>
                    <p className="text-xs text-white/80 font-light leading-relaxed mb-4">
                      {outfits[activeTab as keyof typeof outfits].desc}
                    </p>
                    <Button 
                      onClick={() => setSelectedOutfit(outfits[activeTab as keyof typeof outfits].image)}
                      variant="outline" 
                      className="text-xs uppercase tracking-wider text-white border-white/20 hover:bg-white/10 hover:text-white"
                    >
                      <Maximize2 className="w-3.5 h-3.5 mr-2" /> Ampliar Imagem
                    </Button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <Testimonials />

      {/* Method / Process Section */}
      <section id="process" className="py-24 border-t border-border/50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold tracking-widest text-primary uppercase block mb-3">O Caminho</span>
            <h2 className="font-serif text-3xl md:text-4xl font-light tracking-tight mb-4">
              Nossa Jornada de <span className="italic font-normal">Lapidação</span>
            </h2>
            <p className="text-muted-foreground font-light text-sm md:text-base">
              Um processo estruturado em 4 etapas para transformar sua presença visual de forma definitiva.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-border/40 hidden md:block -z-10" />
            
            {[
              { num: "01", title: "Análise Digital", desc: "Mapeamento cromático e visagista completo através de ferramentas digitais proprietárias." },
              { num: "02", title: "Definição Estratégica", desc: "Alinhamento da sua imagem com seus objetivos profissionais e de marca pessoal." },
              { num: "03", title: "Dossiê de Estilo", desc: "Entrega de um guia premium com recomendações de cores, tecidos, cortes e marcas." },
              { num: "04", title: "Acompanhamento", desc: "Suporte contínuo para compras, alfaiataria e ajustes finos do seu novo guarda-roupa." }
            ].map((step, idx) => (
              <div key={idx} className="bg-background p-6 border border-border/40 rounded-sm relative">
                <span className="font-serif text-4xl font-extralight text-primary/20 block mb-4">{step.num}</span>
                <h4 className="font-serif text-lg font-medium mb-2">{step.title}</h4>
                <p className="text-xs text-muted-foreground font-light leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 border-t border-border/50 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src={HERO_BG_URL} alt="Luxury pattern" className="w-full h-full object-cover" />
        </div>
        <div className="container relative z-10 text-center max-w-3xl mx-auto px-4">
          <span className="text-xs font-semibold tracking-[0.3em] uppercase block mb-4 text-primary-foreground/80">
            Sessões Exclusivas & Limitadas
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-light tracking-tight mb-6 leading-tight">
            Pronto para projetar sua <br />
            <span className="italic font-normal">melhor versão?</span>
          </h2>
          <p className="text-sm md:text-base text-primary-foreground/80 font-light max-w-xl mx-auto mb-10 leading-relaxed">
            Nossos atendimentos são estritamente limitados para garantir a máxima atenção aos detalhes e exclusividade para cada cliente. Reserve sua vaga hoje.
          </p>
          <Button 
            onClick={handleConsultation}
            size="lg" 
            className="bg-background text-foreground hover:bg-background/90 text-xs tracking-widest uppercase font-semibold px-8 py-6 rounded-sm transition-transform active:scale-95"
          >
            Agendar Sessão de Diagnóstico Gratuita
          </Button>
        </div>
      </section>

      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <a 
          href="https://wa.me/5511995086991?text=Ol%C3%A1%20Ricardo%2C%20gostaria%20de%20agendar%20uma%20consultoria%20de%20branding%20pessoal%20e%20colorimetria."
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-lg hover:bg-[#20ba5a] transition-all duration-300 hover:scale-110 active:scale-95 group relative"
          title="Fale Conosco no WhatsApp"
        >
          {/* Ripple animation effect */}
          <span className="absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75 animate-ping -z-10 group-hover:hidden"></span>
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" 
            alt="WhatsApp Oficial" 
            className="w-8 h-8"
          />
        </a>
      </div>

      {/* Footer */}
      <footer className="bg-card py-12 border-t border-border">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img src={LOGO_URL} alt="Ricardo Colaluca Logo" className="w-8 h-8 object-contain rounded-sm" />
            <span className="font-serif text-lg tracking-widest font-semibold uppercase">Ricardo Colaluca</span>
          </div>
          <p className="text-xs text-muted-foreground font-light">
            © {new Date().getFullYear()} Ricardo Colaluca. Todos os direitos reservados. Projetando poder e sofisticação.
          </p>
          {/* Social media icons removed */}
        </div>
      </footer>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedOutfit && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 cursor-zoom-out"
            onClick={() => setSelectedOutfit(null)}
          >
            <button className="absolute top-6 right-6 text-white p-2">
              <X className="w-8 h-8" />
            </button>
            <motion.img 
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              src={selectedOutfit} 
              alt="Expanded outfit" 
              className="max-h-[90vh] max-w-full object-contain rounded-sm"
            />
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
