extends RefCounted

# TOUTE L'HISTOIRE DU JEU EST ICI. Change ce que tu veux entre les guillemets !
# Une ligne = une bulle. Chaque ligne finit par une virgule.
const TEXTES = {
	"debut": [
		"NOM_DE_LA_FEE : NOM_DU_HEROS ! Enfin ! Regarde l'île... Toute grise !",
		"NOM_DE_LA_FEE : Un inconnu a éparpillé les rubis. Sans eux, plus de couleurs.",
		"NOM_DE_LA_FEE : Trois passages. Des rubis derrière. Et des slimes, désolée.",
	],
	"plaine_debut": [
		"NOM_DE_LA_FEE : La Plaine était verte, avant. Ramasse les rubis, pour voir !",
	],
	"plaine_fin": [
		"NOM_DE_LA_FEE : Les couleurs ! Elles reviennent !",
		"NOM_DE_LA_FEE : Attends... Il y a un mot par terre.",
		"« NE RAMASSE PAS LES RUBIS. C'EST POUR TON BIEN. » Signé : S.G.",
	],
	"marais_debut": [
		"NOM_DE_LA_FEE : Le Marais. Ne tombe pas à l'eau, elle est gelée.",
	],
	"marais_fin": [
		"NOM_DE_LA_FEE : Encore un mot, tout collant...",
		"« ARRÊTE ! QUAND TOUT SERA EN COULEURS, IL TE VERRA. » Signé : S.G.",
		"NOM_DE_LA_FEE : Qui ça, « IL » ?",
	],
	"ruines_debut": [
		"NOM_DE_LA_FEE : Ce slime est... grand. Très grand. On fait le tour ?",
	],
	"ruines_fin": [
		"NOM_DE_LA_FEE : C'était le dernier rubis. Tu as senti ? Le sol a tremblé.",
		"NOM_DE_LA_FEE : Ça venait de la carte. Vite !",
	],
	"porte": [
		"NOM_DE_LA_FEE : Un quatrième passage ! Il n'était pas ouvert, avant.",
	],
	"vide": [
		"NOM_DE_LA_FEE : Derrière, il n'y a rien du tout. Pas de sol. Pas de murs.",
		"NOM_DE_LA_FEE : Cette salle n'existe pas encore. Elle attend quelqu'un qui sache créer.",
		"NOM_DE_LA_FEE : ... Pourquoi tu crois que je te regarde ?",
	],
	"ferme": [
		"NOM_DE_LA_FEE : Fermé. Il faut d'abord finir les autres salles.",
	],
	"epilogue": [
		"NOM_DE_LA_FEE : Toute l'île est en couleurs. Même la salle que TU as créée !",
		"NOM_DE_LA_FEE : Mais au loin, une lune noire s'est tournée vers nous...",
	],
}
