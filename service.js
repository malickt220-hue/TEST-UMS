// ==========================================
// UMS AFRICA GROUP
// ESPACE PHARMACIE — PAGE SERVICE
// SIMULATION TEMPORAIRE
// ==========================================


// ==========================================
// 1. ÉLÉMENTS HTML
// ==========================================

const scanner = document.getElementById("reader");
const boutonScanner = document.getElementById("scan");

const matricule = document.getElementById("mat");
const boutonRecherche = document.getElementById("go");

const messageErreur = document.getElementById("err");
const messageScanner = document.getElementById("vmsg");

const espaceAssure = document.getElementById("adh");
const espaceOrdonnances = document.getElementById("cord");
const espaceDetail = document.getElementById("detailOrdonnance");

const listeOrdonnances = document.getElementById("ords");
const pagination = document.getElementById("pager");
const compteurOrdonnances = document.getElementById("ocnt");

const numeroBSDetail = document.getElementById("detailNumeroBS");
const listeMedicaments = document.getElementById("medicaments");
const paginationMedicaments = document.getElementById("pagerMedicaments");
const compteurMedicaments = document.getElementById("compteurMedicaments");


// ==========================================
// 2. DONNÉES FICTIVES
// ==========================================

const assuresDemo = {

    "62026001": {
        matricule: "62026001",
        police: "UMS-2026-001",
        nom: "Mamadou Diallo",
        naissance: "15/04/1988",
        sexe: "Masculin",

        ordonnances: [

            {
                bs: "BS-2026-001",
                date: "02/12/2026",
                ordonnanceur: "Dr. Camara",

                medicaments: [

                    {
                        nom: "Paracétamol 500 mg",
                        posologie: "1 comprimé matin et soir",
                        duree: "5 jours",
                        quantitePrescrite: 10,
                        quantiteDelivree: 0,
                        prixUnitaire: 2500
                    },

                    {
                        nom: "Vitamine C 500 mg",
                        posologie: "1 comprimé par jour",
                        duree: "10 jours",
                        quantitePrescrite: 10,
                        quantiteDelivree: 0,
                        prixUnitaire: 1500
                    }

                ]
            },

            {
                bs: "BS-2026-002",
                date: "03/12/2026",
                ordonnanceur: "Dr. Barry",

                medicaments: [

                    {
                        nom: "Amoxicilline 500 mg",
                        posologie: "1 gélule matin, midi et soir",
                        duree: "7 jours",
                        quantitePrescrite: 21,
                        quantiteDelivree: 0,
                        prixUnitaire: 3000
                    }

                ]
            },

            {
                bs: "BS-2026-003",
                date: "03/12/2026",
                ordonnanceur: "Dr. Diallo",

                medicaments: [

                    {
                        nom: "Ibuprofène 200 mg",
                        posologie: "1 comprimé après le repas",
                        duree: "3 jours",
                        quantitePrescrite: 9,
                        quantiteDelivree: 0,
                        prixUnitaire: 2000
                    }

                ]
            },

            {
                bs: "BS-2026-004",
                date: "04/12/2026",
                ordonnanceur: "Dr. Camara",

                medicaments: [

                    {
                        nom: "Médicament de démonstration",
                        posologie: "Selon prescription",
                        duree: "5 jours",
                        quantitePrescrite: 5,
                        quantiteDelivree: 0,
                        prixUnitaire: 3000
                    }

                ]
            },

            {
                bs: "BS-2026-005",
                date: "04/12/2026",
                ordonnanceur: "Dr. Barry",
                medicaments: []
            },

            {
                bs: "BS-2026-006",
                date: "05/12/2026",
                ordonnanceur: "Dr. Diallo",
                medicaments: []
            },

            {
                bs: "BS-2026-007",
                date: "05/12/2026",
                ordonnanceur: "Dr. Camara",
                medicaments: []
            }

        ]
    },

    "62026002": {
        matricule: "62026002",
        police: "UMS-2026-002",
        nom: "Aissatou Bah",
        naissance: "22/09/1995",
        sexe: "Féminin",
        ordonnances: []
    }

};


// ==========================================
// 3. CATALOGUE DE MÉDICAMENTS DE DÉMONSTRATION
// ==========================================

// Catalogue temporaire pour tester l'interface.
// Il ne constitue pas une liste de substitutions médicalement validées.

const catalogueMedicamentsDemo = [

    "Paracétamol 500 mg",
    "Amoxicilline 500 mg",
    "Ibuprofène 200 mg",
    "Métronidazole 500 mg",
    "Ciprofloxacine 500 mg",
    "Vitamine C 500 mg",
    "Spasfon 80 mg",
    "Oméprazole 20 mg"

];


// ==========================================
// 4. CONFIGURATION
// ==========================================

const lignesParPage = 5;
const medicamentsParPage = 5;

let lecteurQR = null;
let scannerActif = false;
let traitementEnCours = false;

let ordonnancesActuelles = [];
let pageActuelle = 1;

let medicamentsActuels = [];
let pageMedicamentsActuelle = 1;

let medicamentEnEdition = null;


// ==========================================
// 5. ICÔNES SVG
// ==========================================

const iconeOeil = `
<svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/>
    <circle cx="12" cy="12" r="3"/>
</svg>
`;

const iconeCrayon = `
<svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="m16 4 4 4"/>
    <path d="M4 20l4.5-1 11-11a2.8 2.8 0 0 0-4-4l-11 11L4 20Z"/>
</svg>
`;


// ==========================================
// 6. STYLES DE LA PAGE
// ==========================================

function installerStyles() {

    let style = document.getElementById(
        "service-interactions-style"
    );

    if (!style) {

        style = document.createElement("style");
        style.id = "service-interactions-style";

        document.head.appendChild(style);

    }

    style.textContent = `

        /* ==================================
           BOUTONS DU TABLEAU
        ================================== */

        .btn-voir,
        .btn-editer {

            display: inline-flex;
            align-items: center;
            justify-content: center;

            width: 36px;
            height: 34px;

            border: 1px solid #E3E6E8;
            border-radius: 6px;

            background: #FFFFFF;
            color: #A61B29;

            cursor: pointer;
            transition: .2s;

        }

        .btn-voir:hover,
        .btn-editer:hover {

            background: #FCEDEF;
            border-color: #A61B29;

        }

        .btn-voir svg,
        .btn-editer svg {

            width: 17px;
            height: 17px;

            fill: none;
            stroke: currentColor;
            stroke-width: 1.8;

            stroke-linecap: round;
            stroke-linejoin: round;

        }


        /* ==================================
           ARRIÈRE-PLAN DE LA FENÊTRE
        ================================== */

        .edition-overlay {

            position: fixed;
            inset: 0;

            z-index: 9999;

            display: flex;
            align-items: center;
            justify-content: center;

            padding: 16px;

            background: rgba(20, 25, 30, .58);

            overflow-y: auto;

        }

        .edition-overlay[hidden] {
            display: none;
        }


        /* ==================================
           FENÊTRE PRINCIPALE
        ================================== */

        .edition-modal {

            width: 100%;
            max-width: 560px;

            max-height: calc(100dvh - 32px);

            display: flex;
            flex-direction: column;

            background: #FFFFFF;

            border-radius: 8px;

            overflow: hidden;
            overflow-y: auto;

            box-shadow: 0 15px 45px rgba(0,0,0,.2);

        }


        /* ==================================
           EN-TÊTE NOIR ET FILET ROUGE
        ================================== */

        .edition-header {

            display: flex;
            align-items: center;
            justify-content: space-between;

            gap: 15px;

            padding: 14px 18px;

            background: #20252B;
            color: #FFFFFF;

            border-bottom: 4px solid #A61B29;

        }

        .edition-header h3 {

            margin: 0;

            color: #FFFFFF;

            font-size: 16px;
            font-weight: 700;
            line-height: 1.4;

        }

        .edition-fermer {

            flex-shrink: 0;

            width: 32px;
            height: 32px;

            display: flex;
            align-items: center;
            justify-content: center;

            border: none;
            border-radius: 5px;

            background: transparent;
            color: #FFFFFF;

            font-size: 25px;
            line-height: 1;

            cursor: pointer;

        }

        .edition-fermer:hover {
            background: rgba(255,255,255,.12);
        }


        /* ==================================
           CONTENU
        ================================== */

        .edition-body {
            padding: 18px;
        }


        /* ==================================
           SUBSTITUTION
        ================================== */

        .edition-substitution {
            margin-bottom: 17px;
        }

        .edition-substitution label {

            display: block;

            margin-bottom: 7px;

            color: #343A40;

            font-size: 13px;
            font-weight: 600;

        }

        .edition-substitution select {

            width: 100%;
            min-height: 42px;

            padding: 9px 11px;

            border: 1px solid #D5DADD;
            border-radius: 6px;

            background: #FFFFFF;
            color: #343A40;

            font-size: 13px;

            box-sizing: border-box;

        }

        .edition-substitution select:focus {

            outline: none;

            border-color: #A61B29;

            box-shadow: 0 0 0 3px rgba(166,27,41,.10);

        }


        /* ==================================
           INFORMATIONS DE PRESCRIPTION
        ================================== */

        .edition-infos {

            display: grid;

            grid-template-columns: repeat(3, minmax(0, 1fr));

            gap: 9px;

            margin-bottom: 17px;

        }

        .edition-info {

            min-width: 0;

            padding: 10px;

            background: #F8F9FA;

            border: 1px solid #E3E6E8;
            border-radius: 6px;

        }

        .edition-info span {

            display: block;

            margin-bottom: 5px;

            color: #6B7280;

            font-size: 11px;

        }

        .edition-info strong {

            display: block;

            color: #343A40;

            font-size: 12px;
            line-height: 1.5;

            overflow-wrap: anywhere;

        }


        /* ==================================
           CHAMPS DE SAISIE
        ================================== */

        .edition-champs {

            display: grid;

            grid-template-columns: 1fr 1fr;

            gap: 12px;

        }

        .edition-champ label {

            display: block;

            margin-bottom: 6px;

            color: #343A40;

            font-size: 12px;
            font-weight: 600;

        }

        .edition-champ input {

            width: 100%;
            min-height: 42px;

            padding: 9px 11px;

            box-sizing: border-box;

            border: 1px solid #D5DADD;
            border-radius: 6px;

            background: #FFFFFF;

            color: #343A40;

            font-size: 14px;

        }

        .edition-champ input:focus {

            outline: none;

            border-color: #A61B29;

            box-shadow: 0 0 0 3px rgba(166,27,41,.10);

        }


        /* ==================================
           MESSAGE D'ERREUR
        ================================== */

        .edition-erreur {

            display: none;

            margin: 13px 0 0;

            padding: 10px 12px;

            color: #A61B29;
            background: #FCEBED;

            border-radius: 6px;

            font-size: 12px;
            line-height: 1.5;

        }


        /* ==================================
           PIED DE FENÊTRE
        ================================== */

        .edition-actions {

            display: flex;
            justify-content: flex-end;

            gap: 9px;

            padding: 13px 18px;

            border-top: 1px solid #E3E6E8;

            background: #FFFFFF;

        }

        .edition-actions button {

            min-height: 39px;

            padding: 9px 17px;

            border-radius: 6px;

            font-size: 12px;
            font-weight: 600;

            cursor: pointer;

        }

        .edition-annuler {

            border: 1px solid #D5DADD;

            background: #FFFFFF;
            color: #343A40;

        }

        .edition-annuler:hover {
            background: #F6F7F8;
        }

        .edition-valider {

            border: 1px solid #A61B29;

            background: #A61B29;
            color: #FFFFFF;

        }

        .edition-valider:hover {
            background: #861522;
        }


        /* ==================================
           RESPONSIVE
        ================================== */

        @media (max-width: 600px) {

            .edition-overlay {
                padding: 12px;
            }

            .edition-modal {

                max-height: calc(100dvh - 24px);

                border-radius: 8px;

            }

            .edition-header {
                padding: 12px 15px;
            }

            .edition-header h3 {
                font-size: 15px;
            }

            .edition-body {
                padding: 15px;
            }

            .edition-infos {
                grid-template-columns: 1fr;
                gap: 8px;
            }

            .edition-info {
                padding: 9px 10px;
            }

            .edition-champs {
                grid-template-columns: 1fr;
                gap: 12px;
            }

            .edition-actions {

                flex-direction: column-reverse;

                padding: 12px 15px;

            }

            .edition-actions button {
                width: 100%;
            }

        }

    `;

}


// ==========================================
// 7. MESSAGES
// ==========================================

function afficherErreur(message) {

    if (!messageErreur) return;

    messageErreur.textContent = message;
    messageErreur.hidden = false;

}

function masquerErreur() {

    if (!messageErreur) return;

    messageErreur.textContent = "";
    messageErreur.hidden = true;

}

function afficherMessageScanner(message) {

    if (!messageScanner) return;

    messageScanner.textContent = message;

}

function masquerMessageScanner() {

    if (!messageScanner) return;

    messageScanner.textContent = "";

}


// ==========================================
// 8. FENÊTRE DE MODIFICATION
// ==========================================

function creerFenetreEdition() {

    if (document.getElementById("editionOverlay")) {
        return;
    }

    const overlay = document.createElement("div");

    overlay.id = "editionOverlay";
    overlay.className = "edition-overlay";
    overlay.hidden = true;
overlay.style.display = "none";

    overlay.innerHTML = `

        <div class="edition-modal"
             role="dialog"
             aria-modal="true"
             aria-labelledby="editionTitre">

            <div class="edition-header">

                <h3 id="editionTitre"></h3>

                <button type="button"
                        class="edition-fermer"
                        id="fermerEdition"
                        aria-label="Fermer">
                    &times;
                </button>

            </div>

            <div class="edition-body">

                <div class="edition-substitution">

                    <label for="editionSubstitution">
                        Substituer Médicament ?
                    </label>

                    <select id="editionSubstitution">

                        <option value="">
                            Conserver le médicament prescrit
                        </option>

                    </select>

                </div>

                <div class="edition-infos">

                    <div class="edition-info">

                        <span>Posologie :</span>

                        <strong id="editionPosologie"></strong>

                    </div>

                    <div class="edition-info">

                        <span>Durée du traitement :</span>

                        <strong id="editionDuree"></strong>

                    </div>

                    <div class="edition-info">

                        <span>Quantité nécessaire :</span>

                        <strong id="editionQuantitePrescrite"></strong>

                    </div>

                </div>

                <div class="edition-champs">

                    <div class="edition-champ">

                        <label for="editionQuantite">
                            Quantité fournie
                        </label>

                        <input
                            type="number"
                            id="editionQuantite"
                            min="0"
                            step="1"
                            inputmode="numeric"
                        >

                    </div>

                    <div class="edition-champ">

                        <label for="editionPrix">
                            Prix unitaire (GNF)
                        </label>

                        <input
                            type="number"
                            id="editionPrix"
                            min="0"
                            step="1"
                            inputmode="numeric"
                        >

                    </div>

                </div>

                <p class="edition-erreur" id="editionErreur"></p>

            </div>

            <div class="edition-actions">

                <button type="button"
                        class="edition-annuler"
                        id="annulerEdition">
                    Annuler
                </button>

                <button type="button"
                        class="edition-valider"
                        id="validerEdition">
                    Valider
                </button>

            </div>

        </div>

    `;

    document.body.appendChild(overlay);

    document.getElementById("fermerEdition")
        .addEventListener("click", fermerFenetreEdition);

    document.getElementById("annulerEdition")
        .addEventListener("click", fermerFenetreEdition);

    overlay.addEventListener("click", evenement => {

        if (evenement.target === overlay) {
            fermerFenetreEdition();
        }

    });

    document.getElementById("validerEdition")
        .addEventListener("click", validerEdition);

    document.addEventListener("keydown", evenement => {

        if (
            evenement.key === "Escape" &&
            !overlay.hidden
        ) {

            fermerFenetreEdition();

        }

    });

}


// ==========================================
// 9. OUVRIR LA FENÊTRE
// ==========================================

function ouvrirFenetreEdition(medicament) {

    if (!medicament) return;

    medicamentEnEdition = medicament;

    document.getElementById("editionTitre").textContent =
        medicament.nom;

    document.getElementById("editionPosologie").textContent =
        medicament.posologie || "Non renseignée";

    document.getElementById("editionDuree").textContent =
        medicament.duree || "Non renseignée";

    document.getElementById("editionQuantitePrescrite").textContent =
        medicament.quantitePrescrite;

    const select = document.getElementById("editionSubstitution");

    const nomDelivre = medicament.nomDelivre || "";

    select.innerHTML = "";

    const optionInitiale = document.createElement("option");

    optionInitiale.value = "";
    optionInitiale.textContent =
        "Conserver le médicament prescrit";

    select.appendChild(optionInitiale);

    catalogueMedicamentsDemo.forEach(nom => {

        if (nom === medicament.nom) return;

        const option = document.createElement("option");

        option.value = nom;
        option.textContent = nom;

        select.appendChild(option);

    });

    if (
        nomDelivre &&
        !Array.from(select.options).some(
            option => option.value === nomDelivre
        )
    ) {

        const option = document.createElement("option");

        option.value = nomDelivre;
        option.textContent = nomDelivre;

        select.appendChild(option);

    }

    select.value = nomDelivre;

    document.getElementById("editionQuantite").value =
        medicament.quantiteDelivree ?? 0;

    document.getElementById("editionQuantite").max =
        medicament.quantitePrescrite;

    document.getElementById("editionPrix").value =
        medicament.prixUnitaire ?? 0;

    const erreur = document.getElementById("editionErreur");

    erreur.textContent = "";
    erreur.style.display = "none";

const overlay = document.getElementById("editionOverlay");

overlay.hidden = false;
overlay.style.display = "flex";

    document.getElementById("editionQuantite").focus();

}


// ==========================================
// 10. FERMER LA FENÊTRE
// ==========================================

function fermerFenetreEdition() {

    const overlay = document.getElementById("editionOverlay");

    if (overlay) {
        overlay.hidden = true;
        overlay.style.display = "none";
    }

    medicamentEnEdition = null;

}


// ==========================================
// 11. VALIDER LA MODIFICATION
// ==========================================

function validerEdition() {

    if (!medicamentEnEdition) return;

    const quantite =
        document.getElementById("editionQuantite").value;

    const prix =
        document.getElementById("editionPrix").value;

    const substitution =
        document.getElementById("editionSubstitution").value;

    const erreur =
        document.getElementById("editionErreur");

    const nouvelleQuantite = Number(quantite);
    const nouveauPrix = Number(prix);

    // Vérification de la quantité

    if (
        quantite === "" ||
        !Number.isInteger(nouvelleQuantite) ||
        nouvelleQuantite < 0
    ) {

        erreur.textContent =
            "Veuillez saisir une quantité entière valide.";

        erreur.style.display = "block";

        return;
    }

    if (
        nouvelleQuantite >
        Number(medicamentEnEdition.quantitePrescrite)
    ) {

        erreur.textContent =
            "La quantité délivrée ne peut pas dépasser la quantité prescrite.";

        erreur.style.display = "block";

        return;
    }

    // Vérification du prix

    if (
        prix === "" ||
        !Number.isFinite(nouveauPrix) ||
        nouveauPrix < 0
    ) {

        erreur.textContent =
            "Veuillez saisir un prix unitaire valide.";

        erreur.style.display = "block";

        return;
    }

    // Mise à jour temporaire

    medicamentEnEdition.quantiteDelivree =
        nouvelleQuantite;

    medicamentEnEdition.prixUnitaire =
        nouveauPrix;

    // Le nom prescrit reste intact.
    // Le nom délivré est stocké séparément.

    if (substitution) {

        medicamentEnEdition.nomDelivre = substitution;

    } else {

        delete medicamentEnEdition.nomDelivre;

    }

    fermerFenetreEdition();

    afficherMedicaments();

}


// ==========================================
// 12. MASQUER LES DÉTAILS
// ==========================================

function masquerDetailOrdonnance() {

    if (!espaceDetail) return;

    espaceDetail.hidden = true;

    listeMedicaments.innerHTML = "";
    paginationMedicaments.innerHTML = "";

    compteurMedicaments.textContent = "0 - 0 de 0";

    numeroBSDetail.textContent = "";

    medicamentsActuels = [];
    pageMedicamentsActuelle = 1;

}


function masquerResultats() {

    espaceAssure.hidden = true;
    espaceOrdonnances.hidden = true;

    masquerDetailOrdonnance();

    listeOrdonnances.innerHTML = "";
    pagination.innerHTML = "";

    compteurOrdonnances.textContent = "0 - 0 de 0";

    ordonnancesActuelles = [];
    pageActuelle = 1;

}


// ==========================================
// 13. SCANNER QR
// ==========================================

async function arreterScanner() {

    if (lecteurQR) {

        try {
            await lecteurQR.stop();
        } catch (erreur) {
            console.warn("Arrêt du scanner :", erreur);
        }

        try {
            lecteurQR.clear();
        } catch (erreur) {
            console.warn("Nettoyage du scanner :", erreur);
        }

        lecteurQR = null;

    }

    scannerActif = false;

    scanner.hidden = true;

    boutonScanner.disabled = false;
    boutonScanner.textContent = "Scanner";

    masquerMessageScanner();

}


async function demarrerScanner() {

    masquerErreur();
    masquerMessageScanner();

    if (scannerActif || boutonScanner.disabled) return;

    if (typeof Html5Qrcode === "undefined") {

        afficherErreur(
            "Le module de lecture QR est indisponible."
        );

        return;
    }

    try {

        boutonScanner.disabled = true;
        boutonScanner.textContent = "Activation...";

        scanner.hidden = false;

        traitementEnCours = false;

        lecteurQR = new Html5Qrcode("reader");

        await lecteurQR.start(

            { facingMode: "environment" },

            {
                fps: 10,
                qrbox: {
                    width: 250,
                    height: 250
                }
            },

            traiterCodeQR,

            () => {}

        );

        scannerActif = true;

        boutonScanner.textContent = "Caméra activée";

        afficherMessageScanner(
            "Présentez le QR code de la carte devant la caméra."
        );

    } catch (erreur) {

        console.error("Erreur du scanner :", erreur);

        await arreterScanner();

        afficherErreur(
            "Impossible d'activer la caméra. Vérifiez les autorisations du navigateur."
        );

    }

}


// ==========================================
// 14. TRAITEMENT DU QR CODE
// ==========================================

async function traiterCodeQR(texteQR) {

    if (!scannerActif || traitementEnCours) return;

    traitementEnCours = true;

    try {

        await arreterScanner();

        const numeroMatricule = String(texteQR).trim();

        if (!numeroMatricule) {

            afficherErreur(
                "Le QR code ne contient aucun matricule valide."
            );

            return;
        }

        matricule.value = numeroMatricule;

        rechercherAssure();

    } catch (erreur) {

        console.error("Erreur QR :", erreur);

        afficherErreur(
            "Une erreur est survenue pendant la lecture du QR code."
        );

    } finally {

        traitementEnCours = false;

    }

}


// ==========================================
// 15. AFFICHAGE DE L'ASSURÉ
// ==========================================

function afficherAssure(assure) {

    document.getElementById("pol").textContent =
        assure.police;

    document.getElementById("nom").textContent =
        assure.nom;

    document.getElementById("dn").textContent =
        assure.naissance;

    document.getElementById("sx").textContent =
        assure.sexe;

    const avatar = document.querySelector(
        ".avatar-placeholder span"
    );

    if (avatar) {

        avatar.textContent = assure.nom
            .split(/\s+/)
            .filter(Boolean)
            .map(mot => mot.charAt(0))
            .join("")
            .substring(0, 2)
            .toUpperCase();

    }

    espaceAssure.hidden = false;

}


// ==========================================
// 16. CRÉATION DES CELLULES
// ==========================================

function creerCellule(texte) {

    const td = document.createElement("td");

    td.textContent = texte ?? "";

    return td;

}


// ==========================================
// 17. AFFICHAGE DES ORDONNANCES
// ==========================================

function afficherOrdonnances() {

    listeOrdonnances.innerHTML = "";

    const total = ordonnancesActuelles.length;

    if (total === 0) {

        const ligne = document.createElement("tr");

        const cellule = creerCellule(
            "Aucun enregistrement disponible."
        );

        cellule.colSpan = 4;

        ligne.appendChild(cellule);

        listeOrdonnances.appendChild(ligne);

        pagination.innerHTML = "";

        compteurOrdonnances.textContent = "0 - 0 de 0";

        return;
    }

    const debut =
        (pageActuelle - 1) * lignesParPage;

    const fin = Math.min(
        debut + lignesParPage,
        total
    );

    ordonnancesActuelles
        .slice(debut, fin)
        .forEach(ordonnance => {

            const ligne = document.createElement("tr");

            ligne.appendChild(creerCellule(ordonnance.bs));

            ligne.appendChild(creerCellule(ordonnance.date));

            ligne.appendChild(
                creerCellule(ordonnance.ordonnanceur)
            );

            const celluleAction = document.createElement("td");

            const boutonVoir = document.createElement("button");

            boutonVoir.type = "button";
            boutonVoir.className = "btn-voir";
            boutonVoir.innerHTML = iconeOeil;

            boutonVoir.title = "Voir l'ordonnance";

            boutonVoir.setAttribute(
                "aria-label",
                "Voir l'ordonnance"
            );

            boutonVoir.addEventListener("click", () => {

                afficherDetailOrdonnance(ordonnance);

            });

            celluleAction.appendChild(boutonVoir);

            ligne.appendChild(celluleAction);

            listeOrdonnances.appendChild(ligne);

        });

    compteurOrdonnances.textContent =
        `${debut + 1} - ${fin} de ${total}`;

    afficherPagination();

}


// ==========================================
// 18. DÉTAIL D'UNE ORDONNANCE
// ==========================================

function afficherDetailOrdonnance(ordonnance) {

    masquerDetailOrdonnance();

    numeroBSDetail.textContent = ordonnance.bs;

    medicamentsActuels = ordonnance.medicaments || [];

    pageMedicamentsActuelle = 1;

    espaceDetail.hidden = false;

    afficherMedicaments();

    espaceDetail.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


// ==========================================
// 19. AFFICHAGE DES MÉDICAMENTS
// ==========================================

function afficherMedicaments() {

    listeMedicaments.innerHTML = "";

    const total = medicamentsActuels.length;

    if (total === 0) {

        const ligne = document.createElement("tr");

        const cellule = creerCellule(
            "Aucun médicament enregistré pour cette ordonnance."
        );

        cellule.colSpan = 7;

        ligne.appendChild(cellule);

        listeMedicaments.appendChild(ligne);

        paginationMedicaments.innerHTML = "";

        compteurMedicaments.textContent = "0 - 0 de 0";

        return;
    }

    const debut =
        (pageMedicamentsActuelle - 1) * medicamentsParPage;

    const fin = Math.min(
        debut + medicamentsParPage,
        total
    );

    medicamentsActuels
        .slice(debut, fin)
        .forEach(medicament => {

            const ligne = document.createElement("tr");

            ligne.appendChild(
                creerCellule(
                    medicament.nomDelivre || medicament.nom
                )
            );

            ligne.appendChild(
                creerCellule(medicament.posologie)
            );

            ligne.appendChild(
                creerCellule(medicament.duree)
            );

            ligne.appendChild(
                creerCellule(
                    String(medicament.quantitePrescrite)
                )
            );

            ligne.appendChild(
                creerCellule(
                    String(medicament.quantiteDelivree)
                )
            );

            ligne.appendChild(
                creerCellule(
                    Number(medicament.prixUnitaire)
                        .toLocaleString("fr-FR") + " GNF"
                )
            );

            const celluleAction = document.createElement("td");

            const boutonEditer = document.createElement("button");

            boutonEditer.type = "button";
            boutonEditer.className = "btn-editer";
            boutonEditer.innerHTML = iconeCrayon;

            boutonEditer.title = "Modifier la délivrance";

            boutonEditer.setAttribute(
                "aria-label",
                "Modifier la délivrance"
            );

            boutonEditer.addEventListener("click", () => {

                ouvrirFenetreEdition(medicament);

            });

            celluleAction.appendChild(boutonEditer);

            ligne.appendChild(celluleAction);

            listeMedicaments.appendChild(ligne);

        });

    compteurMedicaments.textContent =
        `${debut + 1} - ${fin} de ${total}`;

    afficherPaginationMedicaments();

}


// ==========================================
// 20. BOUTONS DE PAGINATION
// ==========================================

function creerBouton(
    texte,
    onClick,
    { actif = false, desactive = false } = {}
) {

    const bouton = document.createElement("button");

    bouton.type = "button";
    bouton.textContent = texte;
    bouton.disabled = desactive;

    if (actif) {
        bouton.classList.add("active");
    }

    bouton.addEventListener("click", onClick);

    return bouton;

}


// ==========================================
// 21. PAGINATION DES ORDONNANCES
// ==========================================

function afficherPagination() {

    pagination.innerHTML = "";

    const nombrePages = Math.ceil(
        ordonnancesActuelles.length / lignesParPage
    );

    if (nombrePages <= 1) return;

    pagination.appendChild(

        creerBouton(
            "‹",

            () => {

                pageActuelle--;

                afficherOrdonnances();

            },

            {
                desactive: pageActuelle === 1
            }
        )

    );

    for (let i = 1; i <= nombrePages; i++) {

        pagination.appendChild(

            creerBouton(
                String(i),

                () => {

                    pageActuelle = i;

                    afficherOrdonnances();

                },

                {
                    actif: i === pageActuelle
                }
            )

        );

    }

    pagination.appendChild(

        creerBouton(
            "›",

            () => {

                pageActuelle++;

                afficherOrdonnances();

            },

            {
                desactive: pageActuelle === nombrePages
            }
        )

    );

}


// ==========================================
// 22. PAGINATION DES MÉDICAMENTS
// ==========================================

function afficherPaginationMedicaments() {

    paginationMedicaments.innerHTML = "";

    const nombrePages = Math.ceil(
        medicamentsActuels.length / medicamentsParPage
    );

    if (nombrePages <= 1) return;

    paginationMedicaments.appendChild(

        creerBouton(
            "‹",

            () => {

                pageMedicamentsActuelle--;

                afficherMedicaments();

            },

            {
                desactive: pageMedicamentsActuelle === 1
            }
        )

    );

    for (let i = 1; i <= nombrePages; i++) {

        paginationMedicaments.appendChild(

            creerBouton(
                String(i),

                () => {

                    pageMedicamentsActuelle = i;

                    afficherMedicaments();

                },

                {
                    actif: i === pageMedicamentsActuelle
                }
            )

        );

    }

    paginationMedicaments.appendChild(

        creerBouton(
            "›",

            () => {

                pageMedicamentsActuelle++;

                afficherMedicaments();

            },

            {
                desactive:
                    pageMedicamentsActuelle === nombrePages
            }
        )

    );

}


// ==========================================
// 23. RECHERCHE DE L'ASSURÉ
// ==========================================

function rechercherAssure() {

    masquerErreur();
    masquerMessageScanner();

    const numeroMatricule = matricule.value.trim();

    if (!numeroMatricule) {

        masquerResultats();

        afficherErreur(
            "Veuillez saisir ou scanner un matricule."
        );

        matricule.focus();

        return;
    }

    const existe = Object.prototype.hasOwnProperty.call(
        assuresDemo,
        numeroMatricule
    );

    const assure = existe
        ? assuresDemo[numeroMatricule]
        : null;

    if (!assure) {

        masquerResultats();

        afficherErreur(
            "Aucun assuré trouvé pour ce matricule."
        );

        return;
    }

    masquerDetailOrdonnance();

    afficherAssure(assure);

    ordonnancesActuelles = assure.ordonnances;

    pageActuelle = 1;

    espaceOrdonnances.hidden = false;

    afficherOrdonnances();

}


// ==========================================
// 24. ÉVÉNEMENTS
// ==========================================

boutonScanner.addEventListener(
    "click",
    demarrerScanner
);

boutonRecherche.addEventListener(
    "click",
    rechercherAssure
);

matricule.addEventListener("keydown", evenement => {

    if (evenement.key === "Enter") {
        rechercherAssure();
    }

});


// ==========================================
// 25. INITIALISATION
// ==========================================

function initialiserPageService() {

    installerStyles();

    creerFenetreEdition();

    masquerErreur();

    masquerMessageScanner();

    masquerResultats();

    console.log(
        "Espace Service UMS AFRICA GROUP chargé."
    );

}

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initialiserPageService,
        { once: true }
    );

} else {

    initialiserPageService();

}