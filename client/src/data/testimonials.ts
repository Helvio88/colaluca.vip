export type Testimonial = {
  id: string;
  name: string;
  role: string;
  image: string;
  quote: string;
  rating: number;
  /** When any testimonial is featured, only those appear on the home carousel. */
  featured?: boolean;
};

export const testimonials: Testimonial[] = [
  {
    id: "fabio-tavian-campos",
    name: "Fabio Tavian Campos",
    role: "CEO Duarte Campos Advogados",
    image: "/images/fabio.png",
    quote:
      "Desde que comecei a treinar e fazer consultoria de imagem com o Ricardo, minha transformação foi muito além da estética. Ganhei mais confiança, melhorei minha autoestima, mudei meu corpo e minha mentalidade. Hoje me sinto mais seguro, mais bonito e percebo que minha presença é notada de uma forma diferente. O Ricardo tem a capacidade de enxergar e desenvolver o melhor de cada pessoa. Recomendo de olhos fechados.",
    rating: 5,
    featured: true,
  },
  {
    id: "chrystian-moraes",
    name: "Chrystian Moraes",
    role: "Personal Trainer",
    image: "/images/chrystian.jpg",
    quote:
      "O trabalho dele mudou completamente a forma de enxergar estilo e combinação de roupas. Ele consegue transmitir muito bem como se vestir para cada ambiente, valorizando presença e personalidade no visual. Tem um olhar diferenciado para os detalhes e um talento que realmente faz diferença.",
    rating: 5,
    featured: true,
  },
  {
    id: "douglas-sales",
    name: "Douglas Sales",
    role: "CEO Oliveira & Sales Sociedade de Advogados",
    image: "/images/douglas.jpg",
    quote:
      "Conhecer o Ricardo foi um divisor de águas na minha imagem e autoestima. Como advogado, ele fez uma consultoria completa, alinhando meu estilo à minha rotina profissional e pessoal. O resultado foi mais elegância, confiança e autenticidade. Ele não vende só roupas, ele entrega posicionamento.",
    rating: 5,
    featured: true,
  },
  {
    id: "caio-veggi",
    name: "Caio Veggi",
    role: "Médico",
    image: "/images/caio.png",
    quote:
      "O branding com o Ricardo foi minha virada de chave! Ganhei autoestima e praticidade. Entendo cada look, vendo mais e sobra tempo para o que importa. Sucesso total na rotina e no trabalho!",
    rating: 5,
    featured: true,
  },
];

/** Testimonials shown on the home page carousel. */
export function getHomeTestimonials(): Testimonial[] {
  const featured = testimonials.filter((t) => t.featured);
  return featured.length > 0 ? featured : testimonials;
}