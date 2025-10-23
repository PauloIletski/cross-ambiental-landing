"use client";

import { Button } from "@/components/ui/button";
import { useActiveSection } from "@/hooks/use-active-section";
import Image from "next/image";
import { Facebook, Instagram } from "lucide-react";

const values = [
  {
    icon: Facebook,
    title: "Facebook",
    link: ""
  },
  {
    icon: Instagram,
    title: "instagram",
    link: ""
  },
];


const Navbar = () => {
  const activeSection = useActiveSection();
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container flex justify-end sm:justify-center md:justify-center mx-auto px-4 sm:px-4 sm:pt-4 md:px-8 md:pt-4 lg:px-6">
        <div className="flex flex-row items-center gap-3 sm:gap-4 lg:gap-6">
          {values.map((value, index) => (
            <div
              key={index}
              className="flex items-center justify-center"
              style={{ animationDelay: `${index * 0.1}s` }}
            ><a href={value.link}>
                <div className="flex items-center justify-center w-6 h-6 ">
                  <value.icon className="w-4 h-4 sm:w-8 sm:h-8 md: w-16 md:h-16 text-primary" />
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <div className="flex items-center">
            <Image
              src="/images/logo.png"
              alt="Cross Ambiental Logo"
              width={96}
              height={53}
              className="object-contain"
              priority
            />
          </div>

          {/* Links de navegação - apenas desktop */}
          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#servicos"
              className={`transition-colors ${activeSection === 'servicos'
                ? 'text-green-600 font-semibold'
                : 'text-foreground hover:text-primary'
                }`}
            >
              Serviços
            </a>
            <a
              href="#sobre"
              className={`transition-colors ${activeSection === 'sobre'
                ? 'text-green-600 font-semibold'
                : 'text-foreground hover:text-primary'
                }`}
            >
              Sobre
            </a>
            <a
              href="#atendimento"
              className={`transition-colors ${activeSection === 'impacto'
                ? 'text-green-600 font-semibold'
                : 'text-foreground hover:text-primary'
                }`}
            >
              Atendimento
            </a>
            <a
              href="#clientes"
              className={`transition-colors ${activeSection === 'clientes'
                ? 'text-green-600 font-semibold'
                : 'text-foreground hover:text-primary'
                }`}
            >
              Clientes
            </a>
            <a href="https://api.whatsapp.com/send?phone=5517982141777&text=Olá+gostaria+de+fazer+um+orçamento">
              <Button variant="default" size="sm">
                Atendimento 24 horas
              </Button>
            </a>
          </div>

          {/* Botão de atendimento - apenas mobile */}
          <div className="md:hidden flex items-center">
            <a href="https://api.whatsapp.com/send?phone=5517982141777&text=Olá+gostaria+de+fazer+um+orçamento">
              <Button variant="default" size="sm">
                Atendimento 24h
              </Button>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
