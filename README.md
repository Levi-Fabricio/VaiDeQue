# VaiDeQuê?

Aplicativo Android que recomenda carros e motos a partir da rotina, do orçamento e das dificuldades de deslocamento da pessoa. Ao escolher um veículo, ela pode consultar seus detalhes e abrir uma oferta externa.

## Estado atual

Etapa 1 implementada com Expo Router. No primeiro uso, percorra as duas páginas de onboarding e as três perguntas do quiz. Voltar preserva a resposta marcada. Abra o detalhe do veículo, retorne ao resultado e siga para a home. Feche e reabra para conferir o último resultado ou refazer o quiz. O catálogo e a seleção são demonstrativos, com um carro e uma moto.

## Fluxo e critérios de aceite

| Etapa | Comportamento esperado |
| --- | --- |
| Splash | Exibir a abertura enquanto o app recupera os dados necessários para decidir a próxima tela. |
| Onboarding | Apresentar o app em duas ou três telas no primeiro uso. Lembrar a conclusão após fechar e reabrir. |
| Quiz | Fazer de três a cinco perguntas sobre o perfil, indicar o progresso e permitir voltar para alterar respostas. |
| Resultado | Ordenar as opções conforme as respostas e destacar o veículo mais indicado. Perfis distintos devem poder receber resultados distintos. |
| Detalhe | Exibir os dados do veículo selecionado e um botão que abre seu link externo. |
| Home | Para quem concluiu o quiz, mostrar destaques, oferecer acesso ao último resultado salvo e permitir refazer o quiz. O resultado deve sobreviver ao fechamento do app. |

## Decisões do VaiDeQuê?

Usar catálogo local em JSON e regras de recomendação em TypeScript. As perguntas devem identificar dificuldade principal, uso habitual, distância diária, orçamento e necessidades indispensáveis. Filtrar primeiro por requisitos como lotação e teto de preço. Entre as opções elegíveis, priorizar as que melhor resolvem a dificuldade informada. Quando nenhuma opção atender aos filtros, oferecer a revisão das respostas.

## Integrações obrigatórias

- **Hotfy** — integrar `@hotfyllc/sdk` e habilitar `@hotfyllc/debug-console-rn` na build de entrega.
- **Anúncios** — usar IDs de teste. Exibir App Open na abertura, interstitial em algumas transições e banner nas listas. Uma falha no carregamento deve permitir continuar o fluxo.
- **Push e Firebase** — pedir permissão em um momento contextual. Tocar na notificação deve abrir o detalhe do veículo indicado. Validar com o app aberto, em segundo plano e fechado.
- **Eventos** — registrar cada tela vista, início e fim do onboarding, cada resposta do quiz, resultado exibido, clique no link externo com identificação do veículo e abertura do app por push.

## Organização do código

Separar telas, componentes reutilizáveis, serviços e dados por responsabilidade. Usar TypeScript sem `any`, manter chaves e IDs de serviços em variáveis de ambiente e fazer commits pequenos com mensagens claras. O identificador Android exigido é `com.hotfy.teste.levi`.

## Executar a base

Com Node.js, npm e acesso ao repositório, execute:

```sh
git clone https://github.com/Levi-Fabricio/VaiDeQue.git
cd VaiDeQue
npm ci
npm start
```

## Checklist de entrega para sexta-feira

- [ ] Repositório GitHub com histórico de commits e acesso para avaliação.
- [ ] README atualizado com instruções do zero e decisões técnicas da versão entregue.
- [ ] Link da build Android gerada pelo EAS e instalável pelo Expo, com Debug Hotfy habilitado.
- [ ] Convite ao projeto Firebase para o endereço do avaliador indicado no desafio.

## Build Android de desenvolvimento

Na branch da integração, copie `.env.example` para `.env.local` e preencha a chave de aplicativo da Hotfy fornecida para o desafio. O SDK inicializa na abertura, e o botão flutuante do Debug Console permite conferir os logs no aparelho. A orquestração de anúncios fica desativada até a etapa de monetização.

Para compilar na nuvem, autentique o EAS CLI na conta Expo e vincule este repositório ao projeto Expo com `npx eas-cli@latest init`. Configure `EXPO_PUBLIC_HOTFY_API_KEY` no ambiente EAS `development`. O perfil já define o ID de aplicativo de teste do AdMob para Android.

Execute `npx eas-cli@latest build --platform android --profile development` e instale o APK pelo link do EAS. Inicie o Metro com `npx expo start --dev-client` e abra o projeto no celular. Confira o botão flutuante e a mensagem de inicialização do SDK no console.
