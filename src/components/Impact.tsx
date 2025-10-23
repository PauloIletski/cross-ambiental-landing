import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const Impact = () => {
  return (
    <section id="atendimento" className="py-20 bg-gradient-hero text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Nosso Atendimento
          </h2>
          <p className="text-lg opacity-90 max-w-2xl mx-auto">
            Sempre a postos para te atender, 24 horas por dia 7 dias por semana!
          </p>
        </div>
        <div className="container flex justify-center mx-auto px-4 sm:px-6 lg:px-8">
          <a href="https://api.whatsapp.com/send?phone=5517982141777&text=Olá+gostaria+de+fazer+um+orçamento">
            <Button
              size="lg"
              className="
                  bg-white text-green-600
                  hover:bg-white hover:text-green-600
                  focus:bg-white focus:text-green-600
                  border border-green-600
                  group text-sm sm:text-base
                  transition-colors
                        "
            >
              Contrate já
              <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </a>
        </div>

      </div>
    </section>
  );
};

export default Impact;
