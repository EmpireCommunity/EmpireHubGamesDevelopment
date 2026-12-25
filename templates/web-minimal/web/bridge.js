// Ponte para a página de desenvolvimento. Não altere: o jogo usa só window.EmpireBridge.
(() => {
  "use strict";

  // Cria a ponte por postMessage quando estiver em iframe com sandbox (sem allow-same-origin).
  // Em testes diretos (sem sandbox), o host pode injetar window.EmpireBridge antes deste script.
  if (!window.EmpireBridge) {
    let listener = null;
    const queue = [];
    window.addEventListener("message", (event) => {
      if (event.source !== window.parent || typeof event.data !== "string") return;
      if (listener) listener(event.data);
      else queue.push(event.data);
    });
    window.EmpireBridge = {
      subscribe(receive) {
        listener = receive;
        queue.splice(0).forEach(receive);
      },
      send(json) {
        window.parent.postMessage(json, "*");
      },
    };
  }
})();
