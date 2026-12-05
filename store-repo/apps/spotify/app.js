/* Website shortcut. All it does is ask Webdroid to open an https link in the browser.
   Webdroid only forwards the request because manifest.json declares the "openUrl" permission. */
(function () {
    'use strict';
    var HOME = "https://open.spotify.com/";
    var SEARCH = "https://open.spotify.com/search/";
    var note = document.getElementById('note');
    function open(url) {
        if (window.Webdroid && Webdroid.openUrl) Webdroid.openUrl(url);
        else window.open(url, '_blank', 'noopener');          // plain-browser fallback when run outside Webdroid
    }
    document.getElementById('open').addEventListener('click', function () { open(HOME); });
    if (SEARCH) {
        var form = document.getElementById('search');
        form.style.display = 'flex';
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var q = document.getElementById('q').value.trim();
            if (!q) { note.textContent = 'Type something to search for.'; return; }
            open(SEARCH + encodeURIComponent(q));
        });
    }
})();
