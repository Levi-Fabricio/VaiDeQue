# VaiDeQuê?

Aplicativo Android desenvolvido em React Native (Expo + TypeScript) que recomenda **carros, motos e bicicletas elétricas** a partir da rotina, do orçamento, da lotação e das dificuldades de deslocamento da pessoa usuária, com monetização via anúncios e telemetria integrada ao SDK da Hotfy.

## Funcionalidades entregues

- **Splash (`src/app/index.tsx`):** abertura animada (tempo mínimo de 2,2 s) enquanto verifica persistência local, destino de push no cold start e anúncio de abertura.
- **Onboarding (`src/app/onboarding.tsx`):** 2 páginas explicativas exibidas apenas no primeiro acesso, com persistência via `AsyncStorage`.
- **Quiz (`src/app/quiz.tsx` & `src/data/quiz.ts`):** 5 perguntas com 4 opções cada (orçamento, ocupantes, distância diária, principal dificuldade e categorias), barra de progresso animada e botão **Voltar** preservando respostas.
- **Motor de recomendação (`src/services/recommendation.ts` & `src/data/vehicles.ts`):** catálogo local com 47 modelos (21 carros, 20 motos e 6 bicicletas elétricas), todos com foto local (`assets/vehicles/`), filtros obrigatórios por orçamento/lotação/categoria, cálculo de compatibilidade (%) e tratamento amigável quando nenhuma opção atende.
- **Resultado (`src/app/resultado.tsx`):** destaque para o 1º lugar com motivos personalizados, alternativas compatíveis (2º e 3º) e banner fixo no rodapé.
- **Detalhes (`src/app/detalhe.tsx`):** foto do veículo, ficha técnica completa e botão **Visitar fabricante** (link externo).
- **Home (`src/app/home.tsx`):** acesso rápido ao último resultado salvo (persistido após fechar o app), botão **Refazer quiz**, catálogo completo e banner fixo no rodapé.

## Integrações

- **Hotfy SDK & Debug Console (`src/services/analytics.ts`, `src/app/_layout.tsx`):** inicialização única de `@hotfyllc/sdk` com `@hotfyllc/debug-console-rn`, rastreamento de telas (`Splash`, `Onboarding`, `Quiz`, `Resultado`, `Detalhes`, `Home`) e eventos de funil (`onboarding_started`, `onboarding_completed`, `quiz_started`, `quiz_question_answered`, `quiz_empty_result`, `quiz_completed`, `recommendation_viewed`, `vehicle_detail_viewed`, `external_link_clicked`, `push_opened` e impressões de anúncios).
- **Anúncios (`src/services/ads.ts`, `src/components/AdBannerSlot.tsx`):** `react-native-google-mobile-ads` usando `TestIds` oficiais para `BannerAd` (rodapé fixo na Home e Resultado), `InterstitialAd` (transição do Quiz para o Resultado) e `AppOpenAd` / `loadAndShowBootAd` na Splash, com fallback não bloqueante em falhas.
- **Notificações Push (`src/services/push.ts`):** integração de `expo-notifications` via `Hotfy.attachPush` com registro automático de token e roteamento para `home`, `quiz`, `resultado` e `detalhe`. Requer `google-services.json` na raiz para builds Android com FCM.

## Organização do projeto

```text
src/
  app/          # Telas e navegação (Expo Router)
  components/   # Componentes reutilizáveis (botões, animações, ícones, banner)
  data/         # Catálogo de veículos e perguntas do quiz
  services/     # Sessão, recomendação, analytics Hotfy, anúncios e push
  theme/        # Tokens visuais (cores e raios)
assets/
  vehicles/     # 14 fotos locais em estilo estúdio cobrindo os 47 modelos do catálogo
```

Identificador Android configurado: `com.hotfy.teste.levi`.

## Como executar localmente

1. Instale as dependências e configure as variáveis de ambiente:

```sh
git clone https://github.com/Levi-Fabricio/VaiDeQue.git
cd VaiDeQue
npm ci
```

2. Copie `.env.example` para `.env.local` e preencha `EXPO_PUBLIC_HOTFY_API_KEY` (e `ADMOB_ANDROID_APP_ID`, usando o ID de teste do AdMob `ca-app-pub-3940256099942544~3347511713` para desenvolvimento).
3. Para notificações push no Android, coloque o arquivo `google-services.json` do Firebase Console na raiz do projeto.
4. Valide tipagem e lint:

```sh
npx tsc --noEmit
npx expo lint
```

5. Inicie o servidor de desenvolvimento:

```sh
npx expo start --dev-client
```

## Build Android com EAS

- **Build de desenvolvimento (com Metro):**

```sh
npx eas-cli@latest build --platform android --profile development
```

- **Build standalone instalável (sem necessidade de Metro):**

```sh
npx eas-cli@latest build --platform android --profile preview
```

Build final entregue no Expo (EAS): https://expo.dev/accounts/levifabricios-team/projects/vai-de-que/builds/2740c563-3132-4e01-ba81-cfc2fcf4ad51

## Decisões humanas, design e motivações técnicas

### Direcionamento de produto e design
- **Tema e escopo (`VaiDeQuê?`):** escolha humana por um app de mobilidade que compara **carros, motos e bicicletas elétricas** a partir de dores reais do cotidiano (orçamento, número de ocupantes, distância diária, trânsito/vaga, bagagem, economia e proteção contra chuva/calor).
- **Quiz equilibrado (5×4) e catálogo ampliado:** definição de **5 perguntas com 4 opções** em todas elas, além da inclusão de bicicletas elétricas populares no Brasil e modelos variados em `src/data/catalog.json` com fotos locais (`assets/vehicles/`) para garantir carregamento imediato e offline-safe.
- **Identidade visual via Figma + animações:** prototipação guiada por prompt no Figma (tema claro `#F8FAFC`, azul `#2563EB` / `#123DAE` e destaques em verde `#065F46`, especificando as 6 telas e espaços reservados para anúncios), complementada por animações nativas (`Animated`) em todas as telas, tempo mínimo de exibição na Splash (2,2 s) e símbolo oficial em vetor (`BrandLogo.tsx`).
- **Experiência de anúncios e push:** banner fixado no rodapé da Home e do Resultado para visibilidade imediata sem rolar a página; pedido de permissão de notificações exibido **contextualmente na tela de Resultado** (em vez de interromper na abertura do app).

### Motivação das escolhas tecnológicas
- **React Native + Expo (SDK 58) + TypeScript estrito (sem `any`):** base exigida pelo desafio, permitindo tipagem segura de ponta a ponta e compilação reproduzível em nuvem via **EAS Build** (`development` para iterar rápido com Metro e `preview` para APK standalone instalável com Debug Console ativo).
- **Expo Router (`src/app/`):** roteamento declarativo baseado em arquivos que simplifica deep links vindos de notificações push (`/resultado`, `/detalhe`, `/home`, `/quiz`).
- **Motor local em TypeScript + `AsyncStorage`:** regras determinísticas de filtro e ranking em `src/services/recommendation.ts` garantem respostas previsíveis, tratamento claro quando nenhuma opção atende aos filtros e persistência imediata do onboarding e do último resultado após fechar o app.
- **Camada de serviços isolada (`analytics.ts`, `ads.ts`, `push.ts`):** desacopla `@hotfyllc/sdk`, `react-native-google-mobile-ads` e `expo-notifications` das telas. O uso de `requireOptionalNativeModule` em `push.ts` evita falhas caso o JS rode em uma build nativa anterior, e `try/catch` / timeouts impedem que falhas de rede ou de preenchimento de anúncios travem a navegação.
- **Segurança, build release e CI/CD:** chaves e IDs mantidos fora do código (`.env.local` e variáveis do EAS); `google-services.json` ignorado no Git (`.gitignore`) e incluído no build via `.easignore`; plugin `withWorkManagerProguard` em `app.config.js` preservando classes do `RoomDatabase`/`WorkManager` e `gms.ads` no R8 em builds *release*; fluxo com branches, Pull Requests e GitHub Actions rodando `tsc --noEmit` e `expo lint`.

## Checklist de entrega

- [x] Fluxo completo com persistência, quiz 5×4, catálogo com bikes elétricas e identidade visual.
- [x] Integração com `@hotfyllc/sdk`, `@hotfyllc/debug-console-rn` e eventos de funil.
- [x] Anúncios com `TestIds` e integração de push preparada com `Hotfy.attachPush`.
- [x] Adicionar `google-services.json` na raiz e gerar APK final (`preview`) no EAS.
- [x] Repositório público no GitHub e convite enviado para `denis.lima@hotfy.com` no projeto Firebase.
