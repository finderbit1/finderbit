import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Maria Silva",
      role: "CEO, TechStart",
      content: "A Finderbit transformou completamente nossa presença digital. O sistema de estoque que desenvolveram aumentou nossa eficiência em 300%.",
      rating: 5,
      avatar: "MS"
    },
    {
      name: "João Santos",
      role: "Diretor, E-commerce Plus",
      content: "Landing page incrível! Nossa taxa de conversão subiu de 2% para 8% em apenas 3 meses. Profissionais excepcionais.",
      rating: 5,
      avatar: "JS"
    },
    {
      name: "Ana Costa",
      role: "Fundadora, Consultoria ABC",
      content: "A consultoria técnica da Finderbit nos ajudou a escolher as tecnologias certas. Economizamos meses de desenvolvimento.",
      rating: 5,
      avatar: "AC"
    },
    {
      name: "Carlos Oliveira",
      role: "CTO, StartupXYZ",
      content: "Sistema personalizado entregue no prazo e superando expectativas. Suporte técnico impecável e sempre disponível.",
      rating: 5,
      avatar: "CO"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-secondary/20 to-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="section-title">O que nossos clientes dizem</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Resultados reais de clientes reais. Veja como transformamos negócios através da tecnologia.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index} 
              className="bg-card/50 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-500 hover-lift animate-slide-up glass-effect"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                
                <Quote className="w-8 h-8 text-primary/30 mb-4" />
                
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>
                
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center text-primary-foreground font-semibold text-sm">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Estatísticas de satisfação */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center animate-fade-in-up" style={{animationDelay: '0.5s'}}>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-primary">98%</div>
            <div className="text-sm text-muted-foreground">Satisfação</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-primary">50+</div>
            <div className="text-sm text-muted-foreground">Projetos</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-primary">24/7</div>
            <div className="text-sm text-muted-foreground">Suporte</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-primary">100%</div>
            <div className="text-sm text-muted-foreground">Entrega</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
