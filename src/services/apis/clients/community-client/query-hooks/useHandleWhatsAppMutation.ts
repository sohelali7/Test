import { useCallback } from "react";

export const useHandleWhatsAppMutation = () => {
  const PHONE_NUMBER = '+919977214810';
  const MESSAGE = 'Hi';
  const handleWhatsAppClick = useCallback(() => {
    const url = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(MESSAGE)}`;
    window.open(url, "_blank");
  }, []);

  return { handleWhatsAppClick };
};
