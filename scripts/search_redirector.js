// ==UserScript==
// @name         Search Redirector
// @namespace    https://github.com/nottruee/nottruee-s-wBlock-Blocklist
// @version      1.1.8
// @description  Redirects Google searches to brave 
// @author       nottrue
// @match        *://*/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

function addSetting() {
    const target=document.querySelector("#settings-contextmenu")?.querySelector(".card");
    const ID = "redirector-setting";

    if (!target || target.querySelector(`#${ID}`)) return;
    const template = target.querySelector("section");
    if (!template) return;

    const cls = (sel, fallback) => template.querySelector(sel)?.className?.trim() || fallback;

    const row = document.createElement("section");
    row.id = ID;
    row.className = template.className;
    row.innerHTML = `  <div class="${cls(".info", "info")}">
    <div class="${cls(".text", "text")}">
      <h3 class="${cls("h3", "")}">Redirector</h3>
    </div>
  </div>
  <div class="${cls(".control", "control")}">
    <label><input type="checkbox"></label>
  </div>`;
  target.appendChild(row);
}
(function() {
    'use strict';

    var hostname = window.location.hostname;

    if (hostname === "www.google.com") { // check for hostname for later

    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get('q');

    let targetUrl = "https://search.brave.com/search"; // brave is my favorite search engine

    if (searchQuery) {
        try { window.stop() } // stop the page from loading 
        catch (error) { console.error("an error occurred: " + error); }
        targetUrl += `?q=${encodeURIComponent(searchQuery)}`;
    }
    window.location.replace(targetUrl);
}
else {
    if (hostname === "search.brave.com") { //ywah
        const observer = new MutationObserver(addSetting);
        observer.observe(document.body, { childList: true, subtree: true });
        addSetting();
    }
}
})();