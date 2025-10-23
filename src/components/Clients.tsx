"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

const Clients = () => {
  const clients = [
    { name: "Bradesco", logo: "/images/bradesco.png" },
    { name: "Senac", logo: "/images/senac.png" },
    { name: "Prefeitura Municipal de Barretos", logo: "/images/barretos.png" },
    { name: "Câmara Municipal de Barretos", logo: "/images/barretos.png" },
    { name: "Prefeitura Municipal de Miguelópolis", logo: "/images/miguelopolis.jpg" },
    { name: "Câmara Municipal de Cajobi", logo: "/images/CajobiCamara.jpg" },
    { name: "North Shoping Barretos", logo: "/images/northshopping.png" },
    { name: "Subway", logo: "/images/subway.png" },
    { name: "Giraffas", logo: "/images/giraffas.png" },
    { name: "Enzo Fast Pizza", logo: "/images/enzo-pizzaria.jpg" },
    { name: "Dommus", logo: "/images/dommus.png" },
    { name: "Danubio Azul", logo: "/images/danubioazul.gif" },
  ];

  // Número de itens por slide de forma responsiva
  const [itemsPerSlide, setItemsPerSlide] = useState(2);

  useEffect(() => {
    function updateItemsPerSlide() {
      if (window.innerWidth >= 1024) {
        setItemsPerSlide(5);
      } else if (window.innerWidth >= 768) {
        setItemsPerSlide(4);
      } else if (window.innerWidth >= 640) {
        setItemsPerSlide(3);
      } else {
        setItemsPerSlide(2);
      }
    }
    updateItemsPerSlide();
    window.addEventListener("resize", updateItemsPerSlide);
    return () => window.removeEventListener("resize", updateItemsPerSlide);
  }, []);

  const totalSlides = Math.ceil(clients.length / itemsPerSlide);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-scroll
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 5000);
    return () => clearInterval(interval);
  }, [totalSlides]);

  // Garante o slide correto se mudar o resize
  useEffect(() => {
    if (currentSlide >= totalSlides) {
      setCurrentSlide(0);
    }
  }, [itemsPerSlide, totalSlides]);

  // --- ESTILO SLIDER HORIZONTAL ---
  // Cada slide é um grupo de itemsPerSlide clientes, disposto horizontalmente (em linha)
  return (
    <section id="clientes" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl font-bold mb-4 text-foreground">Nossos Clientes</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Empresas que confiam em nossas soluções sustentáveis
          </p>
        </div>

        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{
              width: `${totalSlides * 100}%`,
              transform: `translateX(-${currentSlide * (100 / totalSlides)}%)`,
            }}
          >
            {Array.from({ length: totalSlides }, (_, slideIndex) => (
              <div
                key={slideIndex}
                style={{ width: `${100 / totalSlides}%` }}
                className="flex flex-row justify-center gap-4 flex-shrink-0"
              >
                {clients
                  .slice(slideIndex * itemsPerSlide, (slideIndex + 1) * itemsPerSlide)
                  .map((client, index) => (
                    <div
                      key={index}
                      className="flex flex-col items-center justify-center p-4 rounded-lg bg-card hover:shadow-medium transition-all duration-300 hover:scale-105 flex-shrink-0 w-36"
                    >
                      <div className="w-12 h-12 mb-2 relative">
                        <Image
                          src={client.logo}
                          alt={`Logo ${client.name}`}
                          width={750}
                          height={150}
                          className="object-contain"
                        />
                      </div>
                      <span className="text-xs font-medium text-center text-muted-foreground leading-tight">
                        {client.name}
                      </span>
                    </div>
                  ))}
              </div>
            ))}
          </div>
        </div>
        {/* Dots */}
        <div className="flex justify-center mt-8 space-x-2">
          {Array.from({ length: totalSlides }, (_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                currentSlide === index
                  ? "bg-primary scale-125"
                  : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
              }`}
            />
          ))}
        </div>
        <div className="text-center mt-12">
          <p className="text-muted-foreground">
           e + de <span className="text-primary font-bold">50 empresas</span> parceiras
          </p>
        </div>
      </div>
    </section>
  );
};

export default Clients;