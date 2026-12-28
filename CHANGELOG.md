## [3.6.2](https://github.com/Precisa-Saude/tooling/compare/v3.6.1...v3.6.2) (2026-12-28)

### Bug Fixes

* **worktree-cli:** encerra grupos de processos dos serviços em segundo plano ([#82](https://github.com/Precisa-Saude/tooling/issues/82)) ([ffda810](https://github.com/Precisa-Saude/tooling/commit/ffda810d52f815b51250ace2d00ec0a5d611925e))

## [3.6.1](https://github.com/Precisa-Saude/tooling/compare/v3.6.0...v3.6.1) (2026-12-08)

### Bug Fixes

* **agent-instructions:** centraliza as regras de trabalho e revisão ([#81](https://github.com/Precisa-Saude/tooling/issues/81)) ([7644e69](https://github.com/Precisa-Saude/tooling/commit/7644e69f4a72d02e5b37cd8cbfe32dea1498e6af))

## [3.6.0](https://github.com/Precisa-Saude/tooling/compare/v3.5.3...v3.6.0) (2026-12-05)

### Features

* **worktree-cli:** aplica carência de 24 horas a worktrees mesclados ([#79](https://github.com/Precisa-Saude/tooling/issues/79)) ([19361f7](https://github.com/Precisa-Saude/tooling/commit/19361f7a2426a7cdf68f46aa14f48992df67018b))

### Documentation

* **agent-instructions:** esclarecer relações em frases densas ([#80](https://github.com/Precisa-Saude/tooling/issues/80)) ([9f6b9d5](https://github.com/Precisa-Saude/tooling/commit/9f6b9d5726c8044297b53e5bd4a2774542892f6a))

## [3.5.3](https://github.com/Precisa-Saude/tooling/compare/v3.5.2...v3.5.3) (2026-11-20)

### Bug Fixes

* **worktree-cli:** aceita services vazio, --version real e prune mantém worktree com alterações ([#78](https://github.com/Precisa-Saude/tooling/issues/78)) ([e96d311](https://github.com/Precisa-Saude/tooling/commit/e96d3113644383fd1e1d2fced52de99fa2d452bb))

## [3.5.2](https://github.com/Precisa-Saude/tooling/compare/v3.5.1...v3.5.2) (2026-11-19)

### Bug Fixes

* **worktree-cli:** teardown acha o worktree pelo git e recusa alterações não commitadas ([#77](https://github.com/Precisa-Saude/tooling/issues/77)) ([3c48a77](https://github.com/Precisa-Saude/tooling/commit/3c48a77b6147fa71e0aad536546be067ec8cdb66))

## [3.5.1](https://github.com/Precisa-Saude/tooling/compare/v3.5.0...v3.5.1) (2026-11-16)

### Bug Fixes

* **worktree-cli:** prune remove branch atrás do PR mesclado e worktree destacado parado ([#76](https://github.com/Precisa-Saude/tooling/issues/76)) ([79fb80e](https://github.com/Precisa-Saude/tooling/commit/79fb80e3d5d4a4fbfd738fc5237a95e93378c29a))

## [3.5.0](https://github.com/Precisa-Saude/tooling/compare/v3.4.1...v3.5.0) (2026-11-12)

### Features

* **worktree-cli:** prune arquiva e remove branches paradas há mais de staleDays ([#74](https://github.com/Precisa-Saude/tooling/issues/74)) ([8f43a7d](https://github.com/Precisa-Saude/tooling/commit/8f43a7d44f5a6de15781ed91fce059d8fce38665))

## [3.4.1](https://github.com/Precisa-Saude/tooling/compare/v3.4.0...v3.4.1) (2026-11-11)

### Bug Fixes

* **worktree-cli:** prune --remote apaga a branch remota pela API do GitHub ([#73](https://github.com/Precisa-Saude/tooling/issues/73)) ([9dd24f2](https://github.com/Precisa-Saude/tooling/commit/9dd24f2f38f34f9895b0527bafe42684fbc678e0))

## [3.4.0](https://github.com/Precisa-Saude/tooling/compare/v3.3.0...v3.4.0) (2026-10-20)

### Features

* **ci:** runs_on escolhe o runner do _checks.yml e do review.yml ([#72](https://github.com/Precisa-Saude/tooling/issues/72)) ([630db39](https://github.com/Precisa-Saude/tooling/commit/630db39bc52cacb1e306508ffb097f6906cdbb74))

## [3.3.0](https://github.com/Precisa-Saude/tooling/compare/v3.2.1...v3.3.0) (2026-10-20)

### Features

* **agent-instructions:** limpar worktree e branch quando o PR aparece mesclado ([#70](https://github.com/Precisa-Saude/tooling/issues/70)) ([cd104d9](https://github.com/Precisa-Saude/tooling/commit/cd104d93b93d8099167f959d7983daf262d61f67))
* **worktree-cli:** adiciona o comando prune para branches de PR mesclado ([#71](https://github.com/Precisa-Saude/tooling/issues/71)) ([8d079aa](https://github.com/Precisa-Saude/tooling/commit/8d079aaee80e75a752f8cedca338a9957250a9d0))

## [3.2.1](https://github.com/Precisa-Saude/tooling/compare/v3.2.0...v3.2.1) (2026-10-20)

### Bug Fixes

* **ci:** tratar resposta truncada ou vazia como falha na revisão automática ([#69](https://github.com/Precisa-Saude/tooling/issues/69)) ([d498d3a](https://github.com/Precisa-Saude/tooling/commit/d498d3a702dfb7b1e1b9bca3e022624710fe14f4)), closes [#102](https://github.com/Precisa-Saude/tooling/issues/102)

## [3.2.0](https://github.com/Precisa-Saude/tooling/compare/v3.1.0...v3.2.0) (2026-10-18)

### Features

* **ci:** dois jobs em vez de seis no _checks.yml compartilhado ([#68](https://github.com/Precisa-Saude/tooling/issues/68)) ([807c552](https://github.com/Precisa-Saude/tooling/commit/807c5522b776f2955ecb8e8ae8849ca9fa5d48c5))

## [3.1.0](https://github.com/Precisa-Saude/tooling/compare/v3.0.1...v3.1.0) (2026-10-12)

### Features

* **ci:** OpenRouter como provedor da revisão automática ([#67](https://github.com/Precisa-Saude/tooling/issues/67)) ([5d0277c](https://github.com/Precisa-Saude/tooling/commit/5d0277c074ce9a65cb0a3c44b8d9ce58ee92efff))

## [3.0.1](https://github.com/Precisa-Saude/tooling/compare/v3.0.0...v3.0.1) (2026-10-10)

### Bug Fixes

* **ci:** aplica cobertura sem omitir testes dos CLIs ([#66](https://github.com/Precisa-Saude/tooling/issues/66)) ([769d129](https://github.com/Precisa-Saude/tooling/commit/769d129db6e89e9d4bcd466a2b7e6a6ac2f4ffc0))

## [3.0.0](https://github.com/Precisa-Saude/tooling/compare/v2.0.0...v3.0.0) (2026-10-10)

### ⚠ BREAKING CHANGES

* **ci:** review.yml exige .github/review-policy.json na base do PR.
Consumidores devem adicionar a política antes de atualizar os pins e revisar
permissões e entradas locais conforme docs/security.md.

### Bug Fixes

* **ci:** restringe publicação e exportação de código ([#65](https://github.com/Precisa-Saude/tooling/issues/65)) ([1ae0b03](https://github.com/Precisa-Saude/tooling/commit/1ae0b0395a3304a7c2cb93a679678037e6e1cc1f))

## [2.0.0](https://github.com/Precisa-Saude/tooling/compare/v1.16.0...v2.0.0) (2026-10-10)

### ⚠ BREAKING CHANGES

* **cli:** sync deixa de reescrever arquivos; use scaffold para arquivos ausentes.

### Features

* **cli:** adota tooling versionado e preserva arquivos locais ([#64](https://github.com/Precisa-Saude/tooling/issues/64)) ([3a4ac12](https://github.com/Precisa-Saude/tooling/commit/3a4ac12dce6d1ef9839cbf137d4d63aaab3df004))

## [1.16.0](https://github.com/Precisa-Saude/tooling/compare/v1.15.0...v1.16.0) (2026-10-02)

### Features

* **ui:** Shape e o padrão do viewBox saem públicos em @precisa-saude/ui/brand ([#63](https://github.com/Precisa-Saude/tooling/issues/63)) ([cefb36a](https://github.com/Precisa-Saude/tooling/commit/cefb36a5be293b1308203a24bff04eb9dfef0b91)), closes [platform#855](https://github.com/Precisa-Saude/platform/issues/855)

## [1.15.0](https://github.com/Precisa-Saude/tooling/compare/v1.14.4...v1.15.0) (2026-10-02)

### Features

* **ui:** compartilha composição geométrica animada da marca ([#62](https://github.com/Precisa-Saude/tooling/issues/62)) ([cc7a2cb](https://github.com/Precisa-Saude/tooling/commit/cc7a2cbf4f168ab544ee3eca30fe09321d61d94e))

## [1.14.4](https://github.com/Precisa-Saude/tooling/compare/v1.14.3...v1.14.4) (2026-10-02)

### Bug Fixes

* **templates:** pre-push roda os scripts da raiz em repo de pacote único ([#61](https://github.com/Precisa-Saude/tooling/issues/61)) ([6e50a4b](https://github.com/Precisa-Saude/tooling/commit/6e50a4bffe5906c5269a86ae152f1998926dd352))

## [1.14.3](https://github.com/Precisa-Saude/tooling/compare/v1.14.2...v1.14.3) (2026-09-30)

### Bug Fixes

* **templates:** revisão automática não morre em PR grande ([#60](https://github.com/Precisa-Saude/tooling/issues/60)) ([878670b](https://github.com/Precisa-Saude/tooling/commit/878670b3dcb3a13f5cfc1f2afdaecc2e4f3f7c6a))

## [1.14.2](https://github.com/Precisa-Saude/tooling/compare/v1.14.1...v1.14.2) (2026-09-23)

### Bug Fixes

* quebra volta a gerar versão maior ([#59](https://github.com/Precisa-Saude/tooling/issues/59)) ([5bd343b](https://github.com/Precisa-Saude/tooling/commit/5bd343b9654d54bc05144acc7905a70747adc963))

### Chores

* **ci:** publish-watch passa de diário para semanal ([#58](https://github.com/Precisa-Saude/tooling/issues/58)) ([ce89ea7](https://github.com/Precisa-Saude/tooling/commit/ce89ea74262da289c62b45a591c58605ca7b7b53))

## [1.14.1](https://github.com/Precisa-Saude/tooling/compare/v1.14.0...v1.14.1) (2026-09-05)

### Bug Fixes

* **templates:** dispatch manual do review passa pr_number como number ([#56](https://github.com/Precisa-Saude/tooling/issues/56)) ([22926e8](https://github.com/Precisa-Saude/tooling/commit/22926e86afc45fc213fa57f33b5d2b6611019fc1))

## [1.14.0](https://github.com/Precisa-Saude/tooling/compare/v1.13.5...v1.14.0) (2026-09-05)

### Features

* **worktree-cli:** hardlink-clona node_modules da main no setup ([#57](https://github.com/Precisa-Saude/tooling/issues/57)) ([abcb2b7](https://github.com/Precisa-Saude/tooling/commit/abcb2b7fc6a71b1af43fc39d6805af885ec9a6fa))

## [1.13.5](https://github.com/Precisa-Saude/tooling/compare/v1.13.4...v1.13.5) (2026-08-14)

### Bug Fixes

* **templates:** dá contents:read ao job que checa o status do review ([#54](https://github.com/Precisa-Saude/tooling/issues/54)) ([d24e1a9](https://github.com/Precisa-Saude/tooling/commit/d24e1a9a93dd18e8a7e60f216c03b3c706bb0477))

## [1.13.4](https://github.com/Precisa-Saude/tooling/compare/v1.13.3...v1.13.4) (2026-08-13)

### Bug Fixes

* **ci:** guard de release compara desde a última release, não o push ([#53](https://github.com/Precisa-Saude/tooling/issues/53)) ([d60016e](https://github.com/Precisa-Saude/tooling/commit/d60016e4621ae1d051b6655d38aeff189a2551f0))

## [1.13.3](https://github.com/Precisa-Saude/tooling/compare/v1.13.2...v1.13.3) (2026-08-11)

### Bug Fixes

* **templates:** watch aceita pacote sem tag quando bate com o package.json ([#52](https://github.com/Precisa-Saude/tooling/issues/52)) ([6aa61f6](https://github.com/Precisa-Saude/tooling/commit/6aa61f6a42f7998bc4ae76c83363a1003b6814ce)), closes [#48](https://github.com/Precisa-Saude/tooling/issues/48) [tooling#51](https://github.com/Precisa-Saude/tooling/issues/51)

## [1.13.2](https://github.com/Precisa-Saude/tooling/compare/v1.13.1...v1.13.2) (2026-08-11)

### Bug Fixes

* **templates:** watch compara a versão do pacote, não a maior tag ([#51](https://github.com/Precisa-Saude/tooling/issues/51)) ([995541f](https://github.com/Precisa-Saude/tooling/commit/995541f7898b92497e6a84b86b87dfefae96e10a)), closes [#50](https://github.com/Precisa-Saude/tooling/issues/50) [#50](https://github.com/Precisa-Saude/tooling/issues/50)

## [1.13.1](https://github.com/Precisa-Saude/tooling/compare/v1.13.0...v1.13.1) (2026-08-11)

### Bug Fixes

* **ci:** tooling volta a publicar no npm ([#49](https://github.com/Precisa-Saude/tooling/issues/49)) ([543af02](https://github.com/Precisa-Saude/tooling/commit/543af02c869332b67cc8ecd0b8586eb0fc2c4f75)), closes [#if](https://github.com/Precisa-Saude/tooling/issues/if) [#45](https://github.com/Precisa-Saude/tooling/issues/45) [#47](https://github.com/Precisa-Saude/tooling/issues/47) [#48](https://github.com/Precisa-Saude/tooling/issues/48) [#47](https://github.com/Precisa-Saude/tooling/issues/47) [#47](https://github.com/Precisa-Saude/tooling/issues/47) [#48](https://github.com/Precisa-Saude/tooling/issues/48)
* **templates:** conserta o pipeline de release em duas frentes ([#47](https://github.com/Precisa-Saude/tooling/issues/47)) ([e3017ae](https://github.com/Precisa-Saude/tooling/commit/e3017aeb26149116ae3d829b546e28e4b8c130ff))
* **templates:** publish-watch passa a olhar as duas direções ([#50](https://github.com/Precisa-Saude/tooling/issues/50)) ([bc4233f](https://github.com/Precisa-Saude/tooling/commit/bc4233fc75b346e2db421fc745e2f2a35e8e9eb5)), closes [#49](https://github.com/Precisa-Saude/tooling/issues/49)
* **templates:** workflow passa a contar como código para o review ([#48](https://github.com/Precisa-Saude/tooling/issues/48)) ([d353478](https://github.com/Precisa-Saude/tooling/commit/d3534787bfad952235c0807eeb586d8ec2c35a85)), closes [fhir-brasil#70](https://github.com/Precisa-Saude/fhir-brasil/issues/70) [fhir-brasil#75](https://github.com/Precisa-Saude/fhir-brasil/issues/75)

### Chores

* **ci:** declara .commitlintrc.cjs como divergência de formatação ([#46](https://github.com/Precisa-Saude/tooling/issues/46)) ([e900b00](https://github.com/Precisa-Saude/tooling/commit/e900b007b496138b3bbad43de48ec0185c34bc95))
* **ci:** sincroniza templates e declara divergências deliberadas ([#45](https://github.com/Precisa-Saude/tooling/issues/45)) ([7928add](https://github.com/Precisa-Saude/tooling/commit/7928add586464ca34bd0f7508b649b90809c288b))

## [1.13.0](https://github.com/Precisa-Saude/tooling/compare/v1.12.1...v1.13.0) (2026-08-03)

### Features

* **cli:** ignoreTemplates — declara divergência deliberada no manifesto ([#44](https://github.com/Precisa-Saude/tooling/issues/44)) ([08e717b](https://github.com/Precisa-Saude/tooling/commit/08e717b87e2302337fbed5e73f8255883c1c8a78))

## [1.12.1](https://github.com/Precisa-Saude/tooling/compare/v1.12.0...v1.12.1) (2026-08-03)

### Bug Fixes

* **cli:** auditoria de drift confiável — exit codes separados e sem devDep ([#42](https://github.com/Precisa-Saude/tooling/issues/42)) ([7afea83](https://github.com/Precisa-Saude/tooling/commit/7afea8342ae1aa319e3f2bed3d916873b06a0973))
* **templates:** reconcilia templates com o que os consumidores já corrigiram ([#43](https://github.com/Precisa-Saude/tooling/issues/43)) ([e46ca5f](https://github.com/Precisa-Saude/tooling/commit/e46ca5f3e8dd632711a47124ebf4f5849110aa19))

## [1.12.0](https://github.com/Precisa-Saude/tooling/compare/v1.11.1...v1.12.0) (2026-08-02)

### Features

* **agent-instructions:** adiciona diretrizes de escrita contra cadência artificial ([#41](https://github.com/Precisa-Saude/tooling/issues/41)) ([eff4546](https://github.com/Precisa-Saude/tooling/commit/eff4546858626c6385a680004a0dd07e61a3f76a))

## [1.11.1](https://github.com/Precisa-Saude/tooling/compare/v1.11.0...v1.11.1) (2026-07-09)

### Bug Fixes

* **ci:** atualizar actions para o runtime Node 24 em templates e workflows ([#38](https://github.com/Precisa-Saude/tooling/issues/38)) ([d1d2a8b](https://github.com/Precisa-Saude/tooling/commit/d1d2a8b3315ba810d9a2beee51fc0ff60bb3264b))
* **cli:** republicar quando templates/ mudam na detecção de release ([#39](https://github.com/Precisa-Saude/tooling/issues/39)) ([141f102](https://github.com/Precisa-Saude/tooling/commit/141f10231be7c02bad1aa46237b09cb765a7aebb))

## [1.11.0](https://github.com/Precisa-Saude/tooling/compare/v1.10.0...v1.11.0) (2026-07-09)

### Features

* **tsconfig:** alinhar module do base para ESNext ([3aae244](https://github.com/Precisa-Saude/tooling/commit/3aae24416568cadf425699c1cbf81f073602b436))

### Bug Fixes

* **eslint:** elevar typescript-eslint para 8.63.0 (suporte ao TS 6.0) ([59c054c](https://github.com/Precisa-Saude/tooling/commit/59c054c8df2923fb1a21777170828b9d0d32cb4a))

## [1.10.0](https://github.com/Precisa-Saude/tooling/compare/v1.9.0...v1.10.0) (2026-05-14)

### Features

* pin actions e tripwire publish-watch (postmortem TanStack) ([#34](https://github.com/Precisa-Saude/tooling/issues/34)) ([4bcd453](https://github.com/Precisa-Saude/tooling/commit/4bcd453e8181a5d0fcde91cc250267835a7564f4))

## [1.9.0](https://github.com/Precisa-Saude/tooling/compare/v1.8.0...v1.9.0) (2026-05-13)

### Features

* **worktree-cli:** inherit non-port env vars from main worktree ([#33](https://github.com/Precisa-Saude/tooling/issues/33)) ([f57528b](https://github.com/Precisa-Saude/tooling/commit/f57528b43238765ef979f7cc94382e9e6ddc68c2))

### CI/CD

* bump pnpm/action-setup para v5 (Node.js 24) ([#30](https://github.com/Precisa-Saude/tooling/issues/30)) ([a50119c](https://github.com/Precisa-Saude/tooling/commit/a50119cf7f89b1fb4488abbde5aed3f81f274814))

### Chores

* **templates:** adicionar environment gate npm-publish no _publish.yml ([#31](https://github.com/Precisa-Saude/tooling/issues/31)) ([f7f7d23](https://github.com/Precisa-Saude/tooling/commit/f7f7d231b5ddf5781f745bd5303dc368b678b9f6))

## [1.8.0](https://github.com/Precisa-Saude/tooling/compare/v1.7.0...v1.8.0) (2026-04-24)

### Features

* **cli:** siteSourcePath configuravel no _deploy-site.yml ([#29](https://github.com/Precisa-Saude/tooling/issues/29)) ([b517e0a](https://github.com/Precisa-Saude/tooling/commit/b517e0a6fd353b30221c6cfd9006bb7219163b9c))

## [1.7.0](https://github.com/Precisa-Saude/tooling/compare/v1.6.1...v1.7.0) (2026-04-24)

### Features

* **cli:** tokens e blocos condicionais pro ci.yml render por repo ([#28](https://github.com/Precisa-Saude/tooling/issues/28)) ([5e81d75](https://github.com/Precisa-Saude/tooling/commit/5e81d752aeefd9a7e8483d95a46a2e212e619a4a)), closes [#if](https://github.com/Precisa-Saude/tooling/issues/if)

### Chores

* **templates:** remover deployments: write nao utilizado do ci.yml ([#27](https://github.com/Precisa-Saude/tooling/issues/27)) ([68aed4b](https://github.com/Precisa-Saude/tooling/commit/68aed4b62058fb289ac6c1d6543ae67d945d886c))
* **templates:** remover shamefully-hoist=false do .npmrc ([#26](https://github.com/Precisa-Saude/tooling/issues/26)) ([d489412](https://github.com/Precisa-Saude/tooling/commit/d489412e00fccf90850858fd975e714f2fb0a64b))

## [1.6.1](https://github.com/Precisa-Saude/tooling/compare/v1.6.0...v1.6.1) (2026-04-24)

### ⚠ BREAKING CHANGES

* **release:** unify release+publish with the rest of the ecosystem (#25)

### Bug Fixes

* **cli:** nota sobre higiene de templates no copy-templates ([131eb43](https://github.com/Precisa-Saude/tooling/commit/131eb43519348453923d4bbe737f8bc9f038000f))
* **templates:** usar contexto do repo atual no pr-review-responder ([c1dde13](https://github.com/Precisa-Saude/tooling/commit/c1dde13348f8f1966d1c79c6fba88fc4901484d8))

### CI/CD

* **release:** unify release+publish with the rest of the ecosystem ([#25](https://github.com/Precisa-Saude/tooling/issues/25)) ([55942e3](https://github.com/Precisa-Saude/tooling/commit/55942e3c8fe398aefb4ba7406a4a98a7b163ba21))

## [1.6.0](https://github.com/Precisa-Saude/tooling/compare/v1.5.1...v1.6.0) (2026-04-23)

### ⚠ BREAKING CHANGES

* **ui:** OpenFooter no longer accepts \`socials\` or
\`disclaimer\` props; the \`OpenFooterSocial\` type is removed.

Migration for consumers:

\`\`\`diff
-<OpenFooter
-  brand={{ ... }}
-  disclaimer="Este software é fornecido ..."
-  socials={[
-    { href: 'https://github.com/...', icon: <GitHubSvg />, label: 'GitHub' },
-    { href: 'https://www.npmjs.com/...', icon: <NpmSvg />, label: 'npm' },
-  ]}
-/>
+<OpenFooter
+  brand={{ ... }}
+  githubUrl="https://github.com/Precisa-Saude/<repo>"
+  npmUrl="https://www.npmjs.com/package/@precisa-saude/<pkg>"
+/>
\`\`\`

* refactor(ui): drop stale key prop from SocialLink

The key={href} inside SocialLink was a leftover from the previous
loop-based render; in the current OpenFooter layout SocialLink is used
twice statically, so the key serves no purpose.

### Features

* **ui:** bake social icons and disclaimer into OpenFooter ([#24](https://github.com/Precisa-Saude/tooling/issues/24)) ([e7aef06](https://github.com/Precisa-Saude/tooling/commit/e7aef0651d082841da822cb108ccd77fbb578b64))

## [1.5.1](https://github.com/Precisa-Saude/tooling/compare/v1.5.0...v1.5.1) (2026-04-23)

### Bug Fixes

* **worktree-cli:** forward dev flags to vite and reuse existing branches ([#23](https://github.com/Precisa-Saude/tooling/issues/23)) ([0cab460](https://github.com/Precisa-Saude/tooling/commit/0cab460be1ec5febd1458c4545651993b067b950))

## [1.5.0](https://github.com/Precisa-Saude/tooling/compare/v1.4.0...v1.5.0) (2026-04-23)

### Features

* **agent-instructions:** adicionar protocolo de auditoria de segurança ([#22](https://github.com/Precisa-Saude/tooling/issues/22)) ([dd23ee1](https://github.com/Precisa-Saude/tooling/commit/dd23ee1ad6a25c194795d95b0ed0c515078cbf08))

## [1.4.0](https://github.com/Precisa-Saude/tooling/compare/v1.3.0...v1.4.0) (2026-04-23)

### Features

* **ui:** Header com modos flex/grid e novo OpenFooter para sites OSS ([#20](https://github.com/Precisa-Saude/tooling/issues/20)) ([02fa415](https://github.com/Precisa-Saude/tooling/commit/02fa415fa8c227525950c6bfe9ce2942c9e75b1e))

## [1.3.0](https://github.com/Precisa-Saude/tooling/compare/v1.2.0...v1.3.0) (2026-04-23)

### Features

* **templates:** adicionar .claude/settings.json compartilhado ([7c3cd0b](https://github.com/Precisa-Saude/tooling/commit/7c3cd0be200586a68d6a9a1a7c51f498de5f8ab6))

### Documentation

* **agent-instructions:** add guidance on time estimates ([9ca8450](https://github.com/Precisa-Saude/tooling/commit/9ca84507adf541ea7b1efebe3800994de58ff3dc))

## [1.2.0](https://github.com/Precisa-Saude/tooling/compare/v1.1.2...v1.2.0) (2026-04-22)

### Features

* **eslint:** expandir override de tests pra cobrir benchmarks e test/ dirs ([4b0cf9e](https://github.com/Precisa-Saude/tooling/commit/4b0cf9e4c6bc2ec703a41bcf50675063726460c5))

### Chores

* **eslint:** mover max-lines off pra override compartilhado de testes ([8d91d68](https://github.com/Precisa-Saude/tooling/commit/8d91d68506c7a0a77cc07804a969d4692f8fe23d))

## [1.1.2](https://github.com/Precisa-Saude/tooling/compare/v1.1.1...v1.1.2) (2026-04-22)

### Bug Fixes

* **templates:** concede contents: write no caller para _release.yml ([9783ecf](https://github.com/Precisa-Saude/tooling/commit/9783ecfbc3d3badc0d9556b911e873715215be8e)), closes [#16](https://github.com/Precisa-Saude/tooling/issues/16) [#7](https://github.com/Precisa-Saude/tooling/issues/7)

## [1.1.1](https://github.com/Precisa-Saude/tooling/compare/v1.1.0...v1.1.1) (2026-04-22)

### Bug Fixes

* **ci:** concede models: read no caller para review.yml poder pedir ([4fa67b3](https://github.com/Precisa-Saude/tooling/commit/4fa67b392f7e7e7104ba3d3b529e60f3854f4363))

## [1.1.0](https://github.com/Precisa-Saude/tooling/compare/v1.0.4...v1.1.0) (2026-04-22)

### Features

* consolidação do tooling — novos pacotes, workflows canônicos, configs unificados ([9415943](https://github.com/Precisa-Saude/tooling/commit/9415943aba540c009c612c6bcc44fa365084f480))

## [1.0.4](https://github.com/Precisa-Saude/tooling/compare/v1.0.3...v1.0.4) (2026-04-22)

### Bug Fixes

* **ui:** annotate bare primitive re-exports with typeof ([#13](https://github.com/Precisa-Saude/tooling/issues/13)) ([0bb0d1c](https://github.com/Precisa-Saude/tooling/commit/0bb0d1c818d17106f4f9a2d132ff1b81c55618a8))

## [1.0.3](https://github.com/Precisa-Saude/tooling/compare/v1.0.2...v1.0.3) (2026-04-21)

### Bug Fixes

* **tsconfig:** address consumer-side plugin and tsbuild gotchas ([#12](https://github.com/Precisa-Saude/tooling/issues/12)) ([f3a5b1d](https://github.com/Precisa-Saude/tooling/commit/f3a5b1df548e20a246f990598d749fbca5985e33))

## [1.0.2](https://github.com/Precisa-Saude/tooling/compare/v1.0.1...v1.0.2) (2026-04-21)

### Bug Fixes

* **eslint:** broaden peer range to accept ESLint 10 ([#11](https://github.com/Precisa-Saude/tooling/issues/11)) ([5f0ca2a](https://github.com/Precisa-Saude/tooling/commit/5f0ca2afba4408f8684222329b9ddb559bd5c26a))

## [1.0.1](https://github.com/Precisa-Saude/tooling/compare/v1.0.0...v1.0.1) (2026-04-21)

### Bug Fixes

* **ci:** write resolved NPM_TOKEN to ~/.npmrc for pnpm publish ([#10](https://github.com/Precisa-Saude/tooling/issues/10)) ([6d3f5ab](https://github.com/Precisa-Saude/tooling/commit/6d3f5abc2eb23e1c9748242dacb31522defb4855)), closes [#8](https://github.com/Precisa-Saude/tooling/issues/8)

## 1.0.0 (2026-04-21)

### Features

* **ci:** add Claude code-review workflow + template ([416edf4](https://github.com/Precisa-Saude/tooling/commit/416edf4de9b9537732f940d4cf083ccc2618b50c))
* **ci:** add provider failover to review workflow (Anthropic → OpenAI) ([#3](https://github.com/Precisa-Saude/tooling/issues/3)) ([7e53557](https://github.com/Precisa-Saude/tooling/commit/7e535579f51d100b640aceecdce9c0040cab6003))
* **ci:** show tokens + cost in review attribution; drop verbose fallback message ([#9](https://github.com/Precisa-Saude/tooling/issues/9)) ([d54e31e](https://github.com/Precisa-Saude/tooling/commit/d54e31e1a5114c6dfc53ea2d02c32a042396be09))
* **cli:** implement precisa new / sync / doctor ([#8](https://github.com/Precisa-Saude/tooling/issues/8)) ([e2b7bd6](https://github.com/Precisa-Saude/tooling/commit/e2b7bd6782fcc299f720a4e8fe6c82a325aaa0a5))
* **templates:** add initial template set (dotfiles, husky, governance, github) ([b3b2628](https://github.com/Precisa-Saude/tooling/commit/b3b2628730ca0bc8d5d4d79d0883bc7acbf104a2))
* **themes:** add @precisa-saude/themes package ([#2](https://github.com/Precisa-Saude/tooling/issues/2)) ([e5afd69](https://github.com/Precisa-Saude/tooling/commit/e5afd6979b4b6cae7f584a135220ff334c5ff1e3))
* **ui:** add @precisa-saude/ui v0 — utilities + hooks ([#4](https://github.com/Precisa-Saude/tooling/issues/4)) ([393a3da](https://github.com/Precisa-Saude/tooling/commit/393a3dac6c730422bb70330649ed6414eb4c791e))
* **ui:** add decorative components (CornerSquares, DuotoneFilter, GridOverlay, MosaicBg) ([#5](https://github.com/Precisa-Saude/tooling/issues/5)) ([9c71a20](https://github.com/Precisa-Saude/tooling/commit/9c71a2084474f10d95c187356f82e84968d463b4)), closes [#id](https://github.com/Precisa-Saude/tooling/issues/id)
* **ui:** add primitive components (Button, Badge, Tooltip, Select) ([#6](https://github.com/Precisa-Saude/tooling/issues/6)) ([553ffc3](https://github.com/Precisa-Saude/tooling/commit/553ffc39c85aae583cc3758981772743e702f649))

### Bug Fixes

* **ci:** emit round markers only on successful reviews ([2c92979](https://github.com/Precisa-Saude/tooling/commit/2c92979af84b4b70a95ea12e26ae336ff758c93a))

### CI/CD

* add semantic-release config + publish workflow ([#7](https://github.com/Precisa-Saude/tooling/issues/7)) ([47ea45b](https://github.com/Precisa-Saude/tooling/commit/47ea45b1f9a44a8002281676ec8a750a13f350a6))

### Chores

* **release:** initial scaffold of @precisa-saude/tooling ([56bc2df](https://github.com/Precisa-Saude/tooling/commit/56bc2dfa791768ae95f77b9100578826425f244e))
