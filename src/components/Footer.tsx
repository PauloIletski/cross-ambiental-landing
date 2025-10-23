import { Mail, Phone, MapPin } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border py-8 sm:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Desktop Layout */}
        <div className="hidden md:grid md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1">
            <div className="flex items-center mb-4">
              <div className="w-24 h-24 relative">
                <Image
                  src="/images/logo.png"
                  alt="Cross Ambiental Logo"
                  fill
                  className="object-contain"
                  sizes="80px"
                />
              </div>
            </div>
            <p className="text-muted-foreground text-base">
              Sua saúde segura conosco. Serviços de desentupimento, controle de pragas e limpeza.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4 text-base">Navegação</h3>
            <ul className="space-y-2 text-muted-foreground text-base">
              <li><a href="#servicos" className="hover:text-primary transition-colors">Serviços</a></li>
              <li><a href="#sobre" className="hover:text-primary transition-colors">Sobre</a></li>
              <li><a href="#atendimento" className="hover:text-primary transition-colors">Atendimento</a></li>
              <li><a href="#clientes" className="hover:text-primary transition-colors">Clientes</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4 text-base">Contato</h3>
            <ul className="space-y-2 text-muted-foreground text-base">
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>contato@crossambiental.com.br</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>(17) 98214-1777</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>Barretos, SP</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4 text-base">Atendimento</h3>
            <p className="text-muted-foreground text-sm mb-3">
              24 horas por dia, 7 dias por semana. Atendimento em Barretos e região.
            </p>
            <a href="https://api.whatsapp.com/send?phone=5517982141777&text=Olá+gostaria+de+fazer+um+orçamento">
            <Button variant="default" size="sm">
              Atendimento 24 horas
            </Button>
            </a>
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="md:hidden space-y-6 mb-6">
          {/* Logo e descrição */}
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="w-20 h-20 relative">
                <Image
                  src="/images/logo.png"
                  alt="Cross Ambiental Logo"
                  fill
                  className="object-contain"
                  sizes="80px"
                />
              </div>
            </div>
            <p className="text-muted-foreground text-sm">
              Sua saúde segura conosco. Serviços de desentupimento, controle de pragas e limpeza.
            </p>
          </div>
           {/* Atendimento */}
           <div className="text-center">
            <h3 className="font-semibold mb-3 text-sm">Atendimento</h3>
            <p className="text-muted-foreground text-xs mb-3">
              24 horas por dia, 7 dias por semana. Atendimento em Barretos e região.
            </p>
            <a href="https://api.whatsapp.com/send?phone=5517982141777&text=Olá+gostaria+de+fazer+um+orçamento">
            <Button variant="default" size="sm" className="text-xs">
              Atendimento 24 horas
            </Button>
            </a>
          </div>

          {/* Navegação e Contato em linha */}
          <div className="flex flex-col sm:flex-row gap-6">
            <div className="flex-1">
              <h3 className="font-semibold mb-3 text-sm">Navegação</h3>
              <ul className="space-y-1 text-muted-foreground text-sm">
                <li><a href="#servicos" className="hover:text-primary transition-colors">Serviços</a></li>
                <li><a href="#sobre" className="hover:text-primary transition-colors">Sobre</a></li>
                <li><a href="#atendimento" className="hover:text-primary transition-colors">Atendimento</a></li>
                <li><a href="#clientes" className="hover:text-primary transition-colors">Clientes</a></li>
              </ul>
            </div>
            
            <div className="flex-1">
              <h3 className="font-semibold mb-3 text-sm">Contato</h3>
              <ul className="space-y-1 text-muted-foreground text-sm">
                <li className="flex items-center space-x-2">
                  <Mail className="w-3 h-3" />
                  <span>contato@crossambiental.com.br</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Phone className="w-3 h-3" />
                  <span>(17) 98214-1777</span>
                </li>
                <li className="flex items-center space-x-2">
                  <MapPin className="w-3 h-3" />
                  <span>Barretos, SP</span>
                </li>
              </ul>
            </div>
          </div>

         
        </div>
        
        <div className="pt-8 border-t border-border text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Cross Ambiental. Todos os direitos reservados.</p>
          <p className="mt-2 text-sm">
            Desenvolvido por{" "}
            <a 
              href="https://api.whatsapp.com/send?phone=5517981048717&text=Olá+gostei+do+site+da+cross+ambiental+e+gostaria+de+fazer+um+orçamento" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary hover:text-primary/80 transition-colors font-medium"
            >
              Paulo Vieira
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;