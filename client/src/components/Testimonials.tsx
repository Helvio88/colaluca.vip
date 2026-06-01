import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Quote, Star } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Chrystian Moraes",
      role: "Personal Trainer",
      image: "/images/chrystian.jpg",
      quote: "O trabalho dele mudou completamente a forma de enxergar estilo e combinação de roupas. Ele consegue transmitir muito bem como se vestir para cada ambiente, valorizando presença e personalidade no visual. Tem um olhar diferenciado para os detalhes e um talento que realmente faz diferença.",
      rating: 5
    },
    {
      name: "Douglas Sales",
      role: "CEO Oliveira & Sales Sociedade de Advogados",
      image: "/images/douglas.jpg",
      quote: "Conhecer o Ricardo foi um divisor de águas na minha imagem e autoestima. Como advogado, ele fez uma consultoria completa, alinhando meu estilo à minha rotina profissional e pessoal. O resultado foi mais elegância, confiança e autenticidade. Ele não vende só roupas, ele entrega posicionamento.",
      rating: 5
    },
    {
      name: "Caio Veggi",
      role: "Médico",
      image: "/images/caio.png",
      quote: "O branding com o Ricardo foi minha virada de chave! Ganhei autoestima e praticidade. Entendo cada look, vendo mais e sobra tempo para o que importa. Sucesso total na rotina e no trabalho!",
      rating: 5
    }
  ];

  return (
    <section className="py-24 border-t border-border/50 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-widest text-primary uppercase block mb-3">Depoimentos</span>
          <h2 className="font-serif text-3xl md:text-4xl font-light tracking-tight mb-4">
            A Opinião de Quem <span className="italic font-normal">Alcançou o Topo</span>
          </h2>
          <p className="text-muted-foreground font-light text-sm md:text-base">
            Veja como transformamos a imagem e a autoconfiança de grandes líderes do mercado nacional.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Card className="border-border/40 bg-card/40 hover:border-primary/20 transition-all duration-300 rounded-sm h-full flex flex-col justify-between">
                <CardContent className="p-8 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                      ))}
                    </div>
                    <Quote className="w-8 h-8 text-primary/10 mb-4" />
                    <p className="text-sm text-muted-foreground font-light leading-relaxed italic mb-6">
                      "{t.quote}"
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-4 border-t border-border/40 pt-6">
                    <img 
                      src={t.image} 
                      alt={t.name} 
                      className="w-12 h-12 rounded-full object-cover grayscale hover:grayscale-0 transition-all duration-300 border border-border"
                    />
                    <div>
                      <h4 className="font-serif font-medium text-sm text-foreground">{t.name}</h4>
                      <p className="text-xs text-muted-foreground font-light">{t.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
