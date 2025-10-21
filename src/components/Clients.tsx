import { Building2, Factory, Leaf, TreePine, Droplets, Wind } from "lucide-react";

const Clients = () => {
  const clients = [
    { name: "EcoTech Industries", icon: Factory },
    { name: "GreenBuild Corp", icon: Building2 },
    { name: "NatureFirst", icon: Leaf },
    { name: "ForestCare", icon: TreePine },
    { name: "AquaPure", icon: Droplets },
    { name: "CleanAir Solutions", icon: Wind },
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl font-bold mb-4 text-foreground">
            Nossos Clientes
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Empresas que confiam em nossas soluções sustentáveis
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {clients.map((client, index) => {
            const Icon = client.icon;
            return (
              <div
                key={index}
                className="flex flex-col items-center justify-center p-6 rounded-lg bg-card hover:shadow-medium transition-all duration-300 hover:scale-105 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Icon className="w-12 h-12 text-primary mb-3" />
                <span className="text-sm font-medium text-center text-muted-foreground">
                  {client.name}
                </span>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground">
            + de <span className="text-primary font-bold">150 empresas</span> parceiras
          </p>
        </div>
      </div>
    </section>
  );
};

export default Clients;
