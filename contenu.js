// Tous les textes du jeu. Une ligne = une carte. « A / B » pour les dilemmes. « @30 » = minuteur en secondes.
const L = s => s.trim().split('\n').map(x => x.trim());
window.CONTENU = {
qui: L(`Qui a fait le premier pas ?
Qui s'endort toujours en premier devant un film ?
Qui prend le plus de place dans le lit ?
Qui dit « j'arrive » sans avoir mis ses chaussures ?
Qui survivrait le plus longtemps sur une île déserte ?
Qui a la pire mauvaise foi en pleine dispute ?
Qui est le plus romantique, preuves à l'appui ?
Qui pleure devant les dessins animés ?
Qui finit l'assiette de l'autre ?
Qui choisit le restaurant après quarante minutes de débat ?
Qui garde le mieux un secret ?
Qui chante le plus faux, avec le plus de conviction ?
Qui adopterait un troisième chat sans prévenir ?
Qui s'excuse en premier ?
Qui a le plus de charme au réveil ?
Qui passe le plus de temps sur son téléphone ?
Qui serait le meilleur espion ?
Qui a dit « je t'aime » en premier ?
Qui vole la couverture ?
Qui se perd même avec le GPS ?
Qui embrasse le mieux ?
Qui dépense le plus en choses « indispensables » ?
Qui fait le plus rire l'autre ?
Qui a eu le coup de foudre le plus évident ?`),
pref: L(`Un week-end sans téléphone / Un week-end sans sortir du lit
Revivre notre premier rendez-vous / Connaître notre dixième anniversaire
Un petit déjeuner au lit / Un dîner aux chandelles
Partir demain sans destination / Préparer six mois un voyage parfait
Lire dans mes pensées une heure / Que je lise dans les tiennes
Une lettre d'amour / Une surprise organisée en secret
Danser sous la pluie / Danser dans la cuisine
Un massage d'une heure / Une heure de baisers
Ne plus jamais cuisiner / Ne plus jamais faire la vaisselle
Une cabane dans les bois / Une chambre avec vue sur la mer
Un baiser devant tout le monde / Un mot doux glissé à l'oreille
Se rencontrer à quinze ans / Se rencontrer à soixante ans
Un bain à deux / Une nuit à la belle étoile
Toujours savoir quand je mens / Toujours savoir quoi m'offrir
Un tatouage assorti / Un pull assorti pour dix ans
Une dispute réglée en riant / Une dispute réglée au lit
Karaoké devant des inconnus / Dîner improvisé chez tes parents
Me séduire à nouveau de zéro / Être séduit comme au premier soir
Un message tendre chaque matin / Un baiser surprise chaque soir
Vivre un an à l'étranger / Rénover la maison de nos rêves`),
souv: L(`Racontez votre première rencontre, une phrase chacun, à tour de rôle.
Quel détail de notre premier baiser n'as-tu jamais oublié ?
Quelle a été notre plus belle journée ordinaire ?
Quel fou rire nous a mis le plus dans l'embarras ?
Quelle chanson te ramène immédiatement à nous ?
Retrouvez la plus ancienne photo de vous deux. Que se passait-il juste avant ?
Quel voyage referais-tu à l'identique ?
Quel est le repas raté dont on parle encore ?
À quel moment as-tu su que c'était sérieux ?
Quelle épreuve nous a rendus plus solides ?
Quel cadeau t'a le plus touché, et pourquoi ?
Qu'as-tu pensé de moi la première heure ? Sois honnête.
Quel endroit devrait porter une plaque à notre nom ?
Quelle habitude à nous deux est née par hasard ?
Imitez l'autre lors de votre premier rendez-vous.
Quel souvenir aimerais-tu mettre en bouteille ?`),
nuit: L(`De quoi as-tu le plus besoin en ce moment, sans oser le demander ?
Quand te sens-tu le plus aimé par moi ?
Quelle peur gardes-tu d'habitude pour toi ?
Qu'est-ce qui a changé en toi depuis nous ?
Quel rêve as-tu mis de côté et voudrais-tu reprendre ?
Qu'est-ce que je fais qui t'apaise immédiatement ?
Y a-t-il une dispute que tu n'as pas tout à fait digérée ?
À quoi ressemble une vie réussie, pour toi ?
Qu'aimerais-tu qu'on ose davantage ?
Quelle part de ton enfance vois-tu encore chez toi ?
De quoi es-tu fier, sans jamais le dire ?
Que voudrais-tu que je comprenne mieux ?
Où nous vois-tu dans dix ans, un mardi soir ?
Quel compliment as-tu du mal à croire ?
Qu'est-ce qui te manque quand je ne suis pas là ?
Quelle promesse voudrais-tu qu'on se fasse ce soir ?`),
v: [L(`Quelle est ta plus petite manie que je n'ai pas remarquée ?
Quel est le dernier mensonge innocent que tu m'as dit ?
Quelle tenue de moi préfères-tu ?
Qu'as-tu raconté de moi à tes amis au début ?
Quel est ton moment préféré de nos journées ?
Quelle célébrité te faisait rêver à quinze ans ?
Qu'est-ce qui t'agace chez moi, mais qui te manquerait ?
Quel surnom n'as-tu jamais osé me donner ?`),
L(`Quand as-tu été jaloux pour la dernière fois ?
Quel message as-tu écrit, puis effacé avant de me l'envoyer ?
Qu'as-tu remarqué en premier chez moi ? La vraie réponse.
Quel est le geste qui te fait fondre à chaque fois ?
Où aimerais-tu que je t'embrasse, là, maintenant ?
Quel compliment attends-tu depuis longtemps ?
As-tu déjà fait semblant d'aimer un de mes cadeaux ?
Quel rendez-vous rêves-tu que j'organise ?`),
L(`Qu'est-ce que je porte qui te déconcentre à coup sûr ?
Quel baiser de nous deux te revient le plus souvent ?
Quel endroit insolite t'a déjà donné des idées ?
Raconte un rêve où j'étais, sans rien censurer.
Qu'aimerais-tu que je te murmure plus souvent ?
Quel est ton point faible, celui que je devrais exploiter ?
Lumière allumée ou éteinte, et pourquoi ?
Quelle envie n'as-tu pas encore osé me confier ?`)],
a: [L(`Imite ma façon de téléphoner. @30
Regarde-moi dans les yeux sans rire. @30
Fais-moi trois compliments commençant par la même lettre.
Dessine mon portrait les yeux fermés. @60
Danse un slow avec moi, sans musique. @60
Parle comme un chat noble jusqu'à ton prochain tour.
Embrasse-moi la main comme dans un film d'époque.
Chante notre chanson. La justesse est facultative. @30`),
L(`Masse-moi les épaules. @60
Embrasse-moi à un endroit que tu n'embrasses jamais.
Écris un mot dans mon dos du bout du doigt, je dois deviner.
Rejoue notre premier baiser.
Murmure-moi quelque chose que personne d'autre ne doit entendre.
Prends-moi dans tes bras sans un mot. @60
Laisse-moi choisir ta tenue de demain.
Séduis-moi comme si nous venions de nous rencontrer. @60`),
L(`Embrasse-moi dans le cou, très lentement. @30
Approche tes lèvres des miennes sans les toucher. @30
Bande-moi les yeux et embrasse-moi où tu veux. @60
Retire un vêtement de ton choix.
Masse-moi le dos, de la nuque au bas du dos. @120
Donne-moi le baiser que tu gardes pour la fin de soirée.
Je te guide avec ma main, tu suis. @60
Décris la suite de la soirée au creux de mon oreille. @30`)],
defi: [L(`Envoie-moi une photo de quelque chose qui te fait penser à moi.
Prépare-moi mon petit déjeuner préféré demain.
Écris-moi un message de trois lignes, comme en 1890.
Cache un mot doux que je trouverai dans la journée.
Fais-moi découvrir une chanson ce soir.
Prends en charge ma corvée la plus détestée.
Organise vingt minutes de promenade sans téléphone.
Appelle-moi juste pour me dire une chose gentille.`),
L(`Organise un rendez-vous surprise cette semaine.
Offre-moi dix minutes de massage ce soir.
Accueille-moi ce soir avec un baiser de cinéma.
Écris cinq raisons pour lesquelles tu m'as choisi.
Invite-moi à danser dans la cuisine.
Reproduis notre premier rendez-vous, même maladroitement.
Passe la soirée à répondre oui à mes propositions raisonnables.
Dîner aux bougies. Les pâtes sont recevables.`),
L(`Envoie-moi un message qui me fera rougir en public.
Fais couler un bain pour deux.
Porte ce soir la tenue que je préfère.
Embrasse-moi une minute entière avant de dire bonsoir.
Laisse-moi un indice par heure sur ta soirée idéale.
Ce soir, tu mènes. Je ne pose aucune question.
Donne-moi rendez-vous dans la chambre, avec une invitation écrite.
Massage à l'huile, lumière basse, téléphones dehors.`)],
jour: L(`Quel petit geste de l'autre t'a fait du bien récemment ?
Si on partait ce soir, où irait-on ?
Quel mot résume notre semaine ?
Quelle qualité de l'autre voudrais-tu lui emprunter ?
Quel plat nous représente le mieux ?
Qu'as-tu hâte de vivre avec l'autre ?
Quel est ton souvenir préféré de ce mois-ci ?
De quoi voudrais-tu qu'on rie encore dans vingt ans ?
Quelle serait la bande-son de notre couple ?
Qu'as-tu appris de l'autre cette année ?
Quel serait le titre du film de notre vie ?
Quelle petite chose te rend heureux à la maison ?
Quel talent caché de l'autre mérite d'être connu ?
Quelle tradition devrions-nous inventer ?
À quel moment as-tu pensé à l'autre aujourd'hui ?
Quel serait ton dimanche parfait à deux ?
Quel compliment n'as-tu pas fait depuis trop longtemps ?
Quel objet de la maison raconte le mieux notre histoire ?
Que ferais-tu d'une journée de plus par semaine, à deux ?
Quel défaut de l'autre trouves-tu secrètement adorable ?
Quelle aventure devrait-on tenter avant la fin de l'année ?
De quoi aimerais-tu qu'on parle plus souvent ?
Quel endroit de la ville est « à nous » ?
Quand t'es-tu senti vraiment soutenu par l'autre ?
Quelle phrase de l'autre te fait toujours sourire ?
Si nos deux chats parlaient, que diraient-ils de nous ?
Quel projet voudrais-tu commencer ensemble ?
Qu'est-ce qui t'a donné envie de rester ?
Quel est le meilleur conseil que l'autre t'ait donné ?
Pour quoi veux-tu dire merci aujourd'hui ?`)
};
