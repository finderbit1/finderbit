
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Zap, Target } from "lucide-react";
import heroImage from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden">
      {/* Background com efeito parallax */}
      <div 
        className="absolute inset-0 opacity-15 animate-scale-in"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-background/90" />
      
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="w-full h-full" style={{
          backgroundImage: `
            linear-gradient(rgba(0, 212, 255, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 212, 255, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }} />
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl">
          {/* Badge de destaque */}
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-8 animate-fade-in-up">
            <Sparkles className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-sm font-medium text-primary">Soluções Digitais de Alto Impacto</span>
          </div>
          
          <h1 className="hero-text mb-6 animate-fade-in-up">
            Finderbit —
            <br />
            <span className="text-foreground animate-fade-in-up" style={{animationDelay: '0.3s'}}>
              Bit a bit, solução por solução
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl leading-relaxed animate-fade-in-up" style={{animationDelay: '0.6s'}}>
            Desenvolvemos <span className="text-primary font-semibold">landing pages</span>, 
            <span className="text-primary font-semibold"> sistemas personalizados</span> e oferecemos 
            <span className="text-primary font-semibold"> consultoria técnica</span>. 
            Transformamos suas ideias em soluções digitais eficientes que impulsionam resultados.
          </p>
          
          {/* Estatísticas rápidas */}
          <div className="flex flex-wrap gap-8 mb-8 animate-fade-in-up" style={{animationDelay: '0.8s'}}>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-sm text-muted-foreground">+50 Projetos Entregues</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-sm text-muted-foreground">+95% Satisfação</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-sm text-muted-foreground">Suporte 24/7</span>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{animationDelay: '1s'}}>
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground glow-effect hover:scale-105 transition-all duration-300 group"
            >
              <Zap className="w-5 h-5 mr-2 group-hover:animate-pulse" />
              Fale com um especialista
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground hover:scale-105 transition-all duration-300 group"
            >
              <Target className="w-5 h-5 mr-2" />
              Nossos serviços
            </Button>
          </div>
        </div>
      </div>
      
      {/* Sistema orbital planetário */}
      <div className="absolute top-1/2 right-10 w-80 h-80 opacity-40">
        {/* Órbita principal (Sol central) */}
        <div className="absolute top-1/2 left-1/2 w-6 h-6 bg-gradient-primary rounded-full transform -translate-x-1/2 -translate-y-1/2 animate-pulse-glow"></div>
        
        {/* Primeira órbita */}
        <div className="absolute top-1/2 left-1/2 w-60 h-60 border border-primary/20 rounded-full transform -translate-x-1/2 -translate-y-1/2">
          <div className="absolute top-0 left-1/2 w-4 h-4 bg-primary/70 rounded-full transform -translate-x-1/2 -translate-y-1/2 animate-orbit-planet-1">
            <div className="w-full h-full rounded-full animate-pulse-glow"></div>
          </div>
        </div>
        
        {/* Segunda órbita */}
        <div className="absolute top-1/2 left-1/2 w-80 h-80 border border-primary/15 rounded-full transform -translate-x-1/2 -translate-y-1/2">
          <div className="absolute top-0 left-1/2 w-5 h-5 bg-primary/50 rounded-full transform -translate-x-1/2 -translate-y-1/2 animate-orbit-planet-2">
            <div className="w-full h-full rounded-full animate-float"></div>
          </div>
        </div>
        
        {/* Terceira órbita */}
        <div className="absolute top-1/2 left-1/2 w-96 h-96 border border-primary/10 rounded-full transform -translate-x-1/2 -translate-y-1/2">
          <div className="absolute top-0 left-1/2 w-3 h-3 bg-primary/30 rounded-full transform -translate-x-1/2 -translate-y-1/2 animate-orbit-planet-3">
            <div className="w-full h-full rounded-full animate-bounce-gentle"></div>
          </div>
        </div>
      </div>
      
      {/* Elementos orbitais menores espalhados */}
      <div className="absolute top-1/4 left-10 w-16 h-16 opacity-30">
        <div className="w-full h-full border border-primary/20 rounded-full animate-rotate-slow">
          <div className="absolute top-0 left-1/2 w-2 h-2 bg-primary/40 rounded-full transform -translate-x-1/2 -translate-y-1/2 animate-orbit-planet-1"></div>
        </div>
      </div>
      
      <div className="absolute bottom-1/3 left-20 w-20 h-20 opacity-25">
        <div className="w-full h-full border border-primary/15 rounded-full animate-rotate-slow" style={{animationDuration: '40s'}}>
          <div className="absolute top-0 left-1/2 w-3 h-3 bg-primary/30 rounded-full transform -translate-x-1/2 -translate-y-1/2 animate-orbit-planet-2"></div>
        </div>
      </div>
      
      <div className="absolute top-2/3 right-1/4 w-12 h-12 opacity-35">
        <div className="w-full h-full border border-primary/25 rounded-full animate-rotate-slow" style={{animationDuration: '20s'}}>
          <div className="absolute top-0 left-1/2 w-2 h-2 bg-primary/50 rounded-full transform -translate-x-1/2 -translate-y-1/2 animate-orbit-planet-3"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
