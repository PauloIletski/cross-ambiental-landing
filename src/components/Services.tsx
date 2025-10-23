import { Card, CardContent } from "@/components/ui/card";
import { Wrench, Bug, Droplets, Truck } from "lucide-react";
import Image from "next/image";

const services = [
  {
    icon: Wrench,
    title: "Desobstrução",
    description: "Desentupimento profissional de tubulações, esgotos e sistemas de drenagem com equipamentos modernos.",
    image: "/images/service-desobstrucao.jpg",
  },
  {
    icon: Bug,
    title: "Controle de Pragas",
    description: "Eliminação e prevenção de pragas urbanas com métodos seguros e eficazes.",
    image: "/images/service-pragas.jpg",
  },
  {
    icon: Droplets,
    title: "Limpeza de Fossa",
    description: "Limpeza e manutenção de fossas sépticas com equipamentos especializados e descarte adequado.",
    image: "/images/service-fossa.jpg",
  },
  {
    icon: Truck,
    title: "Transporte de Resíduos",
    description: "Coleta e transporte especializado de resíduos com destinação ambientalmente correta.",
    image: "/images/service-residuos.jpg",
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
          Transformamos espaços de forma segura e sustentável, oferecendo serviços profissionais que eliminam pragas, resíduos e problemas, garantindo saúde e tranquilidade para empresas, condomínios e residências.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-large transition-all duration-300 animate-fade-in-up border-border overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-48 overflow-hidden">
                <Image 
                  src={service.image} 
                  alt={service.title}
                  fill
                   sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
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
