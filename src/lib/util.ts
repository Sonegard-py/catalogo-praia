import { loja } from '../config/loja';

export const formatarPreco = (valor: number) =>
  valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

/** Junta o caminho base do site (GitHub Pages) com um caminho interno. */
export const url = (caminho = '') =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${caminho.replace(/^\//, '')}`;

/** Link do WhatsApp com mensagem pronta sobre o produto. */
export const linkWhatsapp = (nomeProduto: string) =>
  `https://wa.me/${loja.whatsapp}?text=${encodeURIComponent(
    `Olá! Tenho interesse no produto: ${nomeProduto}`,
  )}`;
