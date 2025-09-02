import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Phone, Mail, MessageCircle, Calendar } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-primary/10 via-background to-secondary/20 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="w-full h-full" style={{
          backgroundImage: `
            radial-gradient(circle at 20% 20%, rgba(0, 212, 255, 0.2) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(0, 212, 255, 0.2) 0%, transparent 50%),
            radial-gradient(circle at 40% 60%, rgba(0, 212, 255, 0.1) 0%, transparent 50%)
          `
        }} />
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-8">
              <Zap className="w-4 h-4 text-primary animate-pulse" />
              <span className="text-sm font-medium text-primary">Pronto para começar?</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="gradient-text">Transforme sua ideia</span>
              <br />
              <span className="text-foreground">em realidade digital</span>
            </h2>
            
            <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
              Não perca mais tempo com soluções genéricas. Nossa equipe especializada está pronta para 
              desenvolver a solução perfeita para seu negócio, com tecnologia de ponta e suporte completo.
            </p>
          </div>
          
          {/* CTA Buttons Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            <div className="group">
              <Button 
                size="lg" 
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground glow-effect hover:scale-105 transition-all duration-300 group h-16"
              >
                <Phone className="w-5 h-5 mr-2 group-hover:animate-pulse" />
                <div className="text-left">
                  <div className="font-semibold">Ligue Agora</div>
                  <div className="text-xs opacity-90">(11) 99999-9999</div>
                </div>
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
            
            <div className="group">
              <Button 
                variant="outline" 
                size="lg"
                className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground hover:scale-105 transition-all duration-300 group h-16"
              >
                <Mail className="w-5 h-5 mr-2" />
                <div className="text-left">
                  <div className="font-semibold">Envie um Email</div>
                  <div className="text-xs opacity-70">contato@finderbit.dev</div>
                </div>
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
            
            <div className="group">
              <Button 
                variant="outline" 
                size="lg"
                className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground hover:scale-105 transition-all duration-300 group h-16"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                <div className="text-left">
                  <div className="font-semibold">WhatsApp</div>
                  <div className="text-xs opacity-70">Chat direto</div>
                </div>
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
            
            <div className="group">
              <Button 
                variant="outline" 
                size="lg"
                className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground hover:scale-105 transition-all duration-300 group h-16"
              >
                <Calendar className="w-5 h-5 mr-2" />
                <div className="text-left">
                  <div className="font-semibold">Agendar Call</div>
                  <div className="text-xs opacity-70">30 min grátis</div>
                </div>
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
          
          {/* Trust indicators */}
          <div className="animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span>Resposta em até 2 horas</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                <span>Orçamento gratuito</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
                <span>Suporte 24/7</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
                <span>Garantia de entrega</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
