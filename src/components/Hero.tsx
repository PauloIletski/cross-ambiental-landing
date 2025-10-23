import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

const Hero = () => {

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/default.jpg"
          alt="Background"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60" />
      </div>
      
      <div className="w-full px-2 sm:px-6 lg:px-8 relative z-10 py-8 sm:py-0">
        <div className="max-w-3xl animate-fade-in-up">
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 leading-tight">
            Cross Ambiental
            <span className="text-gradient block mt-1 sm:mt-2">
            Sua saúde segura conosco
            </span>
          </h1>
          
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 sm:mb-8 max-w-2xl">
          Soluções ambientais completas para condomínios, empresas e residências.
          Desobstrução, controle de pragas, limpeza de fossa e transporte de resíduos com segurança, agilidade e certificação desde 2005.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <a href="https://api.whatsapp.com/send?phone=5517982141777&text=Olá+gostaria+de+fazer+um+orçamento">
            <Button size="lg" className="group text-sm sm:text-base">
              Contrate já
              <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            </a>
            <a href="#servicos">
            <Button size="lg" variant="outline" className="text-sm sm:text-base">
            Conheça Nossos Serviços
            </Button>
            </a>
          </div>
        </div>
      </div>
      <div className="absolute bottom-7 left-1/2 -translate-x-1/2  animate-bounce sm:flex">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-1.5 bg-primary rounded-full" />
        </div>
      </div>
     
    </section>
  );
};

export default Hero;
