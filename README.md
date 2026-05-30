# Hindle 📚✨
> **A história e a literatura lusófona na palma da mão.**

**Hindle** (uma homenagem ao leitor Kindle focado em História e Literatura) é um aplicativo mobile desenvolvido em **React Native** com **Expo** (SDK 56). Ele oferece uma experiência de leitura imersiva e interativa voltada a documentos históricos, manifestos e clássicos literários da cultura lusófona (Brasil e Portugal).

---

## 🚀 Principais Funcionalidades

- **Biblioteca Digital**: Catálogo estruturado de obras históricas cruciais (ex: *Os Lusíadas*, *Carta de Pero Vaz de Caminha*, *Constituição Imperial de 1824*, obras de *Machado de Assis*, *Raízes do Brasil* e mais).
- **Leitor de E-Books (Estilo Kindle)**:
  - Ajuste dinâmico do tamanho da fonte para melhor leitura.
  - Alternância entre temas Claro e Escuro (preservando o conforto visual).
  - Salvamento automático do progresso de leitura e da última obra lida.
- **Favoritos**: Salve suas obras favoritas para acesso rápido.
- **Linha do Tempo Histórica**: Uma navegação cronológica rica por eventos marcantes que se conectam diretamente com as obras disponíveis no app.
- **Aparência Premium**: Visual sofisticado com paleta de cores inspirada em livros clássicos (tons sépia, terracota, dourado e marrom) e tipografia premium integrada.

---

## 🎨 Design & Tipografia

Para evocar o sentimento de leitura de obras históricas clássicas, o projeto utiliza tipografias modernas obtidas via Google Fonts:
- **Merriweather** (Serif): Utilizada para títulos e textos das obras devido à sua alta legibilidade e sofisticação.
- **Cormorant Garamond** (Serif Italic): Toque clássico e elegante para subtítulos e citações.
- **Inter** (Sans-serif): Tipografia limpa e moderna para elementos de interface (menus, botões, descrições secundárias).

---

## ⚙️ Arquitetura e Estrutura de Pastas

```
atv_09_kindle/
├── assets/                     # Recursos visuais (capas de livros, ícones)
│   └── images/
├── src/
│   ├── context/
│   │   └── AppContext.tsx      # Gerenciamento global de estado (Tema, Fonte, Favoritos, Progresso)
│   ├── data/
│   │   ├── books.ts            # Base de dados local com as obras e trechos
│   │   └── timeline.ts         # Base de dados dos eventos da linha do tempo
│   ├── navigation/
│   │   ├── index.tsx           # Configuração de rotas (Drawer, Bottom Tabs, Stack)
│   │   └── types.ts            # Tipagem das rotas do React Navigation
│   ├── screens/
│   │   ├── HomeScreen.tsx      # Tela inicial com recomendações e última leitura
│   │   ├── LibraryScreen.tsx   # Biblioteca listando os livros por categorias
│   │   ├── BookDetailsScreen.tsx# Detalhes da obra, sinopse e tempo estimado de leitura
│   │   ├── ReaderScreen.tsx    # Tela de leitura com controles de fonte e tema
│   │   ├── FavoritesScreen.tsx # Lista de livros favoritos do usuário
│   │   ├── TimelineScreen.tsx  # Linha do tempo interativa conectando história a livros
│   │   └── AboutScreen.tsx     # Informações sobre o Hindle e créditos
│   └── types/
│       └── index.ts            # Interfaces e tipos de dados do TypeScript
├── App.tsx                     # Ponto de entrada do aplicativo (Carregamento de fontes e Provedores)
├── app.json                    # Configurações do Expo
├── package.json                # Dependências e scripts do projeto
└── tsconfig.json               # Configurações do TypeScript
```

---

## 🛠️ Tecnologias Utilizadas

- **React Native** & **TypeScript**
- **Expo SDK 56** (Gerenciamento de ambiente e carregamento de fontes)
- **React Navigation v7** (Drawer Navigator, Bottom Tabs, Native Stack)
- **AsyncStorage**: Persistência local do progresso de leitura, tamanho de fonte, preferências de tema e favoritos.
- **Expo Google Fonts** (Inter, Merriweather, Cormorant Garamond)
- **React Native Reanimated & Gesture Handler**: Transições suaves e navegação interativa.

---

## 💻 Como Executar o Projeto

### Pré-requisitos
Certifique-se de ter o **Node.js** e o **Git** instalados na sua máquina. Se for testar no celular físico, instale o aplicativo **Expo Go** (disponível para Android e iOS).

1. **Clonar o Repositório**:
   ```bash
   git clone https://github.com/Tavaressan/hindle-history-book-app.git
   cd hindle-history-book-app
   ```

2. **Instalar Dependências**:
   ```bash
   npm install
   ```

3. **Iniciar o Servidor de Desenvolvimento**:
   ```bash
   npm run start
   # ou
   npx expo start
   ```

4. **Rodar no Dispositivo**:
   - Escaneie o QR Code exibido no terminal/navegador com o app **Expo Go** em seu smartphone.
   - Alternativamente, pressione `a` para rodar no Emulador Android, `i` para o Simulador iOS, ou `w` para rodar na versão web no navegador.

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.
