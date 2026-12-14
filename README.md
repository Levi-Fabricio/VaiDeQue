# VaiDeQuê?

Aplicativo Android que recomenda carros e motos a partir da rotina, do orçamento e das dificuldades de deslocamento da pessoa. Ao escolher um veículo, ela pode consultar seus detalhes e abrir uma oferta externa.

## Estado atual

O quiz reúne cinco perguntas sobre orçamento, ocupantes, categoria, trajeto e dificuldade. O catálogo local reúne 20 carros, 20 motos e duas bicicletas elétricas. Orçamento, lugares e categoria são filtros obrigatórios. O trajeto e a dificuldade ordenam as opções elegíveis, com desempate por preço. A home recupera a lista salva. Carros e motos têm valores demonstrativos e lotação da configuração representada. As e-bikes usam preços sugeridos consultados no site da Caloi em 14/12/2026.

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
