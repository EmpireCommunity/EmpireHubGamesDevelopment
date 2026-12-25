// Cria o window.EmpireBridge na página de teste, como o hub cria no jogo publicado. Não altere.
(() => {
  "use strict";
  let port = null;
  let receive = null;
  const inbox = [];
  const outbox = [];
  const send = (json) => (port ? port.postMessage(json) : outbox.push(json));

  window.EmpireBridge = Object.freeze({
    subscribe(callback) {
      receive = callback;
      inbox.splice(0).forEach(callback);
    },
    send,
  });

  // A página de teste entrega uma única porta; daí em diante só se fala por ela.
  function accept(event) {
    if (port || event.source !== window.parent || !event.ports[0]) return;
    window.removeEventListener("message", accept);
    port = event.ports[0];
    port.onmessage = (message) => (receive ? receive(message.data) : inbox.push(message.data));
    outbox.splice(0).forEach((json) => port.postMessage(json));
  }
  window.addEventListener("message", accept);

  // Erros do jogo aparecem no registro da página de teste.
  const report = (text) => send(JSON.stringify({ v: 1, type: "error", message: String(text).slice(0, 200) }));
  window.addEventListener("error", (event) => report(event.message));
  window.addEventListener("unhandledrejection", (event) => report(event.reason));
})();
