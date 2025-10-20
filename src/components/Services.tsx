import { Card, CardContent } from "@/components/ui/card";
import { Leaf, Recycle, FileCheck } from "lucide-react";
import service1 from "@/assets/service-1.jpg";
import service2 from "@/assets/service-2.jpg";
import service3 from "@/assets/service-3.jpg";

const services = [
  {
    icon: Leaf,
    title: "Energia Renovável",
    description: "Consultoria em energia limpa e implementação de soluções sustentáveis para sua empresa.",
    image: service1,
  },
  {
    icon: Recycle,
    title: "Gestão de Resíduos",
    description: "Programas completos de reciclagem e descarte consciente de materiais.",
    image: service2,
  },
  {
    icon: FileCheck,
    title: "Consultoria Ambiental",
    description: "Análise e adequação às normas ambientais com expertise e compromisso.",
    image: service3,
  },
];

const Services = () => {
  return (
    <section id="servicos" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Nossos <span className="text-gradient">Serviços</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Soluções completas para tornar sua empresa mais sustentável e ambientalmente responsável
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-large transition-all duration-300 animate-fade-in-up border-border overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60" />
              </div>
              
              <CardContent className="p-6">
                <service.icon className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-2xl font-semibold mb-3">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
