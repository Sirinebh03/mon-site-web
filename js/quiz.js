// Fonction pour corriger le quiz
function corrigerQuiz() {
    // Les bonnes réponses
    var reponses = {
        q1: "a",  // HTML = Hyper Text Markup Language
        q2: "b",  // Balise <p>
        q3: "a",  // CSS = Cascading Style Sheets
        q4: "a",  // var nomVariable;
        q5: "b",  // color
        q6: "a",  // <nav>
        q7: "a",  // alert("message");
        q8: "b",  // border-radius
        q9: "a",  // for
        q10: "a"  // document.getElementById("id")
    };
    
    var score = 0;
    var nbQuestions = 10;
    var detailsReponses = "";
    
    // Parcourir toutes les questions
    for (var i = 1; i <= nbQuestions; i++) {
        var questionName = "q" + i;
        var reponseUtilisateur = "";
        
        // Récupérer la réponse de l'utilisateur
        var radios = document.quizForm[questionName];
        
        for (var j = 0; j < radios.length; j++) {
            if (radios[j].checked) {
                reponseUtilisateur = radios[j].value;
                break;
            }
        }
        
        // Vérifier si la réponse est correcte
        if (reponseUtilisateur === reponses[questionName]) {
            score++;
            detailsReponses += "<p><strong>Question " + i + " :</strong> <span style='color: green;'>Correct ✓</span></p>";
        } else {
            if (reponseUtilisateur === "") {
                detailsReponses += "<p><strong>Question " + i + " :</strong> <span style='color: orange;'>Non répondue</span> (Bonne réponse : " + reponses[questionName].toUpperCase() + ")</p>";
            } else {
                detailsReponses += "<p><strong>Question " + i + " :</strong> <span style='color: red;'>Incorrect ✗</span> (Bonne réponse : " + reponses[questionName].toUpperCase() + ")</p>";
            }
        }
    }
    
    // Calculer le pourcentage
    var pourcentage = (score / nbQuestions) * 100;
    
    // Afficher le résultat
    var resultatDiv = document.getElementById("resultat");
    var message = "<h2>Résultat du Quiz</h2>";
    message += "<p><strong>Score : " + score + " / " + nbQuestions + " (" + pourcentage + "%)</strong></p>";
    
    // Message personnalisé selon le score
    if (pourcentage >= 80) {
        message += "<p style='color: green; font-size: 1.2em;'>Excellent ! Vous maîtrisez bien le sujet ! 🎉</p>";
        resultatDiv.className = "success";
    } else if (pourcentage >= 60) {
        message += "<p style='color: orange; font-size: 1.2em;'>Bien ! Mais vous pouvez encore progresser. 👍</p>";
        resultatDiv.className = "warning";
    } else {
        message += "<p style='color: red; font-size: 1.2em;'>Il faut réviser davantage ! 📚</p>";
        resultatDiv.className = "danger";
    }
    
    message += "<hr>";
    message += "<h3>Détails des réponses :</h3>";
    message += detailsReponses;
    
    resultatDiv.innerHTML = message;
    
    // Faire défiler vers les résultats
    resultatDiv.scrollIntoView({ behavior: 'smooth' });
}