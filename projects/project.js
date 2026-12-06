// Click any figure image to see it larger. Esc, a click, or the back gesture closes it.
(function () {
  var dlg = document.createElement("dialog");
  dlg.className = "lightbox";
  dlg.innerHTML = '<img alt=""><p></p>';
  document.body.appendChild(dlg);
  var big = dlg.querySelector("img");
  var cap = dlg.querySelector("p");

  document.addEventListener("click", function (e) {
    var img = e.target.closest("figure img");
    if (!img || typeof dlg.showModal !== "function") return;
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    var fc = img.closest("figure").querySelector("figcaption");
    cap.textContent = fc ? fc.textContent : "";
    dlg.showModal();
  });
  dlg.addEventListener("click", function () { dlg.close(); });
})();
