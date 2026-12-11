import { loja } from '../config/loja';

export const formatarPreco = (valor: number) =>
  valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

/** Junta o caminho base do site (GitHub Pages) com um caminho interno. */
export const url = (caminho = '') =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${caminho.replace(/^\//, '')}`;

/** Link do WhatsApp com mensagem pronta. */
export const linkWhatsapp = (mensagem = 'Olá! Vim pelo site e quero tirar uma dúvida.') =>
  `https://wa.me/${loja.whatsapp}?text=${encodeURIComponent(mensagem)}`;

export const mensagemProduto = (nome: string, preco: number) =>
  `Olá! Tenho interesse no produto: ${nome} (${formatarPreco(preco)}). Ainda está disponível?`;
