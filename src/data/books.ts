import { Book } from '../types';

export const BOOKS: Book[] = [
  {
    id: 'lusiadas',
    title: 'Os Lusíadas',
    author: 'Luís de Camões',
    year: 1572,
    category: 'Portugal',
    summary: 'A grande epopeia clássica da literatura lusófona. Narra a viagem de Vasco da Gama à Índia e a história gloriosa de Portugal, misturando fatos históricos com mitologia grega e romana.',
    excerpt: `CANTO I

1
As armas e os barões assinalados,
Que da ocidental praia Lusitana,
Por mares nunca de antes navegados,
Passaram ainda além da Taprobana,
Em perigos e guerras esforçados,
Mais do que prometia a força humana,
E entre gente remota edificaram
Novo Reino, que tanto sublimaram;

2
E também as memórias gloriosas
Daqueles Reis, que foram dilatando
A Fé, o Império, e as terras viciosas
De África e de Ásia andaram devastando;
E aqueles que por obras valerosas
Se vão da lei da morte libertando;
Cantando espalharei por toda parte,
Se a tanto me ajudar o engenho e arte.

3
Cessem do sábio Grego e do Troiano
As navegações grandes que fizeram;
Cale-se de Alexandro e de Trajano
A fama das vitórias que tiveram;
Que eu canto o peito ilustre Lusitano,
A quem Neptuno e Marte obedeceram:
Cesse tudo o que a Musa antiga canta,
Que outro valor mais alto se alevanta.

4
E vós, Tágides minhas, pois criado
Tendes em mim um novo engenho ardente,
Se sempre em verso humilde celebrado
Foi de mim vosso rio alegre e mente,
Dai-me agora um som alto e sublimado,
Um estilo grandíloquo e corrente,
Porque de vossas águas Febo ordene
Que não tenham inveja às de Hipocrene.`,
    localCover: require('../../assets/images/os-lusiadas-capa.jpeg'),
    coverGradient: ['#5B3924', '#8C1C13'],
    pages: 180,
    readingTime: '1572 min'
  },
  {
    id: 'carta-caminha',
    title: 'Carta de Pero Vaz de Caminha',
    author: 'Pero Vaz de Caminha',
    year: 1500,
    category: 'Brasil Português',
    summary: 'O "certidão de nascimento" do Brasil. O escrivão Pero Vaz de Caminha relata detalhadamente ao Rei D. Manuel I o primeiro contato dos portugueses com a terra de Santa Cruz e seus habitantes.',
    excerpt: `Senhor:

Posto que o Capitão-mor desta vossa frota, e assim os outros capitães escrevam a Vossa Alteza a nova do achamento desta vossa terra nova, que se ora nesta navegação achou, não deixarei também de dar disso minha conta a Vossa Alteza, assim como eu melhor puder, ainda que – para o bem contar e falar – o saiba pior que todos fazer.

Todavia, tome Vossa Alteza minha ignorância por boa vontade, a qual creia firmemente que, por aformosear nem afear, não porei aqui mais do que aquilo que vi e me pareceu.

A partida de Belém foi, como Vossa Alteza sabe, segunda-feira, 9 de março. E quarta-feira, 22 de abril, haveríamos vista de terra! Primeiramente de um grande monte, muito alto e redondo; e de outras serras mais baixas ao sul dele; e de terra chã, com grandes arvoredos, ao qual monte alto o capitão pôs nome o Monte Pascoal e à terra a Terra de Vera Cruz.

E dali avistamos homens que andavam pela praia, uns sete ou oito, segundo disseram os navios pequenos que chegaram primeiro. Eram pardos, todos nus, sem nenhuma coisa que lhes cobrisse suas vergonhas. Nas mãos traziam arcos com suas setas. Vinham todos rijos para o batel; e Nicolau Coelho lhes fez sinal que pousassem os arcos. E eles os pousaram.

A feição deles é serem pardos, maneira de avermelhados, de bons rostos e bons narizes, bem feitos. Andam nus, sem cobertura alguma. Não fazem o menor caso de encobrir ou de mostrar suas vergonhas, e nisso têm tanta inocência como em mostrar o rosto. Ambos traziam os beiços de baixo furados e metidos neles seus ossos brancos...`,
    coverUrl: 'https://upload.wikimedia.org/wikipedia/commons/a/ab/Carta-caminha-folio01r.png',
    coverGradient: ['#E3C397', '#5B3924'],
    pages: 24,
    readingTime: '8 min'
  },
  {
    id: 'const-1824',
    title: 'Constituição de 1824',
    author: 'Império do Brasil',
    year: 1824,
    category: 'Império',
    summary: 'A constituição mais longeva da história brasileira. Outorgada por D. Pedro I, instituiu a monarquia constitucional hereditária e o polêmico Poder Moderador.',
    excerpt: `CONSTITUIÇÃO POLÍTICA DO IMPÉRIO DO BRAZIL

D. PEDRO PRIMEIRO, POR GRAÇA DE DEOS, E Unanime Acclamação dos Povos, Imperador Constitucional, e Defensor Perpetuo do Brazil: Fazemos saber a todos os Nossos Súbditos, que tendo-Nos requerido os Povos deste Imperio, juntos em Camaras, que Nós quanto antes jurassemos, e fizessemos jurar o Projecto de Constituição...

TITULO 1º - Do Imperio do Brazil, seu Territorio, Governo, Dynastia, e Religião.

Art. 1. O IMPERIO do Brazil é a associação politica de todos os Cidadãos Brazileiros. Elles formam uma Nação livre, e independente, que não admite com qualquer outra laço algum de união, ou federação, que opponha á sua Independencia.

Art. 2. O seu territorio é dividido em Provincias, na fórma em que actualmente se acha, as quaes poderão ser subdivididas, como pedir o bem do Estado.

Art. 3. O seu Governo é Monarchico Constitucional, e Hereditario.

Art. 4. A Dynastia Imperante é a do Senhor Dom Pedro I, actual Imperador, e Defensor Perpetuo do Brazil.

Art. 5. A Religião Catholica Apostolica Romana continuará a ser a Religião do Imperio. Todas as outras Religiões serão permitidas com o seu culto domestico, ou particular, em casas para isso destinadas, sem fórma alguma exterior de Templo.

TITULO 5º - Do Poder Moderador.

Art. 98. O Poder Moderador é a chave de toda a organisação Politica, e é delegado privativamente ao Imperador, como Chefe Supremo da Nação, e seu Primeiro Representante, para que incessantemente vele sobre a manutenção da Independencia, equilibrio, e harmonia dos mais Poderes Politicos.`,
    coverUrl: 'https://upload.wikimedia.org/wikipedia/commons/1/1c/Constitui%C3%A7%C3%A3o_de_1824.jpg',
    coverGradient: ['#1C3F24', '#D4B483'],
    pages: 60,
    readingTime: '12 min'
  },
  {
    id: 'dom-casmurro',
    title: 'Dom Casmurro',
    author: 'Machado de Assis',
    year: 1899,
    category: 'Literatura Brasileira',
    summary: 'Uma das obras-primas da literatura brasileira. Bento Santiago (o casmurro) narra sua trajetória e seu amor por Capitu, alimentando a eterna e insolúvel dúvida sobre a traição.',
    excerpt: `I - Do titulo.

Uma noite destas, vindo da cidade para o Engenho Novo, encontrei no trem da Central um rapaz aqui do bairro, que eu conheço de vista e de chapéu. Cumprimentou-me, sentou-se ao pé de mim, falou do tempo, dos partidos, dos bondes, e finalmente do meu livro. Chamou-me "Dom Casmurro".

Não gostei do nome. O rapaz explicou-me que era por causa do meu modo, recolhido e calado. Não achei que o apelido fosse meu, mas afinal ficou. Como não tenho outro meio de me vingar dele, escrevo esta história para mostrar que sou um homem comum e que o apelido é injusto.

II - Do livro.

Escrever este livro é uma tarefa difícil. Quero atar as duas pontas da vida, e restaurar na velhice a adolescência. Pois, senhor, não consegui reconstruir o que fui nem o que vivi. A vida é como uma colcha de retalhos, e o que escrevo aqui são apenas os retalhos que ficaram na memória.

Vou contar a história do meu grande amor, Capitu. Aqueles olhos de ressaca, que me atraíram e me arrastaram para o fundo de um mar de dúvidas. Capitu era mais mulher do que eu era homem. Tinha ideias próprias, gestos firmes e uma vontade de viver que me assustava e me encantava ao mesmo tempo. Estávamos destinados um ao outro desde a infância, ou pelo menos era o que eu pensava...`,
    coverUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Dom_Casmurro-1899.pdf/page1-500px-Dom_Casmurro-1899.pdf.jpg?_=20250818165523',
    coverGradient: ['#2F3E46', '#D4B483'],
    pages: 256,
    readingTime: '20 min'
  },
  {
    id: 'memorias-postumas',
    title: 'Memórias Póstumas de Brás Cubas',
    author: 'Machado de Assis',
    year: 1881,
    category: 'Literatura Brasileira',
    summary: 'A obra inaugural do Realismo no Brasil. Narrado por um "defunto autor", o livro satiriza de forma ácida e genial a sociedade carioca do século XIX.',
    excerpt: `AO VERME
QUE
PRIMEIRO ROEU AS FRIAS CARNES
DO MEU CADÁVER
DEDICO
COMO SAUDOSA LEMBRANÇA
ESTAS
MEMÓRIAS PÓSTUMAS

I - Óbito do autor.

Algum tempo hesitei se devia abrir estas memórias pelo princípio ou pelo fim, isto é, se poria em primeiro lugar o meu nascimento ou a minha morte. Suposto o uso vulgar seja começar pelo nascimento, duas considerações me levaram a adotar diferente método: a primeira é que eu não sou propriamente um autor defunto, mas um defunto autor, para quem a campa foi outro berço; a segunda é que o escrito ficaria assim mais galante e novo.

Comi o pão que o diabo amassou, mas morri de uma pneumonia, aos sessenta e quatro anos de idade, forte e próspero. Minha morte foi um acontecimento no bairro. Fui acompanhado ao cemitério por onze amigos. Onze! Verdade é que não houve cartas de convite nem anúncios nos jornais, de modo que foi um número bem razoável.

Olhando agora para trás, vejo que minha vida foi uma constante busca por nada. Não tive filhos, não transmiti a nenhuma criatura o legado da nossa miséria. E esta é a maior vitória da minha existência.`,
    coverGradient: ['#4A3B32', '#9E2A2B'],
    pages: 220,
    readingTime: '18 min'
  },
  {
    id: 'quincas-borba',
    title: 'Quincas Borba',
    author: 'Machado de Assis',
    year: 1891,
    category: 'Literatura Brasileira',
    summary: 'A continuação ideológica de Brás Cubas. Explora a filosofia do "Humanitismo" criada pelo louco Quincas Borba, e a ruína do ingênuo Rubião na corte carioca.',
    excerpt: `I

Rubião olhava a enseada de Botafogo, pensando na sua recente fortuna. Era um homem simples de Barbacena, que se viu de repente herdeiro de todos os bens do filósofo Quincas Borba, inclusive de seu cão, também chamado Quincas Borba.

Quincas Borba havia morrido louco, deixando ao amigo a incumbência de cuidar do cão e de propagar sua grande filosofia: o Humanitismo. "Ao vencido, ódio ou compaixão; ao vencedor, as batatas", costumava dizer o filósofo. A vida é uma luta constante onde a dor é apenas uma ilusão necessária para a preservação do todo.

Rubião, agora rico, mudara-se para o Rio de Janeiro. A capital fascinava-o com seus salões, suas carruagens e, principalmente, com a beleza de Sofia, mulher de seu novo amigo Palha. Rubião não percebia que estava cercado de parasitas e aproveitadores, todos ansiosos por partilhar de sua fortuna, enquanto ele se perdia em devaneios de amor e grandeza...`,
    coverGradient: ['#3A5A40', '#A3B18A'],
    pages: 280,
    readingTime: '220 min'
  },
  {
    id: 'casa-grande',
    title: 'Casa-Grande & Senzala',
    author: 'Gilberto Freyre',
    year: 1933,
    category: 'República',
    summary: 'Clássico da sociologia brasileira. Examina a formação da sociedade patriarcal brasileira a partir da mistura de raças e culturas na economia açucareira colonial.',
    excerpt: `INTRODUÇÃO

A atividade colonizadora dos portugueses no Brasil caracterizou-se, desde o início, pela adaptabilidade cultural e pela miscigenação. A casa-grande, residência do senhor de engenho, e a senzala, abrigo dos escravos, constituíram os dois polos da vida social, econômica e afetiva da colônia.

O patriarcalismo agrário moldou as relações sociais, criando uma estrutura familiar forte, centralizada na figura do senhor de terras. Sob o teto da casa-grande, misturavam-se influências europeias, indígenas e africanas, criando uma cultura sincrética e híbrida que define a identidade nacional.

A doçura dos doces de tabuleiro, a culinária condimentada, a religiosidade popular e as superstições domésticas revelam a profunda infiltração da cultura africana no cotidiano das famílias coloniais. Longe de ser apenas um sistema de opressão econômica, a escravidão no Brasil gerou formas complexas de convivência, conflito e intimidade que deixaram marcas indeléveis na psicologia do povo brasileiro.`,
    coverUrl: 'https://upload.wikimedia.org/wikipedia/commons/6/6a/Exposi%C3%A7%C3%A3o_comemorativa_dos_50_anos_da_edi%C3%A7%C3%A3o_de_Casa_Grande_%26_Senzala_de_Gilberto_Freyre%2C_APEES_%28BR_ESAPEES_DEC.2.9.57%29.jpg',
    coverGradient: ['#5E503F', '#D4B483'],
    pages: 450,
    readingTime: '600 min'
  },
  {
    id: 'raizes-brasil',
    title: 'Raízes do Brasil',
    author: 'Sérgio Buarque de Holanda',
    year: 1936,
    category: 'República',
    summary: 'Obra fundamental para compreender o caráter nacional. Introduz o célebre conceito do "homem cordial" para explicar a transição da sociedade patriarcal para a modernidade.',
    excerpt: `CAPÍTULO I - Fronteiras da Europa

A tentativa de implantação da cultura europeia em solo americano é o fato dominante da nossa história. Somos ainda hoje uns desterrados em nossa própria terra, herdeiros de uma tradição que se formou em condições climáticas e sociais inteiramente diversas das nossas.

O português trouxe para a América uma mentalidade moldada pelo personalismo, pela aversão à organização abstrata e pela busca do ganho rápido. Ao contrário do colonizador anglo-saxão, voltado para a disciplina coletiva e a construção de leis duradouras, o ibérico confiou na iniciativa individual, na adaptabilidade e na afeição pessoal.

A cordialidade brasileira não é sinônimo de bondade ou civilidade; é, antes, a prevalência dos sentimentos de simpatia e antipatia sobre o julgamento racional. O "homem cordial" busca fugir do formalismo das leis e das instituições, preferindo resolver os conflitos sociais na esfera privada, por meio do afeto, do compadrio e do contato direto, o que dificulta o estabelecimento de uma verdadeira democracia pública.`,
    coverGradient: ['#1F2421', '#9E2A2B'],
    pages: 210,
    readingTime: '15 min'
  },
  {
    id: 'colonizacao-portuguesa',
    title: 'História da Colonização Portuguesa do Brasil',
    author: 'Vários Autores',
    year: 1924,
    category: 'Brasil Português',
    summary: 'Monumental obra historiográfica lançada no centenário da independência para comemorar o descobrimento e a colonização do Brasil sob a perspectiva histórica luso-brasileira.',
    excerpt: `VOLUME III - A Idade de Ouro da Colonização

A colonização do Brasil constitui um dos capítulos mais grandiosos e dramáticos da expansão europeia. As caravelas portuguesas, impulsionadas pela audácia dos navegantes da Escola de Sagres, rasgaram mares nunca dantes navegados para fundar um novo império nos trópicos.

O cultivo da cana-de-açúcar e a posterior descoberta do ouro nas Minas Gerais integraram o vasto território brasileiro na economia mundial, atraindo levas de colonos, missionários jesuítas e aventureiros. A ação da Igreja e a administração metropolitana esforçavam-se por impor a ordem e a fé cristã a uma terra de dimensões continentais.

Este esforço colonizador, partilhado por portugueses e brasileiros nativos, lançou os fundamentos de uma nova civilização lusófona. As vilas coloniais, com suas igrejas barrocas e sobrados de pedra e cal, erguiam-se como monumentos de pedra à tenacidade dos povoadores que desafiaram a floresta e o gentio.`,
    coverUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/Hist%C3%B3ria_da_Coloniza%C3%A7%C3%A3o_Portuguesa_do_Brasil%2C_Volume_03_%281924%29.pdf/page1-500px-Hist%C3%B3ria_da_Coloniza%C3%A7%C3%A3o_Portuguesa_do_Brasil%2C_Volume_03_%281924%29.pdf.jpg?_=20251020134557',
    coverGradient: ['#8C1C13', '#D4B483'],
    pages: 350,
    readingTime: '25 min'
  }
];
