// Génère en/index.html à partir de index.html (page française, seule source de la mise en page).
// Usage : node tools/build-en.mjs   (à relancer après chaque modification de index.html)
// Si un texte français de la liste a changé, le script s'arrête et l'affiche : mettre sa paire à jour ci-dessous.
// Les données traduites du CV sont dans cv-data.en.json.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const root = new URL("../", import.meta.url);
let page = readFileSync(new URL("index.html", root), "utf8").replace(/\r\n/g, "\n");

const PAIRS = [
  // ---------- En-tête ----------
  [`<html lang="fr">`, `<html lang="en">`],
  [`AI Engineer | CV interactif</title>`, `AI Engineer | Interactive resume</title>`],
  [`CV interactif de Bilal Bounadja, ingénieur en IA (IA générative, LLM, RAG), avec un assistant qui répond aux questions des recruteurs.`, `Interactive resume of Bilal Bounadja, AI Engineer (generative AI, LLMs, RAG), with an assistant that answers recruiters' questions.`],
  [`<link rel="canonical" href="https://corrosifu.github.io/">`, `<link rel="canonical" href="https://corrosifu.github.io/en/">`],
  [`<meta property="og:url" content="https://corrosifu.github.io/">`, `<meta property="og:url" content="https://corrosifu.github.io/en/">`],
  [`Bilal Bounadja, ingénieur en IA générative`, `Bilal Bounadja, Generative AI Engineer`],
  [`LLM, RAG et machine learning. Posez vos questions à l'assistant de mon CV.`, `LLMs, RAG and machine learning. Ask my resume's assistant your questions.`],
  [`https://corrosifu.github.io/assets/og.png`, `https://corrosifu.github.io/assets/og-en.png`],
  [`<meta property="og:locale" content="fr_FR">\n<meta property="og:locale:alternate" content="en_US">`, `<meta property="og:locale" content="en_US">\n<meta property="og:locale:alternate" content="fr_FR">`],
  [`"knowsAbout":["IA générative","LLM"`, `"knowsAbout":["Generative AI","LLM"`],

  // ---------- Navigation ----------
  [`Aller au contenu`, `Skip to content`],
  [`aria-label="Navigation principale"`, `aria-label="Main navigation"`],
  [`aria-label="Menu des sections du CV"`, `aria-label="Resume sections menu"`],
  [`<a href="#profil">Profil</a>`, `<a href="#profil">Profile</a>`],
  [`<a href="#parcours">Parcours</a>`, `<a href="#parcours">Experience</a>`],
  [`<a href="#projets">Projets</a>`, `<a href="#projets">Projects</a>`],
  [`<a href="#competences">Compétences</a>`, `<a href="#competences">Skills</a>`],
  [`<a href="#formation">Formation</a>`, `<a href="#formation">Education</a>`],
  [`<a href="#interets">À propos</a>`, `<a href="#interets">About</a>`],
  [`aria-label="Poser une question à l'assistant"`, `aria-label="Ask the assistant a question"`],
  [`placeholder="Une question sur Bilal ?"`, `placeholder="A question about Bilal?"`],
  [`aria-label="Posez une question sur le parcours de Bilal"`, `aria-label="Ask a question about Bilal's background"`],
  [`aria-label="Demander"`, `aria-label="Ask"`],
  [`<span class="lbl">Demander</span>`, `<span class="lbl">Ask</span>`],
  [`href="en/" hreflang="en" lang="en" aria-label="English version" title="English version">EN</a>`, `href="../" hreflang="fr" lang="fr" aria-label="Version française" title="Version française">FR</a>`],

  // ---------- Héros ----------
  [`Data Scientist en alternance chez Sanofi · Paris`, `Data Scientist (apprenticeship) at Sanofi · Paris`],
  [`<strong>Ingénieur en IA générative.</strong> LLM, RAG et machine learning, du prototype à la mise en production.`, `<strong>Generative AI Engineer.</strong> LLMs, RAG and machine learning, from prototype to production.`],
  [`Voir mes projets <svg`, `See my projects <svg`],
  [`>Mon parcours</a>`, `>My experience</a>`],
  [`placeholder="Posez votre question"`, `placeholder="Ask your question"`],
  [`aria-label="Posez une question sur mon parcours"`, `aria-label="Ask a question about my background"`],
  [`Constellation d'Orion : expériences, projets et formation. Chaque étoile ouvre sa fiche.`, `Orion constellation: experience, projects and education. Each star opens its card.`],
  [`aria-label="Filtrer la constellation"`, `aria-label="Filter the constellation"`],
  [`aria-pressed="false">Projets</button>`, `aria-pressed="false">Projects</button>`],
  [`aria-pressed="false">Recherche</button>`, `aria-pressed="false">Research</button>`],
  [`aria-pressed="false">Expériences</button>`, `aria-pressed="false">Experience</button>`],
  [`aria-pressed="false">Formation</button>`, `aria-pressed="false">Education</button>`],
  [`aria-label="Fiche de l'étoile"`, `aria-label="Star card"`],

  // ---------- Sans JavaScript ----------
  [`Le CV en bref`, `Resume at a glance`],
  [`AI Engineer spécialisé en IA générative, LLM et systèmes RAG, basé à Paris. Alternant Data Scientist chez Sanofi depuis octobre 2026. Auparavant Data Scientist chez Jaeger-LeCoultre et stagiaire en recherche à Sorbonne Université.`, `AI Engineer specializing in generative AI, LLMs and RAG systems, based in Paris. Data Scientist (apprenticeship) at Sanofi since October 2026. Previously Data Scientist at Jaeger-LeCoultre and research intern at Sorbonne Université.`],
  [`Projets : fact-checking scientifique par RAG, marketplace Market (microservices, Kafka, Spark), détection de spam, exemples adverses.`, `Projects: scientific fact-checking with RAG, the Market marketplace (microservices, Kafka, Spark), spam detection, adversarial examples.`],
  [`CV complet en PDF`, `Full resume (PDF)`],
  [`Activez JavaScript pour la version interactive.`, `Enable JavaScript for the interactive version.`],

  // ---------- Sections ----------
  [`<h2 class="sec-title">Profil</h2>`, `<h2 class="sec-title">Profile</h2>`],
  [`alt="Portrait de Bilal Bounadja"`, `alt="Portrait of Bilal Bounadja"`],
  [`<h2 class="sec-title">Parcours</h2>`, `<h2 class="sec-title">Experience</h2>`],
  [`<h2 class="sec-title">Projets</h2>`, `<h2 class="sec-title">Projects</h2>`],
  [`Quatre projets, avec leurs résultats et leurs limites. Tout le code est public sur GitHub.`, `Four projects, with their results and their limits. All the code is public on GitHub.`],
  [`Autres dépôts <a`, `Other repositories <a`],
  [`>Profil GitHub</a>`, `>GitHub profile</a>`],
  [`<h2 class="sec-title">Compétences</h2>`, `<h2 class="sec-title">Skills</h2>`],
  [`<h2 class="sec-title">Formation</h2>`, `<h2 class="sec-title">Education</h2>`],
  [`<h2 class="sec-title">À propos</h2>`, `<h2 class="sec-title">About</h2>`],
  [`Vous recrutez un AI Engineer ou cherchez de l'aide sur un projet d'IA générative ? Écrivez‑moi.`, `Hiring an AI Engineer, or looking for help on a generative AI project? Get in touch.`],

  // ---------- Panneau de l'assistant ----------
  [`<strong id="chatTitle">Assistant du CV</strong><small>Répond à partir du CV et des dépôts GitHub de Bilal</small>`, `<strong id="chatTitle">Resume assistant</strong><small>Answers from Bilal's resume and GitHub repositories</small>`],
  [`id="minChat">Réduire</button>`, `id="minChat">Minimize</button>`],
  [`aria-label="Fermer l'assistant">Fermer</button>`, `aria-label="Close the assistant">Close</button>`],
  [`placeholder="Une autre question ?"`, `placeholder="Another question?"`],
  [`aria-label="Votre question"`, `aria-label="Your question"`],
  [`aria-label="Envoyer">Envoyer</button>`, `aria-label="Send">Send</button>`],
  [`Réponses générées par IA. Votre question est envoyée à Gemini (Google) pour générer la réponse. Nombre de questions limité par jour.`, `AI-generated answers. Your question is sent to Gemini (Google) to generate the answer. Limited number of questions per day.`],
  [`<span id="pillText">Assistant du CV</span>`, `<span id="pillText">Resume assistant</span>`],
  [`["Son expérience en RAG", "Que fait-il chez Sanofi ?", "Projet Market"]`, `["His RAG experience", "His work at Sanofi", "Market project"]`],
  [`["Quelle est son expérience en RAG ?", "Que fait-il chez Sanofi ?", "Parle-moi du projet Market"]`, `["What is his experience with RAG?", "What does he do at Sanofi?", "Tell me about the Market project"]`],
  [`const LANG_FR = { "Jupyter Notebook": "Notebook Jupyter" };`, `const LANG_FR = {};`],
  [`toLocaleString("fr-FR"`, `toLocaleString("en-US"`],

  // ---------- Sujets de la constellation ----------
  [`tech: ["Gradient boosting", "Tableaux de bord"]`, `tech: ["Gradient boosting", "Dashboards"]`],
  [`Passage à l'échelle d'une détection de nouveaux patients atteints d'une maladie rare.`, `Scaling up the detection of new patients with a rare disease.`],
  [`keys: ["sanofi", "maladie", "patient", "audience", "marketing", "dashboard", "tableau", "alternance"]`, `keys: ["sanofi", "disease", "patient", "audience", "marketing", "dashboard", "apprenticeship"]`],
  [`IA et automatisation pour les consultants : CV scraping, campagnes e-mail, formation à l'IA générative.`, `AI and automation for consultants: resume scraping, email campaigns, generative AI training.`],
  [`keys: ["iazial", "association", "consultant", "recrutement", "scraping", "automatisation"]`, `keys: ["iazial", "non-profit", "nonprofit", "consultant", "recruitment", "scraping", "automation"]`],
  [`about: "Prévision des ventes et optimisation des stocks.", metrics: [["45 %", "d'amélioration du wMAPE"]]`, `about: "Sales forecasting and inventory optimization.", metrics: [["45%", "improvement in wMAPE"]]`],
  [`keys: ["jaeger", "lecoultre", "horlogerie", "prévision", "ventes", "wmape", "stock", "suisse"]`, `keys: ["jaeger", "lecoultre", "watch", "forecast", "sales", "wmape", "inventory", "switzerland"]`],
  [`type: "Formation et recherche"`, `type: "Education and research"`],
  [`go: "Voir la formation"`, `go: "See education"`],
  [`Licence, master en machine learning avancé, puis stage de recherche sur le parking autonome.`, `Bachelor's degree, master's in advanced machine learning, and a research internship on autonomous parking.`],
  [`keys: ["sorbonne", "recherche", "reinforcement", "renforcement", "parking", "master"]`, `keys: ["sorbonne", "research", "reinforcement", "parking", "master", "degree", "education"]`],
  [`Marketplace avec livraison, construite comme une plateforme de données.`, `A marketplace with delivery, built as a data platform.`],
  [`[["7", "microservices"], ["3", "brokers Kafka"], ["4 136", "commandes réelles"]]`, `[["7", "microservices"], ["3", "Kafka brokers"], ["4,136", "real orders"]]`],
  [`Vérifie une affirmation scientifique et cite les phrases qui la confirment ou la contredisent.`, `Checks a scientific claim and cites the sentences that support or contradict it.`],
  [`[["90 %", "de preuves dans le top 5"], ["60 %", "de verdicts corrects"], ["320 ms", "par affirmation, sur CPU"]]`, `[["90%", "of evidence in the top 5"], ["60%", "correct verdicts"], ["320 ms", "per claim, on CPU"]]`],
  [`keys: ["rag", "fact", "arxiv", "vérification", "retrieval"]`, `keys: ["rag", "fact", "arxiv", "verification", "retrieval"]`],
  [`spam: { label: "Détection de spam"`, `spam: { label: "Spam detection"`],
  [`Des filtres par fréquence de mots jusqu'à DistilBERT fine-tuné.`, `From word-frequency filters to a fine-tuned DistilBERT.`],
  [`[["0,993", "F1 de DistilBERT"], ["4 000", "e-mails CEAS-08"]]`, `[["0.993", "DistilBERT F1"], ["4,000", "CEAS-08 emails"]]`],
  [`mla: { label: "Projet MLA"`, `mla: { label: "MLA project"`],
  [`type: "Recherche", href`, `type: "Research", href`],
  [`Reproduction d'un article de référence sur les exemples adverses.`, `Reproduction of a landmark paper on adversarial examples.`],
  [`[["91,9 %", "d'erreur sous FGSM"], ["10,8 %", "après entraînement adverse"], ["98,2 %", "face à PGD"]]`, `[["91.9%", "error under FGSM"], ["10.8%", "after adversarial training"], ["98.2%", "against PGD"]]`],
  [`keys: ["mla", "adverse", "adversarial", "fgsm", "pgd", "robustesse"]`, `keys: ["mla", "adversarial", "fgsm", "pgd", "robustness"]`],
  // Troisième valeur : libellé exact dans cv-data.en.json
  [`"LLM (GPT, Mistral, Llama, Qwen)"`, `"LLMs (GPT, Mistral, Llama, Qwen)"`],
  [`["Tableaux de bord", ["sanofi"]]`, `["Dashboards", ["sanofi"]]`],
  [`"Prometheus et Grafana"`, `"Prometheus and Grafana"`],
  [`"Recherche hybride (RRF)"`, `"Hybrid search (RRF)"`],
  [`["Séries temporelles", ["jlc"]`, `["Time series", ["jlc"]`],
  [`["API REST", ["rag", "market"]`, `["REST APIs", ["rag", "market"]`],

  // ---------- Projets ----------
  [`["Régression softmax", [`, `["Softmax regression", [`],
  [`["Maxout, entraînement adverse", [`, `["Maxout, adversarial training", [`],
  [`Erreur sous FGSM selon l'amplitude de la perturbation. À 0,25 : 91,9 % pour le maxout, 10,8 % après entraînement adverse.`, `Error under FGSM by perturbation size. At 0.25: 91.9% for the maxout network, 10.8% after adversarial training.`],
  ["text-anchor=\"end\">${v} %</text>", "text-anchor=\"end\">${v}%</text>"],
  [`Amplitude de la perturbation (ε)`, `Perturbation size (ε)`],
  [`<summary>Voir les données</summary>`, `<summary>View the data</summary>`],
  [`aria-label="Données du graphique"`, `aria-label="Chart data"`],
  [`match: "système rag"`, `match: "rag system"`],
  [`Vérifier une affirmation scientifique et montrer les phrases qui la confirment ou la contredisent, sur une petite machine.`, `Check a scientific claim and show the sentences that support or contradict it, on a small machine.`],
  [`Recherche hybride MiniLM et BM25, petit LLM local, puis vérification NLI fine-tunée sur SciFact. 105 M de paramètres au total, sans GPU. API FastAPI déployée avec Docker sur Azure.`, `Hybrid MiniLM and BM25 search, a small local LLM, then NLI verification fine-tuned on SciFact. 105M parameters in total, no GPU. FastAPI API deployed with Docker on Azure.`],
  [`["5 183", "résumés dans le corpus SciFact"]`, `["5,183", "abstracts in the SciFact corpus"]`],
  [`["90 %", "de preuves trouvées dans le top 5, sur les 188 affirmations qui en ont une"]`, `["90%", "of evidence found in the top 5, over the 188 claims that have some"]`],
  [`["60 %", "de verdicts corrects de bout en bout, sur 300 affirmations"]`, `["60%", "correct verdicts end to end, over 300 claims"]`],
  [`["0,32 s", "par affirmation, sur 4 cœurs CPU"]`, `["0.32 s", "per claim, on 4 CPU cores"]`],
  [`["Corpus arXiv", "Articles découpés en passages"]`, `["arXiv corpus", "Papers split into passages"]`],
  [`["Recherche hybride", "Embeddings MiniLM et BM25 fusionnés par RRF, FAISS pour les grands corpus"]`, `["Hybrid search", "MiniLM embeddings and BM25 merged with RRF, FAISS for large corpora"]`],
  [`["Génération", "Petit LLM local (Qwen2.5-0.5B) qui cite ses sources"]`, `["Generation", "Small local LLM (Qwen2.5-0.5B) that cites its sources"]`],
  [`["Vérification NLI", "Chaque phrase est confrontée aux sources : confirmée ou à vérifier"]`, `["NLI verification", "Each sentence is checked against the sources: supported or to be verified"]`],
  [`<p class="chart-title">Verdicts corrects sur SciFact</p>`, `<p class="chart-title">Correct verdicts on SciFact</p>`],
  [`[["Classe majoritaire", 41, "41 %"], ["NLI standard", 48, "48 %"], ["NLI fine-tuné (ce projet)", 60, "60 %", 1]], 100, "Verdicts corrects sur SciFact, 300 affirmations"`, `[["Majority class", 41, "41%"], ["Standard NLI", 48, "48%"], ["Fine-tuned NLI (this project)", 60, "60%", 1]], 100, "Correct verdicts on SciFact, 300 claims"`],
  [`De bout en bout, sur 300 affirmations. Les verdicts tiennent avec 34 129 documents (59,7 %). En F1, une autre mesure, les meilleurs systèmes publiés restent devant (0,68 à 0,73 contre 0,41), au prix d'un GPU. La démo de l'application tourne sur 10 articles arXiv.`, `End to end, over 300 claims. Verdicts hold up with 34,129 documents (59.7%). On F1, a different metric, the best published systems remain ahead (0.68 to 0.73 versus 0.41), at the cost of a GPU. The app demo runs on 10 arXiv papers.`],
  [`Suivre une commande du catalogue au colis sans survendre le stock, et analyser ces données en temps réel.`, `Follow an order from catalog to parcel without overselling stock, and analyze that data in real time.`],
  [`Une marketplace avec livraison : catalogue, panier, paiement, suivi des colis et espace interne par rôle.`, `A marketplace with delivery: catalog, cart, payment, parcel tracking and a role-based internal area.`],
  [`7 microservices derrière une passerelle NGINX, Saga orchestrée avec compensation, lakehouse Delta en quatre zones sur MinIO.`, `7 microservices behind an NGINX gateway, orchestrated Saga with compensation, four-zone Delta lakehouse on MinIO.`],
  [`["Observabilité", "Métriques Prometheus, traces OpenTelemetry vers Jaeger, tableaux de bord Grafana."]`, `["Observability", "Prometheus metrics, OpenTelemetry traces to Jaeger, Grafana dashboards."]`],
  [`["3", "brokers Kafka, sur une seule machine"]`, `["3", "Kafka brokers, on a single machine"]`],
  [`["4 136", "commandes réelles (Online Retail II)"]`, `["4,136", "real orders (Online Retail II)"]`],
  [`["12 000", "commandes synthétiques, comptées à part"]`, `["12,000", "synthetic orders, counted separately"]`],
  [`lane("Requête", ["Interface React", "Passerelle NGINX", "*7 services", "PostgreSQL et MongoDB"])`, `lane("Request", ["React interface", "NGINX gateway", "*7 services", "PostgreSQL and MongoDB"])`],
  [`lane("Temps réel", ["*7 services et simulateur", "*Kafka", "Spark Streaming", "PostgreSQL et alertes"])`, `lane("Real time", ["*7 services and simulator", "*Kafka", "Spark Streaming", "PostgreSQL and alerts"])`],
  [`lane("Analyse", ["*Kafka", "Spark par lots", "Delta Lake sur MinIO"])`, `lane("Analytics", ["*Kafka", "Spark batch jobs", "Delta Lake on MinIO"])`],
  [`aria-label="Agrandir la capture Grafana"`, `aria-label="Enlarge the Grafana screenshot"`],
  [`Grafana : commandes par état et compensations de la Saga sur 45 minutes.`, `Grafana: orders by status and Saga compensations over 45 minutes.`],
  [`Supervision Grafana : commandes par état et compensations (agrandir)`, `Grafana monitoring: orders by status and compensations (enlarge)`],
  [`aria-label="Agrandir la capture de la boutique"`, `aria-label="Enlarge the store screenshot"`],
  [`Boutique phileas : catalogue par catégories.`, `Phileas store: catalog by category.`],
  [`Boutique, nom de code phileas (agrandir)`, `Store, code name phileas (enlarge)`],
  [`Trois flux partagent les services et Kafka, encadrés en bleu. Captures de la pile de démonstration.`, `Three flows share the services and Kafka, outlined in blue. Screenshots from the demo stack (interface in French).`],
  [`match: "détection de spam"`, `match: "spam detection"`],
  [`Mesurer ce qu'apporte chaque génération de méthodes, du filtre par mots au transformer.`, `Measure what each generation of methods brings, from word filters to transformers.`],
  [`Quatre familles de modèles comparées sur les e-mails CEAS-08, jusqu'au fine-tuning de DistilBERT sur le texte, l'expéditeur et le nombre de liens.`, `Four families of models compared on CEAS-08 emails, up to fine-tuning DistilBERT on the text, the sender and the number of links.`],
  [`["0,993", "F1 de DistilBERT fine-tuné, classe spam"]`, `["0.993", "F1 of the fine-tuned DistilBERT, spam class"]`],
  [`["4 000", "e-mails CEAS-08 de test par tirage"]`, `["4,000", "CEAS-08 test emails per run"]`],
  [`Meilleur F1 par famille</p>`, `Best F1 by family</p>`],
  [`[["Heuristiques de fréquence", .72, "0,72"], ["Naive Bayes", .937, "0,94"], ["ML classique (régression logistique, XGBoost…)", .987, "0,99"], ["DistilBERT fine-tuné", .993, "0,993", 1]], 1, "Meilleur F1 par famille de modèles"`, `[["Frequency heuristics", .72, "0.72"], ["Naive Bayes", .937, "0.94"], ["Classical ML (logistic regression, XGBoost…)", .987, "0.99"], ["Fine-tuned DistilBERT", .993, "0.993", 1]], 1, "Best F1 by model family"`],
  [`Méthode : 3 200 e-mails pour l'entraînement, 800 pour choisir le modèle, 4 000 autres pour le test. Moyenne de 3 tirages pour DistilBERT (de 0,991 à 0,995) et de 5 pour Naive Bayes et le ML classique ; un seul pour les heuristiques. DistilBERT part d'un modèle déjà entraîné sur des SMS indésirables. Sur les e-mails qui ne ressemblent à aucun e-mail déjà vu, son F1 est de 0,988.`, `Method: 3,200 emails for training, 800 to choose the model, 4,000 others for testing. Mean of 3 runs for DistilBERT (0.991 to 0.995) and of 5 for Naive Bayes and classical ML; a single run for the heuristics. DistilBERT starts from a model already trained on spam text messages. On emails that do not resemble any already seen, its F1 is 0.988.`],
  [`match: "projet mla", kind: "Recherche"`, `match: "mla project", kind: "Research"`],
  [`Une perturbation presque invisible suffit-elle à tromper un réseau, et peut-on l'en protéger ?`, `Can a nearly invisible perturbation fool a network, and can the network be protected against it?`],
  [`Reproduction sur MNIST de l'article de Goodfellow et al. (ICLR 2015) : attaque FGSM, réseaux maxout et RBF, entraînement adverse, puis contrôle avec l'attaque PGD, plus forte.`, `Reproduction on MNIST of the paper by Goodfellow et al. (ICLR 2015): FGSM attack, maxout and RBF networks, adversarial training, then a check with PGD, a stronger attack.`],
  [`["91,9 %", "d'erreur du maxout sous FGSM (article : 89,4 %)"]`, `["91.9%", "maxout error under FGSM (paper: 89.4%)"]`],
  [`["10,8 %", "après entraînement adverse (article : 17,9 %)"]`, `["10.8%", "after adversarial training (paper: 17.9%)"]`],
  [`["98,2 %", "pour ce même modèle face à PGD : la défense ne tient pas"]`, `["98.2%", "for that same model against PGD: the defense does not hold"]`],
  [`["36", "tests automatisés"]`, `["36", "automated tests"]`],
  [`Images mal classées sous attaque FGSM`, `Images misclassified under FGSM attack`],
  [`10 000 images de test, une seule graine, réglages non optimisés. Le trait vertical marque ε = 0,25, la valeur de l'article. Le gain annoncé par l'article sur les images normales n'est pas retrouvé.`, `10,000 test images, a single seed, untuned settings. The vertical line marks ε = 0.25, the paper's value. The gain on clean images reported in the paper was not reproduced.`],
  [`fmt(c[1][i], 1) + " %"`, `fmt(c[1][i], 1) + "%"`],

  // ---------- Fiches et filtres ----------
  [`{ exp: "expérience", proj: "projet", research: "recherche", edu: "formation" }`, `{ exp: "experience", proj: "project", research: "research", edu: "education" }`],
  [`"Ouvrir l'assistant du CV"`, `"Open the resume assistant"`],
  [`Une constellation de connaissances</strong><p class="f-about">Choisissez une étoile pour ouvrir sa fiche, ou filtrez par catégorie. Posez une question : les étoiles concernées s'allument.`, `A constellation of knowledge</strong><p class="f-about">Pick a star to open its card, or filter by category. Ask a question and the matching stars light up.`],
  [`<strong class="f-name">Assistant du CV</strong><p class="f-about">Posez une question : les étoiles concernées s'allument et la réponse s'affiche à côté du graphe.`, `<strong class="f-name">Resume assistant</strong><p class="f-about">Ask a question: the matching stars light up and the answer appears next to the graph.`],
  [`aria-label="Fermer la fiche">Fermer</button>`, `aria-label="Close the card">Close</button>`],
  [`<p class="f-cat">Compétence</p>`, `<p class="f-cat">Skill</p>`],
  [`Utilisée dans : `, `Used in: `],
  [`"Voir les compétences"`, `"See skills"`],
  [`(n.kind === "exp" ? "Expérience" : "Projet")`, `(n.kind === "exp" ? "Experience" : "Project")`],
  [`"Voir l'expérience" : "Explorer le projet"`, `"See experience" : "Explore the project"`],
  ["`Filtre : ${b.textContent} (${count} étoile${count > 1 ? \"s\" : \"\"}). Cliquez de nouveau pour tout afficher.`", "`Filter: ${b.textContent} (${count} star${count > 1 ? \"s\" : \"\"}). Click again to show everything.`"],

  // ---------- Contenu ----------
  [`La nébuleuse d'Orion, nuage de gaz rose et orangé parsemé d'étoiles`, `The Orion Nebula, a pink and orange gas cloud dotted with stars`],
  [`Une orque sauvage bondit hors de l'eau, près de l'aileron d'une autre orque`, `A wild orca leaps out of the water, near another orca's fin`],
  [`fetch("cv-data.json")`, `fetch("../cv-data.en.json")`],
  [`fetch("repos.json")`, `fetch("../repos.json")`],
  [`/présent/i`, `/present/i`],
  [`["Spécialité", "IA générative, LLM et RAG"]`, `["Specialty", "Generative AI, LLMs and RAG"]`],
  [`["Mise en production", "FastAPI, Docker, Azure"]`, `["Deployment", "FastAPI, Docker, Azure"]`],
  [`["Données", "GCP, BigQuery"]`, `["Data", "GCP, BigQuery"]`],
  [`["Poste actuel", current`, `["Current role", current`],
  [`["Basé à", cv.location]`, `["Based in", cv.location]`],
  [`["Langues", (cv.languages`, `["Languages", (cv.languages`],
  [`label: "E-mail", ic: "mail"`, `label: "Email", ic: "mail"`],
  [`"Écrire un e-mail"`, `"Send an email"`],
  [`Télécharger mon CV (PDF)`, `Download my resume (PDF)`],
  [`assets/CV_Bilal_Bounadja.pdf`, `assets/CV_Bilal_Bounadja_EN.pdf`],
  [`/wMAPE de (\\d+) %/`, `/wMAPE by (\\d+)%/`],
  ["${gain[1]}\\u00a0%</b><span>Amélioration du wMAPE de ${gain[1]}\\u00a0% par rapport aux méthodes existantes", "${gain[1]}%</b><span>wMAPE improved by ${gain[1]}% over existing methods"],
  [`/\\d+(?:,\\d+)?\\u00a0%/g`, `/\\d+(?:\\.\\d+)?%/g`],
  [`<span class="now">En cours</span>`, `<span class="now">Current</span>`],
  [`aria-label="Méthodes et outils"`, `aria-label="Methods and tools"`],
  [`p.name.split(" : ")`, `p.name.split(": ")`],
  [`[f.kind || "Projet", year]`, `[f.kind || "Project", year]`],
  [`["Problème", f.problem]`, `["Problem", f.problem]`],
  [`aria-label="Résultats et chiffres"`, `aria-label="Results and figures"`],
  ["Voir le code sur GitHub<span class=\"sr\"> : ${", "View the code on GitHub<span class=\"sr\">: ${"],
  [`group: "Langues", items`, `group: "Languages", items`],
  ["<span>${esc(b.dataset.skill)} :</span>", "<span>${esc(b.dataset.skill)}:</span>"],
  [`Photo : \${`, `Photo: \${`],
  [`Impossible de charger le CV.`, `The resume could not be loaded.`],

  // ---------- Assistant ----------
  [`Bonjour ! Je réponds aux questions sur le parcours, les compétences et les projets de Bilal, à partir de son CV et de ses dépôts GitHub.`, `Hello! I answer questions about Bilal's experience, skills and projects, based on his resume and GitHub repositories.`],
  [`"Réponse en cours…" : "Reprendre la conversation"`, `"Answering…" : "Resume the conversation"`],
  [`{ limit: "Limite de questions atteinte", down: "Assistant indisponible", other: "Pas de réponse" }`, `{ limit: "Question limit reached", down: "Assistant unavailable", other: "No answer" }`],
  [`L\\'assistant consulte le CV…`, `The assistant is reading the resume…`],
  [`Le modèle est très demandé, la réponse peut prendre une minute. Vous pouvez réduire l'assistant et continuer la lecture : la réponse vous attendra ici.`, `The model is in high demand, so the answer may take a minute. You can minimize the assistant and keep reading: the answer will be waiting here.`],
  [`let outcome = "Réponse prête"`, `let outcome = "Answer ready"`],
  [`"Le service ne répond pas."`, `"The service is not responding."`],
  [`"Le service est injoignable."`, `"The service is unreachable."`],
  [`"Vous pouvez aussi écrire directement à Bilal."`, `"You can also write to Bilal directly."`],
  [`/réessayez/i`, `/try again/i`],
  [`"Réessayez dans un instant, ou écrivez directement à Bilal."`, `"Try again in a moment, or write to Bilal directly."`],
  [`<button type="button">Réessayer</button>`, `<button type="button">Try again</button>`],
  ["`Assistant : ${outcome.toLowerCase()}.`", "`Assistant: ${outcome.toLowerCase()}.`"],
];

const missing = [];
for (const [fr, en] of PAIRS) {
  if (!page.includes(fr)) missing.push(fr);
  page = page.replaceAll(fr, () => en);
}
if (missing.length) {
  console.error(`Textes français introuvables dans index.html, à mettre à jour dans tools/build-en.mjs :\n- ${missing.join("\n- ")}`);
  process.exit(1);
}
// La page est un dossier plus bas : les fichiers communs restent à la racine
page = page.replace(/(["'(])assets\//g, "$1../assets/");
page = page.replace("<!DOCTYPE html>\n", "<!DOCTYPE html>\n<!-- Page générée par tools/build-en.mjs : modifier index.html, puis relancer le script -->\n");

// Garde-fou : lignes hors commentaires qui contiennent encore des lettres accentuées
const left = page.replace(/<!--[\s\S]*?-->/g, "").replace(/\/\*[\s\S]*?\*\//g, "").split("\n")
  .map(l => l.replace(/^\s*\/\/.*$/, "").replace(/\s\/\/ .*$/, ""))
  .filter(l => /[àâçéèêëîïôûùœÀÉÈ]/.test(l.replace(/Sorbonne Université|Version française|à-ÿ/g, "")));
if (left.length) console.warn(`À vérifier, français possible :\n${left.map(l => "  " + l.trim().slice(0, 200)).join("\n")}`);

mkdirSync(new URL("en/", root), { recursive: true });
writeFileSync(new URL("en/index.html", root), page);
console.log(`en/index.html écrit (${PAIRS.length} textes traduits)`);
