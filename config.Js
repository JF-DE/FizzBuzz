//Recuperations des champs importants(Zone de text , button d'envoie et Zone de resultat)
const input   = document.getElementById('zntext');
const btn     = document.getElementById('verify');
const box     = document.getElementById('resultat');

//Creation d'une fonction de verification
function verify(){
      const reponse = input.value.trim();//Verifie  que l'utilisateur n'a pas entrer des valeur avec des espaces
            if (reponse === "") {
            reset(); 
            return;
            }
      const nombre = parseInt(reponse, 10);//Conversion d'une chaine de caractere en base 10
      if (isNaN(nombre)) { //ici on verifie le type de variable que l'utilisateur a entrer
            reset(); 
            return; 
      }

      box.className = 'resultat';//On specifie le nom de la class de la balise qu'on souhaite impacter
      void box.offsetWidth;// Petite pause pour relancer l'animation même si même résultat

    if (nombre % 15 === 0) {
        box.classList.add('fizzbuzz');
        box.innerHTML = `
          <div class="result-word">FIZZBUZZ</div>
          <div class="result-sub">${nombre} est un multiple de 15</div>
        `;
      } else if (nombre % 10 === 0) {
        box.classList.add('buzz');
        box.innerHTML = `
          <div class="result-word">BUZZ</div>
          <div class="result-sub">${nombre} est un multiple de 10</div>
        `;
      } else if (nombre % 5 === 0) {
        box.classList.add('fizz');
        box.innerHTML = `
          <div class="result-word">FIZZ</div>
          <div class="result-sub">${nombre} est un multiple de 5</div>
        `;
      } else {
        box.innerHTML = `
          <div class="result-number">${nombre}</div>
          <div class="result-sub">Aucun multiple trouvé</div>
        `;
      }
}
function reset() {
      box.className = 'resultat';
      box.innerHTML = '<span class="placeholder-text">↑ Entrez un nombre et appuyez sur GO</span>';
}


    btn.addEventListener('click', verify);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') verify(); });