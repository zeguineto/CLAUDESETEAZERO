# 7 a 0 — Edição Celeste 🦊💙

Jogo de torcedor inspirado no viral **"7 a 0"**, mas dedicado aos **títulos do Cruzeiro**.
Em vez de sortear seleções da Copa do Mundo, você sorteia os **elencos campeões celestes**
e monta a sua escalação dos sonhos.

## Como funciona (igual ao 7 a 0 original)

1. **Sorteio** — o sistema sorteia um elenco campeão do Cruzeiro (ano + competição).
2. **Escolha** — você escolhe **um único atleta** daquele elenco e define **em qual posição**
   ele vai atuar no seu time (a vaga respeita a posição do jogador).
3. **Re-sorteio** — não gostou do elenco? Clique em **"Sortear outro título"**.
4. **Repetição** — posição por posição até completar os **11 titulares**.
5. **Nota** — ao final, a escalação recebe uma **nota** (média dos atletas) e um "placar".

## Modos de jogo

- **Clássico** — as notas dos atletas ficam visíveis (mais fácil).
- **Almanaque** — notas ocultas; vale o conhecimento da história celeste.

## Elencos incluídos

Taça Brasil 1966 · Libertadores 1976 · Copa do Brasil 1993 · Libertadores 1997 ·
Copa do Brasil 2000 · Tríplice Coroa 2003 · Brasileirão 2013 · Brasileirão 2014 ·
Copa do Brasil 2017 · Copa do Brasil 2018.

## Como rodar

É um site estático, sem dependências. Basta abrir `index.html` no navegador,
ou servir a pasta:

```bash
python3 -m http.server 8000
# acesse http://localhost:8000
```

## Estrutura

```
index.html      → telas (início, jogo, resultado) e modal de posição
css/style.css   → identidade visual azul Cruzeiro
js/data.js      → base de dados dos elencos campeões + formação 4-3-3
js/app.js       → lógica do sorteio, escolha de posição e pontuação
```

---

> Conteúdo de fã, sem fins lucrativos e **não oficial**. Notas dos atletas são
> estimativas para fins lúdicos.
