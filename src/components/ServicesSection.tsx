
import { Code, Monitor, Users, Package, ArrowRight, CheckCircle, Zap, Target } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const ServicesSection = () => {
  const services = [
    {
      icon: Monitor,
      title: "Landing Pages",
      description: "Páginas de conversão otimizadas para capturar leads e aumentar suas vendas.",
      features: ["Design Responsivo", "SEO Otimizado", "Analytics Integrado", "A/B Testing"],
      price: "A partir de R$ 2.500",
      delay: "0s",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Code,
      title: "Sistemas Personalizados",
      description: "Desenvolvimento de software sob medida para atender às necessidades específicas do seu negócio.",
      features: ["Arquitetura Escalável", "API RESTful", "Banco de Dados", "Deploy Automatizado"],
      price: "Sob consulta",
      delay: "0.2s",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Users,
      title: "Consultoria Técnica",
      description: "Orientação especializada para escolher as melhores tecnologias e arquiteturas para seus projetos.",
      features: ["Análise de Arquitetura", "Code Review", "Mentoria Técnica", "Documentação"],
      price: "R$ 200/hora",
      delay: "0.4s",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: Package,
      title: "Sistema de Estoque",
      description: "Soluções completas para gerenciamento de inventário, controle de produtos e relatórios.",
      features: ["Controle de Inventário", "Relatórios Avançados", "Integração ERP", "Mobile App"],
      price: "A partir de R$ 5.000",
      delay: "0.6s",
      color: "from-orange-500 to-red-500"
    }
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-background to-secondary/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-6">
            <Zap className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-sm font-medium text-primary">Nossos Serviços</span>
          </div>
          <h2 className="section-title">Soluções que impulsionam resultados</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Oferecemos soluções completas em desenvolvimento de software para transformar suas ideias em realidade digital
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card 
                key={index} 
                className="group bg-card/50 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-500 hover-lift animate-slide-up glass-effect relative overflow-hidden"
                style={{animationDelay: service.delay}}
              >
                {/* Gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                
                <CardHeader className="text-center relative z-10">
                  <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-foreground group-hover:text-primary transition-colors duration-300 text-lg">
                    {service.title}
                  </CardTitle>
                  <div className="text-primary font-semibold text-sm">
                    {service.price}
                  </div>
                </CardHeader>
                
                <CardContent className="relative z-10">
                  <CardDescription className="text-center text-muted-foreground mb-4 leading-relaxed">
                    {service.description}
                  </CardDescription>
                  
                  {/* Features list */}
                  <div className="space-y-2 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all duration-300"
                  >
                    <Target className="w-4 h-4 mr-2" />
                    Saiba mais
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
        
        {/* CTA Section */}
        <div className="mt-16 text-center animate-fade-in-up" style={{animationDelay: '0.8s'}}>
          <div className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-semibold mb-4">Pronto para transformar sua ideia em realidade?</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Entre em contato conosco e descubra como podemos ajudar seu negócio a crescer com tecnologia de ponta.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground glow-effect">
                <Zap className="w-5 h-5 mr-2" />
                Solicitar Orçamento
              </Button>
              <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                <Users className="w-5 h-5 mr-2" />
                Agendar Consultoria
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
