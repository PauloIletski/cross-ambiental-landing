import { Target, Heart, Globe, MedalIcon, User } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Missão",
    description: "Oferecemos inovação e excelência em cada serviço, cuidando da nossa equipe e atendendo cada cliente de forma única.",
  },
  {
    icon: Heart,
    title: "Valores",
    description: "Nosso compromisso é suprir as necessidades dos clientes com soluções inovadoras e confiáveis, sendo referência em todo o Brasil.",
  },
  {
    icon: Globe,
    title: "Visão",
    description: "Ser referência em serviços inovadores e de qualidade, entregando profissionalismo, eficiência e transparência em cada atendimento.",
  },
  {
    icon: MedalIcon ,
    title: "Política de Qualidade",
    description: "Excelência em serviços, segurança e sustentabilidade, com responsabilidade ambiental e total transparência",
  },
  {
    icon: User ,
    title: "Responsabilidade Social",
    description: "Promovemos qualidade de vida através de serviços sustentáveis e certificados em dedetização, limpeza, jardinagem e higienização.",
  }
];

const Mission = () => {
  return (
    <section id="sobre" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Nosso <span className="text-gradient">Propósito</span>
          </h2>
          <p className="text-lg text-muted-foreground">
          Compromisso com a sustentabilidade, respeito às pessoas e eficiência em cada solução que oferecemos.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {values.map((value, index) => (
            <div 
              key={index}
              className="text-center p-6 rounded-xl bg-card border border-border hover:shadow-medium transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-4">
                <value.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Mission;
