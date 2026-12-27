// Landing page interactions. First-party only: no network, no tracking,
// no real keys — the demos illustrate the 2-of-3 rule and policy checks.
(function () {
  "use strict";

  // Copy Muse invite code.
  var btn = document.getElementById("copy-invite");
  var status = document.getElementById("copy-status");
  var code = document.getElementById("invite-code");
  if (btn && code) {
    btn.addEventListener("click", function () {
      var text = code.textContent.trim();
      function done(ok) {
        if (status) status.textContent = ok ? "Copied: " + text : "Copy failed — code is " + text;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
      } else {
        done(false);
      }
    });
  }

  // Signing demo: any two of You / Agent / Recovery can spend; one never can.
  var toggles = document.querySelectorAll("#signing-demo .toggle");
  var signResult = document.getElementById("signing-result");
  if (toggles.length && signResult) {
    var updateSigning = function () {
      var chosen = [];
      toggles.forEach(function (t) {
        if (t.getAttribute("aria-pressed") === "true") chosen.push(t.dataset.signer);
      });
      var n = chosen.length;
      signResult.className = "demo-result";
      if (n >= 2) {
        signResult.classList.add("ok");
        signResult.textContent = n + " signatures — spend can proceed" +
          (chosen.indexOf("agent") === -1 ? " (exit path: you + recovery, no agent needed)." : ".");
      } else if (n === 1 && chosen[0] === "agent") {
        signResult.classList.add("bad");
        signResult.textContent = "Agent alone: 1 of 2 signatures — spend is impossible. That's the point.";
      } else if (n === 1) {
        signResult.classList.add("warn");
        signResult.textContent = "1 of 2 signatures — one more key needed. No single key can spend.";
      } else {
        signResult.textContent = "0 of 2 signatures — nothing can move yet.";
      }
    };
    toggles.forEach(function (t) {
      t.addEventListener("click", function () {
        t.setAttribute("aria-pressed", t.getAttribute("aria-pressed") === "true" ? "false" : "true");
        updateSigning();
      });
    });
    updateSigning();
  }

  // Policy simulator: illustrative cap / allowlist / expiry checks.
  var amount = document.getElementById("sim-amount");
  var recipient = document.getElementById("sim-recipient");
  var expired = document.getElementById("sim-expired");
  var simResult = document.getElementById("sim-result");
  if (amount && recipient && expired && simResult) {
    var CAP = 0.01;
    var updateSim = function () {
      var value = parseFloat(amount.value);
      simResult.className = "demo-result";
      if (expired.checked) {
        simResult.classList.add("bad");
        simResult.textContent = "✋ Refused — co-signing permission has expired. Renew it to continue.";
      } else if (isNaN(value) || value <= 0) {
        simResult.classList.add("warn");
        simResult.textContent = "Enter an amount above zero.";
      } else if (value > CAP) {
        simResult.classList.add("bad");
        simResult.textContent = "✋ Refused — " + value.toFixed(3) + " BTC is over the 0.010 BTC cap.";
      } else if (recipient.value !== "allowed") {
        simResult.classList.add("bad");
        simResult.textContent = "✋ Refused — recipient is not on your allowlist.";
      } else {
        simResult.classList.add("ok");
        simResult.textContent = "✓ Within policy — agent may co-sign after you approve the summary.";
      }
    };
    [amount, recipient, expired].forEach(function (el) {
      el.addEventListener("input", updateSim);
      el.addEventListener("change", updateSim);
    });
    updateSim();
  }

  // Signer phone preview (demo only — signs nothing).
  var phoneStatus = document.getElementById("phone-status");
  var approve = document.getElementById("phone-approve");
  var reject = document.getElementById("phone-reject");
  if (phoneStatus && approve && reject) {
    approve.addEventListener("click", function () {
      phoneStatus.className = "demo-result ok";
      phoneStatus.textContent = "✓ Approved in demo. In the real signer, this is where your key signs.";
    });
    reject.addEventListener("click", function () {
      phoneStatus.className = "demo-result bad";
      phoneStatus.textContent = "✋ Rejected. Nothing is signed, nothing moves.";
    });
  }
})();
