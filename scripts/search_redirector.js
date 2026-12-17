// ==UserScript==
// @name         Search Redirector
// @namespace    https://github.com/nottruee/nottruee-s-wBlock-Blocklist
// @version      1.1.4
// @description  Redirects Google searches to brave 
// @author       nottrue
// @match        *://*/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    if (window.location.hostname.contains("www.google.com")) { // check for hostname for later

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
})();