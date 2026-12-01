> ⚠️ **INSTAGRAM EM MODO LEVE (01/12: a conta ficou restrita por algumas horas e já voltou).** No Instagram faça SÓ: o vídeo do episódio + 1 primeiro comentário. NÃO responda comentários automaticamente, NÃO poste story e poste carrossel no máximo em dias alternados. Se der erro de "restricted", pare na hora, marque "pausado" e avise o Kakau.

# Carrossel criativo diário (20h, depois do episódio das 18h)

Objetivo: post interativo que faz a pessoa querer ir no PERFIL conhecer o Matheuzinho. NÃO precisa ser sobre a série. Sempre leve, divertido, sem terror, sem morte, nada de política/religião.

## Regras
- **SÓ 1 CARROSSEL POR DIA (regra do usuário, 27/11), sempre às 20h.** Nada de carrossel às 12h. Se agenda.json já tem carrossel no dia, não crie outro.
- Se carrosseis/log.json já tem um carrossel das 20h com a data de HOJE, não faça outro: encerre avisando "carrossel de hoje já saiu". (26/11 já tem o "segue a seta".)
- 1080×1350 (4:5), 5 a 7 slides. Mesmo estilo flat do Matheus (m7.js) e personagens extras (Lucas, mãe, pai, Bia, vó, entregador, Matheus do futuro).
- Slide 1 = gancho forte em até 6 palavras + "ARRASTA →".
- Último slide = convite pro perfil ("tem mais do Matheus no perfil 👉", foto de perfil, botão SEGUIR, miniaturas de episódios) + pergunta pros comentários.
- Pelo menos 2x por semana usar o efeito PANORÂMICO (pano.js): cenário emendado entre slides, seta/objeto/personagem atravessando a divisa dos slides.
- Interação obrigatória: pergunta que se responde com número, emoji ou 1 palavra.
- NUNCA repetir formato de ideia dos últimos 7 dias (ver log.json).
- Revisar folha de contato antes de postar: texto nunca embaixo do personagem, nada cortado (exceto o que atravessa a emenda de propósito), texto legível, sem texto cortado na emenda.

## PRIORIDADE (aprovado pelo usuário em 26/11) — formato "QUAL VOCÊ É?"
O usuário AMOU o "Qual Matheus é você às 7h?" (carrosseis/2026-11-29, script car3.js): entra na mente de quem vê, a pessoa se identifica, comenta um número e vai pro perfil. Seguir NESSA linha na maioria dos dias:
- Slide 1: "QUAL MATHEUS É VOCÊ ___?" + números 1-4 em círculos + ARRASTA.
- Slides 2-5: número grande no topo, título curto (2 linhas), Matheus com expressão/pose que combina, frase engraçada embaixo entre aspas.
- Último: "COMENTA O NÚMERO 👇" + botão SEGUIR + "tem mais do Matheus no perfil".
- Temas pra girar (situações que todo mundo vive): no domingo à noite, quando a internet cai, na fila do mercado, quando o despertador toca, no grupo da família, quando chega a comida, na prova, quando o crush visualiza e não responde, jogando online, quando a mãe chama, no calor, no frio, na segunda-feira, no dia do pagamento, quando acaba a bateria.
- Também valem os parentes desse formato: "este ou aquele", "monte o dia do Matheus (ABBA)", "que personagem você é", "fala um número de 1 a 5", "red flag ou green flag" — tudo que se responde com número/letra/emoji e faz a pessoa se ver no Matheus.
- Pode intercalar com os panorâmicos (2x/semana), mas sem perder o formato de identificação.

## Banco de ideias (girar, e inventar novas)
1. "Qual Matheus é você às 7h da manhã?" (1 acordando bem, 2 zumbi, 3 atrasado, 4 nem acordou) → comenta o número.
2. "Acha o gato escondido no quarto do Matheus" (slide 2..5 vão dando zoom; resposta no último + perfil).
3. "Este ou aquele" com o Matheus: miojo ou lasanha? série ou jogo? praia ou serra?
4. "Monte o dia do Matheus": cada slide 2 opções (A/B) → comenta a sequência (ex.: ABBA).
5. "Red flag ou green flag?" situações leves do dia a dia.
6. "Desliza pra acordar o Matheus" (panorâmico: despertador, gato, mãe ligando, ele cai da cama no último).
7. "Que personagem da série você é?" (Matheus, Lucas, Bia, vó, entregador) com 1 característica cada.
8. "Complete: o Matheus nunca sai de casa sem ___".
9. "Ache as 3 diferenças" entre dois quadros do Matheus.
10. "O Matheus tentando cozinhar em 5 passos" (dá errado de forma fofa).
11. "Se o Matheus fosse um... (emoji/comida/música)" → comenta o seu.
12. "Corrida panorâmica": Matheus correndo atrás do ônibus atravessando todos os slides.
13. "Escolha uma porta" (1, 2 ou 3) → no último slide revela o que tinha atrás de cada.
14. "Dia de semana vs fim de semana do Matheus".
15. "Fala um número de 1 a 5" → cada número é uma ação do Matheus revelada no último slide.
16. "NÃO ARRASTA!" (panorâmico, psicologia reversa): slide 1 o Matheus pede "não arrasta, sério"; a cada slide ele fica mais desesperado, segurando a borda do slide, escorregando pela emenda; no último ele cai dentro do perfil e diz "tá, já que chegou... segue aí 😅". Pergunta: "Em qual slide você ficou com dó dele?"
17. "ESCONDE-ESCONDE" (panorâmico): a sala do Matheus emendada nos slides; em cada slide ele está meio escondido (atrás do sofá, na cortina, dentro da caixa do entregador, embaixo da mesa — só o cabelo aparecendo). No último ele aparece DENTRO da foto de perfil acenando: "me achou? agora me segue". Pergunta: "Em quantos slides você me achou? 👀"

## Postagem
- TikTok: Buffer create_post (canal 6b0648718541f09ecb95a1dd), imagens pelo raw.githubusercontent, dueAt 20:00 -03:00.
- Instagram: Windsor execute_action create_carousel_post às 20h + create_comment com a pergunta.
- Música: API não permite; não prometer música.
- Registrar em carrosseis/log.json: data, ideia, ids das postagens.
