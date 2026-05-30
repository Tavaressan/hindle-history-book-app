import { TimelineEvent } from '../types';

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    year: 1500,
    title: 'Descobrimento do Brasil',
    description: 'A expedição de Pedro Álvares Cabral aporta no litoral baiano, marcando o início da colonização portuguesa da América do Sul e o primeiro contato documentado.',
    relatedBookId: 'carta-caminha',
    period: 'Brasil Colonial'
  },
  {
    year: 1572,
    title: 'Publicação de "Os Lusíadas"',
    description: 'Luís de Camões publica em Lisboa a maior obra poética em língua portuguesa, celebrando os feitos de Vasco da Gama e o esplendor do império marítimo português.',
    relatedBookId: 'lusiadas',
    period: 'Portugal'
  },
  {
    year: 1822,
    title: 'Independência do Brasil',
    description: 'Às margens do rio Ipiranga, D. Pedro proclama a independência do Brasil de Portugal, fundando o Império do Brasil e tornando-se o primeiro imperador.',
    relatedBookId: 'const-1824',
    period: 'Império'
  },
  {
    year: 1824,
    title: 'Outorga da Primeira Constituição',
    description: 'O Imperador D. Pedro I outorga a primeira Carta Constitucional do Brasil, instituindo o Poder Moderador ao lado dos poderes Executivo, Legislativo e Judiciário.',
    relatedBookId: 'const-1824',
    period: 'Império'
  },
  {
    year: 1888,
    title: 'Abolição da Escravidão (Lei Áurea)',
    description: 'A Princesa Isabel assina a Lei Áurea, extinguindo oficialmente a escravidão no Brasil após décadas de lutas abolicionistas e pressões sociais.',
    relatedBookId: 'memorias-postumas',
    period: 'Império'
  },
  {
    year: 1889,
    title: 'Proclamação da República',
    description: 'O Marechal Deodoro da Fonseca lidera um golpe militar que derruba o Império de D. Pedro II, exilando a família imperial e instituindo a República dos Estados Unidos do Brasil.',
    relatedBookId: 'quincas-borba',
    period: 'República'
  }
];
