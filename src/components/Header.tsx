
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, Mail } from "lucide-react";
import { useState } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-xl border-b border-border/50 animate-fade-in">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3 animate-fade-in-left group cursor-pointer">
            <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center animate-pulse-glow group-hover:scale-110 transition-transform duration-300 shadow-lg">
              <span className="text-primary-foreground font-bold text-lg">FB</span>
            </div>
            <div>
              <span className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                Finderbit
              </span>
              <div className="text-xs text-muted-foreground -mt-1">
                Solutions
              </div>
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <a 
              href="#home" 
              className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110 animate-fade-in relative group"
            >
              Início
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a 
              href="#services" 
              className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110 animate-fade-in relative group" 
              style={{animationDelay: '0.1s'}}
            >
              Serviços
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a 
              href="#technologies" 
              className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110 animate-fade-in relative group" 
              style={{animationDelay: '0.2s'}}
            >
              Tecnologias
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a 
              href="#portfolio" 
              className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110 animate-fade-in relative group" 
              style={{animationDelay: '0.3s'}}
            >
              Portfolio
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
          </nav>
          
          {/* Desktop CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-4 animate-fade-in-right">
            <Button 
              variant="outline" 
              size="sm"
              className="border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              <Phone className="w-4 h-4 mr-2" />
              (11) 99999-9999
            </Button>
            <Button 
              variant="default" 
              size="sm"
              className="bg-primary hover:bg-primary/90 text-primary-foreground glow-effect hover:scale-105 transition-all duration-300"
            >
              <Mail className="w-4 h-4 mr-2" />
              Fale Conosco
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="lg:hidden p-2 rounded-lg hover:bg-secondary/50 transition-colors duration-300 animate-fade-in-right"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-foreground" />
            ) : (
              <Menu className="w-6 h-6 text-foreground" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4 py-4 border-t border-border/50 animate-fade-in">
            <nav className="flex flex-col space-y-4">
              <a 
                href="#home" 
                className="text-muted-foreground hover:text-primary transition-all duration-300 py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Início
              </a>
              <a 
                href="#services" 
                className="text-muted-foreground hover:text-primary transition-all duration-300 py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Serviços
              </a>
              <a 
                href="#technologies" 
                className="text-muted-foreground hover:text-primary transition-all duration-300 py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Tecnologias
              </a>
              <a 
                href="#portfolio" 
                className="text-muted-foreground hover:text-primary transition-all duration-300 py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Portfolio
              </a>
              <div className="pt-4 border-t border-border/50 space-y-3">
                <Button 
                  variant="outline" 
                  size="sm"
                  className="w-full border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  (11) 99999-9999
                </Button>
                <Button 
                  variant="default" 
                  size="sm"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Fale Conosco
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
