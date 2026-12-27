// Signer shell: intentionally inert. No key handling, no storage, no network.
// Real signer logic arrives with the MVP (docs/build.md §13) and its tests.
(function () {
  "use strict";
  // Defence in depth: keep every action disabled in this preview shell,
  // even if markup changes.
  document.querySelectorAll("button, input, textarea").forEach(function (el) {
    el.disabled = true;
  });
})();
