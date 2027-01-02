=== Extender for Back In Stock Notifier ===
Contributors: benoitbonavia
Tags: woocommerce, back in stock, waitlist, notification, rupture de stock
Requires at least: 6.8
Tested up to: 7.1
Requires PHP: 7.4
Requires Plugins: woocommerce, back-in-stock-notifier-for-woocommerce
Stable tag: 0.11.3
License: GPLv3 or later
License URI: https://www.gnu.org/licenses/gpl-3.0.html

Étend « Back In Stock Notifier for WooCommerce » : règles et automatismes supplémentaires, regroupés dans une extension unique.

== Description ==

Extender for Back In Stock Notifier complète l'extension
« Back In Stock Notifier for WooCommerce | WooCommerce Waitlist Pro » (ProPluginsLab)
plutôt que de la remplacer. Elle ne fonctionne pas sans elle.

Chaque règle ajoutée devient un « module » autonome, activable individuellement depuis
Instock Notifier → Réglages Extender → Modules.

Modules disponibles :

* **Marquer « Purchased » les inscrits qui ont commandé.** L'extension hôte déclare ce
  statut mais ne le pose jamais dans sa version gratuite. Ce module fournit le déclencheur
  manquant : au fil de l'eau à chaque commande, et sur tout l'historique au premier
  démarrage. Une conversion est annulée si la commande est remboursée ou annulée, et
  l'alerte de retour en stock n'est plus envoyée à quelqu'un qui vient d'acheter.
* **Valeur des listes d'attente.** Un bandeau au-dessus de la liste des inscrits : valeur en
  attente de réassort, valeur non récupérée, chiffre d'affaires récupéré selon deux
  attributions, et taux de conversion calculé sur les seuls inscrits notifiés.
* **Renotification** (désactivé par défaut). Une alerte de retour en stock ne sert normalement
  qu'une fois : si le produit repart avant que la personne n'ait commandé, elle ne sera plus
  jamais prévenue. Ce module la remet en attente dès que le produit redevient indisponible, et
  recommence à chaque cycle jusqu'à l'achat ou le désabonnement. Un rattrapage est lancé une
  fois à l'activation, sur les inscriptions déjà bloquées dans cet état.
* **Historique des envois par inscription.** Deux colonnes sur la liste des inscrits : combien
  d'alertes de retour en stock la personne a déjà reçues — plusieurs, après chaque rupture — et
  combien de relances ont suivi la dernière. Une info-bulle détaille alerte par alerte.
* **Relances après l'alerte** (désactivé par défaut). L'alerte de retour en stock ne part
  qu'une fois : sans réaction, plus rien ne se passe. Ce module envoie quelques jours plus
  tard un e-mail rappelant que le produit est toujours disponible — une relance, et une
  seconde facultative, avec un code promo en option. Elle ne part que si le produit est
  encore en stock et que la personne n'a ni commandé ni quitté la liste ; chaque e-mail porte
  un lien de désabonnement. Seules les alertes envoyées après l'activation sont relancées
  automatiquement ; un bouton de rattrapage, à lancer à la main une fois les modèles relus et
  testés par un e-mail de contrôle, relance les alertes plus anciennes.
* **Demandes par taille.** Un écran croisant les demandes de retour en stock par produit et
  par déclinaison : de quelles tailles avez-vous besoin, et en quelle quantité ? Recherche,
  tri, pagination et export CSV. L'attribut porté en colonnes est détecté automatiquement,
  et reste modifiable — la même page peut aussi bien répondre par couleur ou par matière.
* **Croiser les demandes avec le réassort en cours.** Quand le plugin Real Stock Manager
  for WooCommerce est actif, ajoute une case sur l'écran « Demandes par taille » qui déduit
  de chaque déclinaison ce que le stock physique et le commandé fournisseur couvrent déjà,
  et une carte de valeur sur le bandeau de la liste des inscrits indiquant ce que le
  commandé fournisseur peut honorer tout de suite. Lecture seule, sans effet si Real Stock
  Manager est absent.
* **Désabonnement.** L'extension hôte enregistre le statut « Unsubscribed » et sait le poser
  depuis son administration, mais n'offre au client aucun moyen de s'en servir. Ce module
  remplace le formulaire d'inscription par un bouton de désabonnement, et fournit un lien
  signé aux gabarits d'e-mail — seul recours fiable pour une personne sans compte. Le libellé
  du bouton et les messages sont réglables.
* **Masquer l'ajout au panier** (désactivé par défaut). Retire le sélecteur de quantité et
  le bouton d'ajout au panier là où une alerte de retour en stock est proposée : on ne peut
  pas à la fois commander un produit et demander à être prévenu de son retour.
* **Synchronisation Brevo** (désactivé par défaut). Pousse les adresses inscrites vers une
  liste Brevo, au fil de l'eau et en rattrapage. Les attributs décrivent l'ensemble des
  produits qu'une personne attend, et sont recalculés à chaque envoi.

L'extension déclare sa compatibilité avec le stockage haute performance des commandes (HPOS)
et avec les blocs Panier et Commande.

Les mises à jour sont distribuées depuis le dépôt GitHub du projet et apparaissent
directement dans l'écran Extensions de WordPress.

== Installation ==

1. Installer et activer « Back In Stock Notifier for WooCommerce » ainsi que WooCommerce.
2. Téléverser l'archive depuis Extensions → Ajouter → Téléverser une extension.
3. Activer l'extension. WordPress refuse l'activation tant que les deux dépendances
   ne sont pas actives.
4. Configurer depuis Instock Notifier → Réglages Extender.

== Frequently Asked Questions ==

= Que se passe-t-il si je désactive Back In Stock Notifier ? =

L'extension se met en veille et affiche un avertissement dans l'administration.
Aucune donnée n'est modifiée ni supprimée.

= Cette extension touche-t-elle aux abonnés déjà enregistrés ? =

Oui, et il faut le savoir. Le module « Marquer Purchased » modifie le statut des
inscriptions dont le titulaire a commandé le produit attendu, et leur attache ses propres
métadonnées. C'est précisément sa raison d'être. En revanche, aucune inscription n'est
jamais supprimée, et le statut d'origine est conservé pour chaque conversion : elle reste
donc annulable.

Les arrivages et les réglages de l'extension hôte, eux, ne sont pas touchés.

= Que se passe-t-il si je supprime cette extension ? =

Par défaut, rien n'est effacé : ni ses réglages, ni les conversions déjà effectuées. Deux
options de la section Général permettent de demander la suppression de ses données, et le
rétablissement des statuts d'origine.

= La suppression automatique de Back In Stock Notifier pose-t-elle problème ? =

Oui, si vous l'activez. Elle efface définitivement les inscriptions « Mail Sent »,
« Unsubscribed » et « Purchased » passé un délai — donc les conversions et les statistiques
de chiffre d'affaires récupéré. Le panneau de diagnostic vous avertit lorsqu'elle est
active.

= Le plugin nécessite-t-il un jeton GitHub ? =

Non. Le dépôt est public : les mises à jour fonctionnent sans configuration.
Définir la constante `EBISN_GITHUB_TOKEN` dans wp-config.php reste possible pour relever
la limite de l'API GitHub (60 requêtes par heure et par adresse IP sans jeton).

= Comment forcer une vérification des mises à jour ? =

Depuis l'écran Extensions, le lien « Check for updates » sous la ligne du plugin.
La vérification automatique a lieu au plus toutes les 12 heures.

== Changelog ==

= 0.11.3 =
* La case de consentement cochée est désormais transmise et enregistrée : le script de
  l'extension hôte ne l'envoyait pas.

= 0.11.2 =
* Quand le consentement est exigé, une inscription sans case cochée ne crée plus de contact chez
  Brevo. Une fiche déjà existante reste mise à jour.
* Le rattrapage respecte la même règle : il n'importe plus les adresses sans consentement dans la
  liste configurée.

= 0.11.1 =
* L'e-mail de relance apparaît dans WooCommerce → Réglages → E-mails dès l'installation, même
  module « Relances » désactivé ou en veille : on peut en rédiger les textes et en voir l'aperçu
  avant d'activer l'envoi. Déclaré, il n'envoie rien tant que le module n'est pas actif.

= 0.11.0 =
* Une inscription n'a droit qu'à UNE séquence de relances, et non plus une par alerte : si elle est
  notifiée de nouveau après une rupture, elle n'est pas relancée une seconde fois. La relance 2
  facultative reste permise sur la même alerte que la relance 1. Seules les relances réellement
  envoyées comptent : une relance sautée (rupture, commande déjà passée) laisse son droit intact.
* Le rattrapage ne relance que les inscriptions jamais relancées, sur aucune alerte.
* Reprise automatique des inscriptions déjà relancées par les versions précédentes.

= 0.10.0 =
* Nouveau module « Historique des envois par inscription », activé par défaut : la liste des
  inscrits gagne les colonnes « Alertes » (nombre d'alertes déjà envoyées, date de la dernière) et
  « Relances » (relances de l'alerte en cours, total en dessous). Une info-bulle détaille alerte
  par alerte, rattrapage compris. Les alertes antérieures à l'activation ne sont pas datées : leur
  nombre est estimé d'après la renotification et signalé par « ≈ ».
* Les relances sont désormais consignées une à une, avec leur date, leur rang et leur origine.

= 0.9.0 =
* Nouveau module « Relancer après l'alerte de retour en stock », désactivé par défaut : une
  relance à J+3 (réglable), une seconde facultative à J+7 comptée depuis l'alerte, avec code
  promo en option sur la dernière. Chaque relance est revérifiée juste avant l'envoi : produit
  encore en stock au-dessus d'un plancher réglable, aucune commande vivante de la personne
  contenant le produit — y compris en attente de virement —, inscription toujours à « Alerte
  envoyée ». Envoi par passages horaires entre 9 h et 20 h, plafonnés, sans jamais retenter
  un envoi en échec. L'e-mail se règle dans WooCommerce → Réglages → E-mails. Le module se met
  en veille, avec un message dans le Diagnostic, si « Keep Subscription Entry to Subscribed
  Status » est coché chez l'hôte ou si le module « Purchased » ou « Désabonnement » est désactivé.
* Rattrapage des relances à la demande : un bouton relance, par passages entre 9 h et 20 h, les
  personnes prévenues il y a plus de trois jours (et moins de 30 par défaut, réglable) qui n'ont
  jamais été relancées. Rien ne part à l'activation. Un bouton « M'envoyer un test » permet de
  contrôler les modèles d'e-mail avant, avec un lien de désabonnement et un coupon factices.
* Relu contre Back In Stock Notifier 7.5.3.
* La désinstallation annule aussi les actions de renotification, jusque-là oubliées.

= 0.8.0 =
* Nouveau module « Croiser les demandes avec le réassort en cours », activé par défaut :
  quand le plugin frère Real Stock Manager for WooCommerce est actif, l'écran « Demandes
  par taille » gagne une case qui déduit de chaque déclinaison ce que le stock physique et
  le commandé fournisseur couvrent déjà, et le bandeau au-dessus de la liste des inscrits
  une carte valorisant ce que le commandé fournisseur peut honorer tout de suite — stock
  physique consommé en premier, commandes clients toujours servies avant la liste
  d'attente. Sans Real Stock Manager installé et actif, rien ne change sur les deux écrans.

= 0.7.0 =
* Le taux de conversion se calcule désormais sur les inscriptions notifiées dont la demande est
  soldée — achetée, restée en « Alerte envoyée », ou désabonnée — et non plus sur tout ce qui a
  un jour reçu une alerte : une inscription remise en attente par le module de renotification
  n'a pas encore eu l'occasion de commander, elle ne doit ni compter contre le taux ni pour lui.
* Le module « Renotification » désabonne désormais automatiquement une inscription qui a épuisé
  son quota de remises en attente, plutôt que de la laisser indéfiniment en « Alerte envoyée »
  sans plus jamais la reprendre. Le plafond par défaut passe de illimité à 3, avec bascule
  automatique des sites où le réglage était resté à sa valeur par défaut.
* Le déclenchement du module « Renotification » s'appuie en plus sur les hooks natifs de
  WooCommerce (`woocommerce_product_set_stock_status`, `woocommerce_variation_set_stock_status`),
  en complément de celui de l'extension hôte, et journalise chaque rupture observée.

= 0.6.2 =
* Correction : sur un produit variable, la quantité et le bouton d'ajout au panier
  disparaissaient avant même qu'une déclinaison soit choisie — alors qu'on ne sait pas encore
  si une alerte de retour en stock sera proposée. Le comportement par défaut de WooCommerce
  est rétabli tant que rien n'est sélectionné : bloc visible mais grisé, ce qui indique au
  client qu'on attend un choix de sa part. La règle de style ne s'applique plus qu'à une
  déclinaison effectivement choisie et indisponible.

= 0.6.1 =
* Correction de la mise en page de la section Modules : l'explication de chaque module
  s'affichait dans une rangée séparée, décalée sous le titre et laissant la case à cocher
  seule au milieu du vide. Case et explication partagent désormais la même cellule, selon la
  disposition des écrans de réglages de WordPress.

= 0.6.0 =
* Nouveau module « Renotification », désactivé par défaut : une inscription déjà notifiée
  repart en attente dès que son produit repasse en rupture, et le cycle recommence jusqu'à
  l'achat ou le désabonnement. Le nombre d'alertes par inscription est plafonnable, et un
  rattrapage reprend les inscriptions déjà bloquées sur un produit indisponible.
* Le module reste en veille tant que l'option « Keep Subscription Entry to Subscribed Status »
  de l'extension hôte est cochée : elle couvre le même besoin plus grossièrement, en empêchant
  toute inscription d'atteindre « Alerte envoyée ». Un avertissement le signale si les deux
  sont activés.
* Le taux de conversion se calcule désormais sur les inscriptions ayant reçu au moins une
  alerte, et non sur leur statut du moment : il ne remonte plus artificiellement quand une
  inscription notifiée repart en attente. Les chiffres affichés changent légèrement, même sans
  activer le nouveau module — les inscriptions notifiées puis désabonnées, que l'ancien calcul
  oubliait, sont désormais comptées.
* Chaque module est décrit dans la page de réglages : ce qu'il fait, ce qu'il change pour le
  client, et ses effets de bord.

= 0.5.2 =
* Le masquage s'applique aussi par une simple règle de style sur la classe que WooCommerce
  pose lui-même — il ne dépend donc plus d'un événement JavaScript que certains thèmes
  n'émettent pas.

= 0.5.1 =
* Correction : le bouton de commande restait visible sur certains thèmes. Le masquage ne
  repose plus sur une classe de WooCommerce, mais sur la présence effective du formulaire
  d'alerte dans le balisage de la déclinaison — la règle appliquée est donc exactement
  « une alerte est proposée, donc pas de panier ».

= 0.5.0 =
* Nouveau module « Masquer l'ajout au panier », désactivé par défaut : retire le sélecteur
  de quantité et le bouton d'ajout au panier sur les produits et déclinaisons indisponibles
  proposant une alerte de retour en stock.

= 0.4.6 =
* Correction : en mode fenêtre modale, la fiche produit continuait d'afficher le bouton
  d'inscription. L'extension hôte y remplace son formulaire par un simple bouton d'ouverture,
  sans passer par aucun gabarit ; ce bouton est désormais remplacé lui aussi.
* Une demande portant sur une déclinaison est reconnue même par le formulaire affiché au
  niveau du produit, tant qu'aucune déclinaison n'est choisie.
* L'encart n'a plus de fond ni de bordure : il hérite simplement des styles du thème.

= 0.4.5 =
* Correction : le bouton de désabonnement n'apparaissait pas lorsque le formulaire était
  placé par le shortcode [cwginstock_subscribe_form], ce que font plusieurs thèmes. Ce
  chemin de rendu, comme trois autres, ne consulte jamais le filtre d'affichage de
  l'extension hôte. Le remplacement se fait désormais au niveau du gabarit, par lequel
  passent les dix chemins de rendu.
* Le gabarit de l'encart est surchargeable depuis le thème.

= 0.4.4 =
* La note de diagnostic indique aussi ce que le filtre d'affichage a décidé, et pour quels
  produits il a été consulté — de quoi distinguer une reconnaissance qui échoue d'un
  formulaire rendu par un autre chemin.

= 0.4.3 =
* Une note de diagnostic apparaît sous le formulaire d'inscription, visible des seules
  personnes pouvant gérer la boutique : elle indique si le visiteur est reconnu, s'il a un
  cookie, et combien de demandes existent sur le produit affiché. Désactivable.

= 0.4.2 =
* Le bouton de désabonnement apparaît désormais aussi pour un client connecté dont
  l'inscription avait été faite en tant qu'invité : l'adresse du compte, vérifiée par
  WordPress, sert à la retrouver.
* Suivre le lien de désabonnement reçu par e-mail rattache le navigateur aux autres
  demandes de la même adresse, qui deviennent gérables depuis la fiche produit.
* Le panneau Diagnostic indique pour combien d'inscriptions le bouton peut s'afficher, et
  rappelle que les inscriptions d'invités antérieures au module ne sont joignables que par
  le lien e-mail.

= 0.4.1 =
* Les réglages ne sont plus un onglet de WooCommerce : la page vit désormais sous le menu
  Instock Notifier, avec les autres écrans de l'extension. L'ancienne adresse redirige.
* Les statuts de commande déclenchant une conversion se choisissent dans une liste plutôt
  que de se saisir séparés par des virgules. Une valeur enregistrée au format précédent
  reste comprise.
* La section Brevo signale désormais que ses réglages — dont la case de consentement du
  formulaire — restent sans effet tant que le module est inactif.

= 0.4.0 =
* Nouveau module « Désabonnement » : le formulaire d'inscription est remplacé par un bouton
  pour qui est déjà inscrit, et un lien signé est mis à disposition des gabarits d'e-mail.
* Le libellé du bouton et les deux messages affichés sont réglables.
* Désabonnement immédiat et annulable en un clic ; une demande de confirmation peut être
  activée dans les réglages.
* Le désabonnement porte sur la seule déclinaison affichée : se retirer de la taille 38 ne
  touche pas la demande sur la taille 40.
* Les visiteurs non connectés sont reconnus par un cookie ne contenant qu'un identifiant
  aléatoire, jamais leur adresse e-mail.
* Le statut quitté est mémorisé même lorsque le désabonnement vient de l'administration de
  l'extension hôte ou de sa récupération de file : le rétablissement fonctionne dans tous
  les cas.
* Plus aucune alerte n'est envoyée à une personne désabonnée, même si son envoi était déjà
  en file.
* Le jeton {cwginstock_unsubscribe} est résolu : les gabarits écrits pour l'extension
  payante « Unsubscribe » fonctionnent sans modification.

= 0.3.2 =
* Une entrée « Réglages Extender » apparaît dans le menu Instock Notifier, à côté des écrans
  de l'extension. Les réglages restent un onglet de WooCommerce, mais on y accède désormais
  depuis le menu où l'on travaille.

= 0.3.1 =
* La répartition par déclinaison revient dans le pied du tableau, chaque barre
  sous sa propre colonne, au lieu d'un encart séparé où il fallait relire les
  libellés pour s'y retrouver.
* Ces totaux suivent désormais la recherche et le filtre en cours, tout en
  restant calculés sur l'ensemble des pages.

= 0.3.0 =
* Nouveau module « Demandes par taille » : écran croisant les demandes de retour en stock
  par produit et par déclinaison, avec recherche, tri, pagination, export CSV et carte de
  chaleur.
* L'attribut porté en colonnes est réglable : la page peut croiser par couleur, matière ou
  tout autre attribut, pas seulement par taille.
* Les statuts comptés sont réglables : au-delà des seules demandes en attente, il est
  possible de lire la demande totale.
* Les tailles textuelles suivent enfin l'ordre défini dans WooCommerce : XS, S, M, L, XL,
  et non l'ordre alphabétique.
* Cliquer une cellule ne liste plus que les demandes de cette déclinaison, y compris quand
  plusieurs variations la partagent.
* Un produit dont une variation a été supprimée conserve son nom.
* L'export CSV ne peut plus injecter de formule dans un tableur.

= 0.2.1 =
* Le taux de conversion occupe désormais toute la largeur du bandeau : la jauge, plus haute,
  se lit d'un coup d'œil. Libellé et valeur sont alignés de part et d'autre.
* Une jauge à taux très faible reste visible au lieu de disparaître.
* Correction : sous une locale à virgule décimale et en PHP 7.4, la largeur de la jauge
  pouvait être écrite « 12,3 % » — une valeur que le navigateur ignore.

= 0.2.0 =
* Nouveau module « Marquer Purchased » : conversion au fil de l'eau et rattrapage automatique
  sur l'historique, avec mémorisation du statut d'origine et annulation en cas de
  remboursement ou d'annulation de commande.
* L'alerte de retour en stock n'est plus envoyée à un inscrit ayant déjà acheté le produit.
* Nouveau module « Valeur des listes d'attente » : bandeau d'indicateurs au-dessus de la
  liste des inscrits.
* Nouveau module « Synchronisation Brevo », désactivé par défaut : envoi au fil de l'eau et
  rattrapage en masse, avec suivi des imports asynchrones et case de consentement optionnelle.
* Reprise transparente des données des snippets WPCode : mise en veille des modules tant
  qu'un snippet est chargé, puis migration des métadonnées.
* Le compteur d'inscrits en attente de l'extension hôte est recalculé après chaque
  conversion, pour qu'il cesse de dériver.

= 0.1.0 =
* Version initiale : structure du plugin, registre de modules, onglet de réglages WooCommerce.
* Dépendance déclarée à WooCommerce et à « Back In Stock Notifier for WooCommerce » via
  l'en-tête `Requires Plugins`, doublée d'un contrôle des versions à l'exécution.
* Couche d'intégration isolant tout le code du plugin hôte en un seul fichier.
* Panneau de diagnostic : version de l'extension hôte, seuil minimal exigé, volumétrie
  des abonnés, alerte en cas de changement de version majeure de l'hôte.
* Déclaration de compatibilité HPOS et blocs Panier/Commande.
* Mises à jour automatiques depuis GitHub.

== Upgrade Notice ==

= 0.5.2 =
Rend le masquage de l'ajout au panier indépendant du thème.

= 0.5.1 =
Corrige le masquage de l'ajout au panier sur les thèmes personnalisés.

= 0.5.0 =
Ajoute un module facultatif masquant l'ajout au panier des produits indisponibles.

= 0.4.6 =
Corrige le bouton de désabonnement en mode fenêtre modale.

= 0.4.5 =
Corrige l'absence du bouton de désabonnement selon la façon dont le formulaire est placé.

= 0.4.4 =
Complète l'aide au diagnostic du bouton de désabonnement.

= 0.4.3 =
Ajoute une aide au diagnostic du bouton de désabonnement.

= 0.4.2 =
Améliore la reconnaissance des inscrits pour le bouton de désabonnement.

= 0.4.1 =
Les réglages passent sous le menu Instock Notifier. Aucune donnée n'est modifiée.

= 0.4.0 =
Ajoute le désabonnement côté client. Pensez à insérer {unsubscribe_url} dans vos gabarits
d'e-mail : c'est le seul moyen de se désabonner pour une personne sans compte.

= 0.3.2 =
Ajoute un accès aux réglages depuis le menu Instock Notifier. Aucune donnée n'est modifiée.

= 0.3.1 =
Ajustement d'affichage de l'écran « Demandes par taille ». Aucune donnée n'est modifiée.

= 0.3.0 =
Ajoute l'écran « Demandes par taille ». Si vous utilisiez le snippet correspondant,
désactivez-le : le module reste en veille tant qu'il est chargé, et sa configuration est
reprise automatiquement.

= 0.2.1 =
Ajustement d'affichage du bandeau d'indicateurs. Aucune donnée n'est modifiée.

= 0.2.0 =
Au premier chargement, l'extension rejoue la détection d'achat sur l'historique des commandes
et reprend les données de vos anciens snippets. Désactivez ces snippets : tant qu'ils sont
chargés, les modules correspondants restent en veille.

= 0.1.0 =
Première version. Aucune fonctionnalité : uniquement le socle de l'extension.
