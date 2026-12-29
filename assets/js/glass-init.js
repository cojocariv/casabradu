/* Liquid Glass (millkivey, MIT): marcheaza butoanele ca sticla.
   Fara JavaScript sau fara biblioteca, butoanele raman cele obisnuite. */
(function () {
    'use strict';
    if (!window.LiquidGlass) { return; }
    var sel = '.btn, .wa-chat-toggle, .nav-toggle';
    document.querySelectorAll(sel).forEach(function (el) {
        if (!el.hasAttribute('data-glass')) { el.setAttribute('data-glass', 'button'); }
    });
})();
