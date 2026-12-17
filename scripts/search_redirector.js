// ==UserScript==
// @name         Search Redirector
// @namespace    http://tampermonkey.net/
// @version      1.1.3
// @description  Redirects Google searches to brave 
// @author       nottrue
// @match        *://www.google.com/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get('q');

    let targetUrl = "https://search.brave.com/search"; // brave is my favorite search engine

    if (searchQuery) {
        try { window.stop() } // stop the page from loading 
        catch (error) { console.error("an error occurred: " + error); }
        targetUrl += `?q=${encodeURIComponent(searchQuery)}`;
    }
    window.location.replace(targetUrl);
})();