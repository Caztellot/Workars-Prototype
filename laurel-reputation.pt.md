# Laurel — conceito de reputação e experiências de trabalho

**Idioma:** [English](laurel-reputation.md) · [Español](laurel-reputation.es.md) · [Português](laurel-reputation.pt.md)

**Status:** Rascunho interno de planejamento para o protótipo Workars. Não é serviço ativo, política jurídica nem aconselhamento. Não há envios, verificações, moderação ou registros públicos ativos.

## Finalidade e limites

Laurel é o mural compartilhado proposto dentro de cada perfil da Workars, não um perfil ou uma conta separada. Industries e Portfolios levam ao mesmo perfil da Workars; cada comentário ou avaliação no mural é um **Laurel**, associado, quando possível, a uma experiência de trabalho. Laurel pode descrever experiências envolvendo trabalhadores, empregadores e empresas. Não é um sistema de vereditos nem substitui canais jurídicos, regulatórios, trabalhistas ou de segurança. Uma denúncia não deve gerar automaticamente uma pontuação, recomendação de contratação ou outra decisão relevante.

Laurel está previsto como produto da Workars. Aura Trust também está previsto para a Workars e possíveis projetos futuros do grupo. A implementação e a estrutura de propriedade são conceitos não confirmados, não fatos corporativos estabelecidos.

## Uma denúncia não é prova

Mantenha estes status distintos na interface e nas operações:

- **Miniperfil não reivindicado:** página de um sujeito criada por uma denúncia. Indica apenas que uma denúncia foi enviada; não confirma que o sujeito existe, está corretamente identificado ou fez o que a denúncia afirma.
- **Identidade de quem contribui verificada:** se algum dia for implementada, pode descrever uma verificação limitada da identidade ou da conta de quem contribui. Não estabelece que seu relato dos fatos seja preciso.
- **Relato em primeira pessoa:** relato de uma interação por quem contribui. Atribua-o como denúncia, não como fato estabelecido de forma independente.
- **Opinião:** ponto de vista ou interpretação claramente identificado, não uma conclusão factual.
- **Alegação:** afirmação específica ainda não comprovada, a menos que seja apoiada e analisada. Não a rotule como fato demonstrado.
- **Evidência corroborada:** conclusão de escopo limitado que identifica os materiais de apoio, o método, quem analisou, a data e as limitações. Não deve ser generalizada como veredito sobre uma pessoa.
- **Perfil de sujeito verificado:** verificação limitada de uma identidade declarada ou de uma alegação de controle da conta. Não confirma a veracidade das denúncias sobre esse sujeito.

Não há definição de pontuação agregada do Laurel. Não envie denúncias do Laurel para Aura Trust Points (ATP) nem trate uma conclusão de conteúdo do Veritas Core como julgamento automático de um trabalhador ou empresa.

## Participação e resposta

O conceito solicitado permitiria que alguém participasse sob pseudônimo público somente após uma verificação de identidade. Isso não está implementado. Se for considerado no futuro, o pseudônimo público não deve ser descrito como anonimato absoluto: o projeto exige minimização de dados, controles de acesso, limites de retenção, segurança e explicação clara de solicitações legais e exceções de segurança.

Segundo a regra solicitada para respostas dentro do Laurel, um sujeito só poderia responder por meio de um perfil de sujeito com verificação de escopo claramente definido. Essa regra não deve tornar a conta verificada o único canal para apresentar uma questão. As pessoas precisam de canais separados para solicitar correções, denunciar identidade equivocada, relatar questões de privacidade ou segurança e recorrer de decisões de moderação, inclusive quando o miniperfil não foi reivindicado.

A verificação confirma apenas a alegação exata e o método declarado. Não prova que alguém seja honesto, que um evento tenha ocorrido como descrito ou que uma denúncia tenha validade jurídica.

## Tratamento de evidências e moderação

Antes de aceitar denúncias reais, um serviço futuro precisa de:

- orientações claras sobre datas, contexto da relação e conhecimento direto, sem solicitar dados sensíveis desnecessários;
- verificações de permissão e segurança dos materiais de apoio, com remoção de identificadores privados e informações confidenciais;
- análise humana, controles de conflito de interesses, decisões justificadas, aviso quando for seguro, correções e recursos;
- processos para identidade equivocada, assédio, retaliação, violações de privacidade, material ilegal e ameaças críveis;
- cronograma de retenção e regras claras para limitar, corrigir ou remover conteúdo e registros.

Não prometa que uma denúncia nunca poderá ser removida nem que quem contribui estará livre de consequências jurídicas. Não torne permanentes os registros públicos por padrão. É necessária análise jurídica e de segurança por profissionais qualificados nas jurisdições pertinentes antes de qualquer lançamento.

## Relação com Veritas Core e Aura Trust

Veritas Core trata da análise de evidências sobre conteúdo; Aura Trust, do contexto de relações e experiências de trabalho. Qualquer compartilhamento futuro exigiria autorização específica, finalidade limitada, atribuição da fonte e limitações visíveis. Uma conclusão do Veritas sobre um documento ou item de mídia não deve se tornar um julgamento automático da reputação da pessoa ou empresa mencionada. Atualmente, Laurel não tem conexão técnica com nenhum desses sistemas nem calcula ATP.

## Limites do protótipo estático

`profile.html` tem um seletor local com perfis fictícios escolhidos explicitamente para homem, mulher, pessoa não binária, instituição/entidade e neutro/não especificado. O tipo de identidade da amostra nunca é inferido pelo nome ou pela aparência. O contador exibido corresponde ao número de Laureles fictícios fixos; a distribuição e as folhas decorativas refletem seus rótulos fictícios positivos, neutros ou negativos. É apenas uma demonstração visual: não são calculadas pontuações, limites ou ATP. `laurel.html` e o perfil contêm apenas exemplos inventados. Não há verificações de identidade, contas, formulários de denúncia ou resposta, mecanismo de envio anônimo, registro público permanente, verificação de evidências, equipe de moderação, canal de recurso ou proteções de produção. Não insira nomes reais, alegações, dados de contato, documentos de identidade ou registros de trabalho.

## Decisões pendentes

1. Definir o modelo jurídico, de privacidade, segurança e moderação antes de coletar qualquer denúncia.
2. Resolver como funcionam correções, identidade equivocada, recursos e remoções legalmente exigidas em perfis não reivindicados.
3. Determinar se a atribuição pública sob pseudônimo é viável sem prometer anonimato.
4. Manter Laurel e Aura Trust fora das ferramentas FOSS da C-12 e conservá-los como produtos da C-12. Definir separadamente os termos de uso e licenciamento; este protótipo não escolhe licença nem direitos de uso exclusivo.
5. Decidir se o tipo de representação do perfil será opcional, escolhido pelo usuário e minimizado em um serviço real; não infira gênero ou identidade pela aparência ou pelo nome.
