const stats = [
  { number: "500+", label: "Projetos Realizados" },
  { number: "50+", label: "Empresas Parceiras" },
  { number: "2M+", label: "Toneladas de CO₂ Reduzidas" },
  { number: "95%", label: "Satisfação dos Clientes" },
];

const Impact = () => {
  return (
    <section id="impacto" className="py-20 bg-gradient-hero text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Nosso Impacto
          </h2>
          <p className="text-lg opacity-90 max-w-2xl mx-auto">
            Números que refletem nosso compromisso com um futuro mais sustentável
          </p>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="text-center animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-5xl sm:text-6xl font-bold mb-2">{stat.number}</div>
              <div className="text-lg opacity-90">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Impact;
