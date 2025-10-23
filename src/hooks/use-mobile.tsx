import * as React from "react";

const MOBILE_BREAKPOINT = 768;

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean>(false);
  const [isClient, setIsClient] = React.useState<boolean>(false);

  React.useEffect(() => {
    setIsClient(true);
    
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    };

    // Verificar imediatamente
    checkIsMobile();

    // Adicionar listener para mudanças de tamanho
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
    mql.addEventListener("change", checkIsMobile);

    return () => mql.removeEventListener("change", checkIsMobile);
  }, []);

  // Durante SSR, sempre retorna false para evitar hidratação inconsistente
  if (!isClient) {
    return false;
  }

  return isMobile;
}
