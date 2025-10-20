import { Button } from "@/components/ui/button";
import { Leaf } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <Leaf className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold text-foreground">EcoVida</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#servicos" className="text-foreground hover:text-primary transition-colors">
              Serviços
            </a>
            <a href="#sobre" className="text-foreground hover:text-primary transition-colors">
              Sobre
            </a>
            <a href="#impacto" className="text-foreground hover:text-primary transition-colors">
              Impacto
            </a>
            <Button variant="default" size="sm">
              Contato
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
