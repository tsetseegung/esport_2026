(function () {
  const i = Number(document.body.dataset.player) - 1, all = window.EVENT.players, p = all[i];
  buildCertificate(document.getElementById("certificate"), p, "../assets/");
  document.title = "Certificate of Achievement - " + p.name; // also the suggested PDF file name
  const bar = document.getElementById("toolbar");
  const link = (href, label) => {
    const a = document.createElement("a");
    a.className = "btn"; a.href = href; a.textContent = label; bar.append(a);
  };
  const save = document.createElement("button");
  save.className = "btn btn-main"; save.textContent = "Print or save as PDF"; save.onclick = () => window.print();
  bar.append(save);
  link("../" + all[(i + 1) % all.length].page, "Next player");
  link("../index.html", "Back to the team");
})();
