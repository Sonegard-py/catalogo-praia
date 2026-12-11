import surf from '../assets/produtos/prancha-funboard.svg';
import bodyboard from '../assets/produtos/bodyboard.svg';
import sup from '../assets/produtos/sup.svg';
import volei from '../assets/produtos/bola-volei.svg';
import bt from '../assets/produtos/raquete-carbono.svg';
import futevolei from '../assets/produtos/bola-futevolei.svg';
import frescobol from '../assets/produtos/frescobol.svg';
import protecao from '../assets/produtos/protetor.svg';

// Lista de esportes do catálogo. Para criar um esporte novo, acrescente aqui.
export const esportes = [
  { slug: 'surf', nome: 'Surf', imagem: surf, descricao: 'Pranchas, quilhas, leashes e roupas de borracha para todos os níveis.' },
  { slug: 'bodyboard', nome: 'Bodyboard', imagem: bodyboard, descricao: 'Pranchas e pés de pato para pegar onda deitado.' },
  { slug: 'stand-up-paddle', nome: 'Stand Up Paddle', imagem: sup, descricao: 'Pranchas infláveis, remos e coletes para remar com segurança.' },
  { slug: 'volei-de-praia', nome: 'Vôlei de Praia', imagem: volei, descricao: 'Bolas, redes e kits para montar sua quadra na areia.' },
  { slug: 'beach-tennis', nome: 'Beach Tennis', imagem: bt, descricao: 'Raquetes de fibra e carbono, bolas e acessórios.' },
  { slug: 'futevolei', nome: 'Futevôlei', imagem: futevolei, descricao: 'Bolas oficiais para o jogo mais brasileiro da areia.' },
  { slug: 'frescobol', nome: 'Frescobol', imagem: frescobol, descricao: 'Raquetes e bolas para o clássico da praia.' },
  { slug: 'protecao-e-acessorios', nome: 'Proteção e Acessórios', imagem: protecao, descricao: 'Proteção solar, lycras e bolsas estanques.' },
] as const;

export type SlugEsporte = (typeof esportes)[number]['slug'];
export const slugsEsportes = esportes.map((e) => e.slug) as [SlugEsporte, ...SlugEsporte[]];
export const esportePorSlug = (slug: string) => esportes.find((e) => e.slug === slug);
