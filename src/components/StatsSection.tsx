import { TrendingUp, Users, Clock, Award, Target, Zap } from "lucide-react";

const StatsSection = () => {
  const stats = [
    {
      icon: TrendingUp,
      value: "300%",
      label: "Aumento Médio de Conversão",
      description: "Nossas landing pages geram resultados excepcionais",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: Users,
      value: "50+",
      label: "Clientes Satisfeitos",
      description: "Empresas que confiam em nossas soluções",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Clock,
      value: "24/7",
      label: "Suporte Técnico",
      description: "Estamos sempre disponíveis para você",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Award,
      value: "98%",
      label: "Taxa de Satisfação",
      description: "Clientes que recomendam nossos serviços",
      color: "from-orange-500 to-red-500"
    },
    {
      icon: Target,
      value: "100%",
      label: "Projetos Entregues",
      description: "Nunca deixamos um cliente na mão",
      color: "from-indigo-500 to-blue-500"
    },
    {
      icon: Zap,
      value: "48h",
      label: "Tempo de Resposta",
      description: "Resposta rápida para suas necessidades",
      color: "from-yellow-500 to-orange-500"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-secondary/10 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="w-full h-full" style={{
          backgroundImage: `
            radial-gradient(circle at 25% 25%, rgba(0, 212, 255, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 75% 75%, rgba(0, 212, 255, 0.1) 0%, transparent 50%)
          `
        }} />
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-6">
            <TrendingUp className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-sm font-medium text-primary">Nossos Resultados</span>
          </div>
          <h2 className="section-title">Números que comprovam nossa excelência</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Resultados reais de projetos reais. Veja como transformamos negócios através da tecnologia.
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div 
                key={index}
                className="group text-center animate-slide-up hover-lift"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <div className="relative">
                  {/* Background glow effect */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-500`} />
                  
                  <div className="relative bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-6 glass-effect group-hover:border-primary/50 transition-all duration-500">
                    <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    
                    <div className="text-3xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                      {stat.value}
                    </div>
                    
                    <div className="text-sm font-semibold text-foreground mb-2">
                      {stat.label}
                    </div>
                    
                    <div className="text-xs text-muted-foreground leading-relaxed">
                      {stat.description}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Bottom CTA */}
        <div className="mt-16 text-center animate-fade-in-up" style={{animationDelay: '0.8s'}}>
          <div className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-semibold mb-4">Quer fazer parte desses resultados?</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Junte-se aos nossos clientes satisfeitos e transforme seu negócio com tecnologia de ponta.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 glow-effect">
                <Zap className="w-5 h-5 mr-2 inline" />
                Começar Agora
              </button>
              <button className="border border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105">
                <Users className="w-5 h-5 mr-2 inline" />
                Ver Cases de Sucesso
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
