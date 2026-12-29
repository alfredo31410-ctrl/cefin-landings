const pending = "cefin:resico:439:pending";
const prefix = "cefin:resico:439:attempt:";
const ttl = 5 * 60 * 1000;

function cancelAttempt() {
  try {
    const id = sessionStorage.getItem(pending);
    sessionStorage.removeItem(pending);
    if (id) localStorage.removeItem(prefix + id);
  } catch {
    // Storage restrictions must never interrupt registration.
  }
}

export function watchRegistration(root: Element) {
  cancelAttempt();
  const button = "#_form_439_submit";
  function submitted(event: Event) {
    cancelAttempt();
    // ActiveCampaign disables the button only after its own validation passes.
    if (!(event.target instanceof HTMLFormElement) ||
        !event.target.querySelector(button + ".processing:disabled")) return;
    try {
      const id = crypto.randomUUID();
      sessionStorage.setItem(pending, id);
      localStorage.setItem(prefix + id, String(Date.now()));
    } catch {
      cancelAttempt();
    }
  }
  const observer = new MutationObserver(() => {
    if (root.querySelector("._form_error, ._has_error") ||
        root.querySelector(button + ":enabled")) cancelAttempt();
  });
  observer.observe(root, { subtree: true, childList: true, attributes: true,
    attributeFilter: ["disabled", "class"] });
  root.addEventListener("submit", submitted);
  return () => {
    observer.disconnect();
    root.removeEventListener("submit", submitted);
    cancelAttempt();
  };
}

export function consumeRegistration(send: (id: string) => void) {
  try {
    const id = sessionStorage.getItem(pending);
    if (!id) return;
    sessionStorage.removeItem(pending);
    const key = prefix + id;
    const claim = () => {
      try {
        const created = Number(localStorage.getItem(key));
        localStorage.removeItem(key);
        const age = Date.now() - created;
        if (!created || age < 0 || age > ttl || !document.referrer) return;
        const source = new URL(document.referrer);
        if (source.origin !== location.origin ||
            source.pathname.replace(/\/$/, "") !== "/landings/resico-personas-fisicas") return;
        send(id);
      } catch {
        // If the attempt cannot be verified, skip the conversion.
      }
    };
    if (navigator.locks) {
      void navigator.locks.request(key, claim).catch(() => {});
    } else {
      claim();
    }
  } catch {
    // The WhatsApp link remains available even when storage is blocked.
  }
}
