import React, { useState } from "react"; // importer useState, hook qui permet de gérer un état
										 // dans un composant fonctionnel

//créer un composant fonctionnel nommé Bouton
function Bouton() {
  
  // Déclaration de l’état
  const [afficher, setAfficher] = useState(false); // afficher : valeur de l'état (booléen)
												   // setAfficher : fonction pour modifier cet état
												   // useState(false) : état initial est "false" (donc rien n'est affiché au départ)
  function displayMessage() {  // Fonction pour changer l’état
    setAfficher(!afficher); // Inverse la valeur de afficher : 
							// Si afficher = false alors devient true
							// Si afficher = true alors devient false
  }

  return (
    <div>
      {afficher && <div>Vous êtes connecté !</div>} 
      {/*Message ne s'affiche que si "afficher" vaut "true"*/}
      <button onClick={displayMessage}>
        {afficher ? "Cacher" : "Afficher"} {/*Si (afficher=true) alors afficher le bouton "Cacher" 
                                              Sinon afficher le bonton "Afficher"*/}
      </button>
    </div>
  );
}

export default Bouton;