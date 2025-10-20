import { Target, Heart, Globe } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Missão",
    description: "Promover soluções ambientais que transformem empresas e protejam nosso planeta.",
  },
  {
    icon: Heart,
    title: "Valores",
    description: "Compromisso, inovação e respeito ao meio ambiente em cada projeto.",
  },
  {
    icon: Globe,
    title: "Visão",
    description: "Ser referência em sustentabilidade e impacto ambiental positivo.",
  },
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
            Acreditamos que empresas podem ser agentes de mudança positiva. Nossa missão é 
            tornar a sustentabilidade acessível, prática e lucrativa para todos.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div 
              key={index}
              className="text-center p-8 rounded-xl bg-card border border-border hover:shadow-medium transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
                <value.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">{value.title}</h3>
              <p className="text-muted-foreground">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Mission;
