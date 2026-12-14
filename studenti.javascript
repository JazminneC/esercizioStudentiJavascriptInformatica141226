<button onclick="caricaStudenti()">Carica studenti</button>
<ul id="listaStudenti"></ul>

<script>
  function caricaStudenti() {
    fetch("studenti.json")
      .then(leggiJson)
      .then(mostraStudenti);
  }

  function leggiJson(risposta) {
    return risposta.json();
  }

  function mostraStudenti(dati) {
    const lista = document.getElementById("listaStudenti");
    lista.innerHTML = ""; // svuota la lista prima di riempirla

    const nomi = dati.studenti;

    for (let i = 0; i < nomi.length; i++) {
      const elemento = document.createElement("li");
      elemento.textContent = nomi[i];
      lista.appendChild(elemento);
    }
  }
</script>
