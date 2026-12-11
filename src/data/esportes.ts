// Lista de esportes do catálogo. Para criar um esporte novo, acrescente aqui.
export const esportes = [
  { slug: 'surf', nome: 'Surf', cor: '#0b6e99', descricao: 'Pranchas, quilhas, leashes e roupas para pegar onda.' },
  { slug: 'bodyboard', nome: 'Bodyboard', cor: '#127c8a', descricao: 'Pranchas, pés de pato e acessórios de bodyboard.' },
  { slug: 'stand-up-paddle', nome: 'Stand Up Paddle', cor: '#2a8f5c', descricao: 'Pranchas, remos e coletes para SUP.' },
  { slug: 'volei-de-praia', nome: 'Vôlei de Praia', cor: '#d9822b', descricao: 'Bolas, redes e acessórios para vôlei na areia.' },
  { slug: 'beach-tennis', nome: 'Beach Tennis', cor: '#c2410c', descricao: 'Raquetes, bolas e kits de beach tennis.' },
  { slug: 'futevolei', nome: 'Futevôlei', cor: '#7c3aed', descricao: 'Bolas e equipamentos de futevôlei.' },
  { slug: 'frescobol', nome: 'Frescobol', cor: '#b45309', descricao: 'Raquetes e bolas de frescobol.' },
  { slug: 'protecao-e-acessorios', nome: 'Proteção e Acessórios', cor: '#475569', descricao: 'Protetor solar, lycras, chapéus e bolsas estanques.' },
] as const;

export type SlugEsporte = (typeof esportes)[number]['slug'];
export const slugsEsportes = esportes.map((e) => e.slug) as [SlugEsporte, ...SlugEsporte[]];
export const esportePorSlug = (slug: string) => esportes.find((e) => e.slug === slug);
