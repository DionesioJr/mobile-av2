/* ============================================================
   COMPONENTE ALPINE.JS: simulado cronometrado
   Fases: "inicio" → "prova" → "resultado"
   ============================================================ */
const LETRAS = ["A", "B", "C", "D", "E"];
const DURACAO_MS = 2 * 60 * 60 * 1000;   // limite da prova: 2 horas

// embaralha a lista no próprio lugar (Fisher-Yates)
function misturar(lista) {
  for (let i = lista.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [lista[i], lista[j]] = [lista[j], lista[i]];
  }
  return lista;
}

const sortearQuestoes = (qtd) => misturar(Q.map((_, i) => i)).slice(0, qtd);

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const inline = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>");

function renderBlocos(blocos) {
  return blocos.map(b => {
    if (b.t === "p") return "<p>" + inline(b.v) + "</p>";
    if (b.t === "code") return "<pre>" + esc(b.v) + "</pre>";
    if (b.t === "ul") return '<ul class="stm">' + b.v.map(x => "<li>" + inline(x) + "</li>").join("") + "</ul>";
    return "";
  }).join("");
}

const pad = (n) => String(n).padStart(2, "0");
function formatarTempo(ms) {
  const s = Math.max(0, Math.round(ms / 1000));
  return `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s % 3600 / 60))}:${pad(s % 60)}`;
}

document.addEventListener("alpine:init", () => {
  Alpine.data("revisao", () => ({
    fase: "inicio",
    qtdEscolhida: 10,            // questões do simulado (escolhida na tela inicial)
    ordem: [],                   // índices das questões sorteadas, na ordem de exibição
    pos: 0,                      // posição atual em "ordem"
    respostas: {},               // { idxOriginal: alternativa escolhida }
    marcadas: {},                // { idxOriginal: true } questões marcadas para revisar
    inicio: 0,                   // timestamps (ms)
    agora: 0,
    usadoMs: 0,                  // tempo gasto, fixado ao finalizar
    esgotou: false,              // true se a prova acabou por tempo
    confirmando: false,
    filtro: "todas",             // filtro do gabarito comentado
    _timer: null,

    /* ---------- valores derivados ---------- */
    get total() { return this.ordem.length; },
    get idx() { return this.ordem[this.pos]; },
    get q() { return Q[this.idx]; },
    get ultima() { return this.pos === this.total - 1; },
    get opcoes() { return [10, 20, Q.length].filter((n, i, a) => n <= Q.length && a.indexOf(n) === i); },
    get restanteMs() { return Math.max(0, this.inicio + DURACAO_MS - this.agora); },
    get relogio() { return formatarTempo(this.restanteMs); },
    get alerta() {
      if (this.restanteMs <= 5 * 60000) return "crit";
      if (this.restanteMs <= 15 * 60000) return "warn";
      return "";
    },
    get respondidas() { return Object.keys(this.respostas).length; },
    get faltam() { return this.total - this.respondidas; },
    get acertos() {
      return Object.keys(this.respostas).filter(k => this.respostas[k] === Q[k].r).length;
    },
    get erros() { return this.respondidas - this.acertos; },
    get pct() { return this.total ? Math.round(this.acertos / this.total * 100) : 0; },
    get nota() { return (this.acertos / this.total * 10).toFixed(1).replace(".", ","); },
    get tempoUsado() { return formatarTempo(this.usadoMs); },
    get tempoMedio() {
      return this.respondidas ? Math.round(this.usadoMs / this.respondidas / 1000) + " s" : "-";
    },
    get mensagem() {
      if (this.pct >= 80) return "Excelente! Você está muito bem preparado(a).";
      if (this.pct >= 60) return "Bom resultado! Revise os pontos abaixo e você chega lá.";
      return "Vale revisar o conteúdo e tentar novamente.";
    },
    // desempenho por tema (parte antes do ": ")
    get porTema() {
      const mapa = {};
      this.ordem.forEach(idx => {
        const t = Q[idx].tema.split(": ")[0];
        const m = mapa[t] || (mapa[t] = { tema: t, total: 0, acertos: 0 });
        m.total++;
        if (this.respostas[idx] === Q[idx].r) m.acertos++;
      });
      return Object.values(mapa)
        .map(m => ({ ...m, pct: Math.round(m.acertos / m.total * 100) }))
        .sort((a, b) => a.pct - b.pct);
    },
    get gabarito() {
      return this.ordem
        .map((idx, p) => ({ idx, p, q: Q[idx], st: this.situacao(idx) }))
        .filter(o => this.filtro === "todas" || o.st === this.filtro);
    },
    contar(st) { return this.ordem.filter(idx => this.situacao(idx) === st).length; },

    /* ---------- apoio à tela ---------- */
    situacao(idx) {
      const r = this.respostas[idx];
      if (r === undefined) return this.fase === "resultado" ? "blank" : "";
      if (this.fase !== "resultado") return "ans";
      return r === Q[idx].r ? "ok" : "bad";
    },
    classeNav(idx, p) {
      return this.situacao(idx)
        + (this.marcadas[idx] ? " flag" : "")
        + (this.fase === "prova" && p === this.pos ? " cur" : "");
    },
    classeGab(o, i) {
      if (i === o.q.r) return "correct";
      return this.respostas[o.idx] === i ? "wrong" : "dim";
    },
    marcaGab(o, i) {
      if (i === o.q.r) return " ✓";
      return this.respostas[o.idx] === i ? " ✗" : "";
    },
    tituloGab(o) {
      if (o.st === "blank") return "Sem resposta, a certa é a alternativa " + LETRAS[o.q.r];
      if (o.st === "ok") return "✓ Você acertou";
      return `✗ Você marcou ${LETRAS[this.respostas[o.idx]]}, a certa é a ${LETRAS[o.q.r]}`;
    },
    subir() { window.scrollTo({ top: 0 }); },

    /* ---------- fluxo da prova ---------- */
    iniciar() {
      this.ordem = sortearQuestoes(this.qtdEscolhida);
      this.respostas = {};
      this.marcadas = {};
      this.pos = 0;
      this.esgotou = false;
      this.confirmando = false;
      this.filtro = "todas";
      this.inicio = this.agora = Date.now();
      this.fase = "prova";
      clearInterval(this._timer);
      this._timer = setInterval(() => this.tick(), 1000);
      this.subir();
    },
    tick() {
      this.agora = Date.now();
      if (this.restanteMs <= 0) this.finalizar(true);
    },
    pedirFim() {
      if (!this.faltam) this.finalizar(false);
      else this.confirmando = true;
    },
    finalizar(porTempo = false) {
      if (this.fase !== "prova") return;
      clearInterval(this._timer);
      this.agora = Date.now();
      this.usadoMs = Math.min(this.agora - this.inicio, DURACAO_MS);
      this.esgotou = porTempo;
      this.confirmando = false;
      this.fase = "resultado";
      this.subir();
    },
    novaProva() {
      this.fase = "inicio";
      this.subir();
    },

    /* ---------- navegação e respostas ---------- */
    irPara(p) { this.pos = p; this.subir(); },
    ir(d) { this.pos = Math.min(this.total - 1, Math.max(0, this.pos + d)); this.subir(); },
    escolher(i) {
      if (this.fase !== "prova") return;
      // clicar de novo na mesma alternativa limpa a resposta
      if (this.respostas[this.idx] === i) delete this.respostas[this.idx];
      else this.respostas[this.idx] = i;
    },
    marcar() {
      if (this.marcadas[this.idx]) delete this.marcadas[this.idx];
      else this.marcadas[this.idx] = true;
    },
    verQuestao(p) {
      this.filtro = "todas";
      this.$nextTick(() => {
        const el = document.getElementById("gab-" + p);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    },
    atalho(e) {
      if (this.fase !== "prova" || this.confirmando) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (k === "arrowright") this.ir(1);
      else if (k === "arrowleft") this.ir(-1);
      else if (k === "m") this.marcar();
      else if (k.length === 1 && "abcde".includes(k)) this.escolher("abcde".indexOf(k));
    }
  }));
});
