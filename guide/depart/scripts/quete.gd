extends Node

# La quête d'une salle : ramasser tous les nodes du groupe « tresors ».
@export var cle: String = ""   # « plaine » raconte « plaine_debut » puis « plaine_fin »

var total: int = 0
var reste: int = 0


func _ready() -> void:
	total = compter()
	reste = total
	if Aventure.salles_finies.has(ici()):
		colorier(0.0)
	else:
		colorier(1.0)
		Aventure.raconter(cle + "_debut")


func _process(_delta: float) -> void:
	if compter() == reste:
		return
	reste = compter()
	if Aventure.salles_finies.has(ici()):
		return
	colorier(minf(float(reste) / maxi(total, 1), 1.0))
	if reste == 0:
		Aventure.salles_finies[ici()] = true
		Aventure.raconter(cle + "_fin")


func compter() -> int:
	return get_tree().get_nodes_in_group("tresors").size()


func ici() -> String:
	return owner.scene_file_path


# gris = 1 : tout est gris. gris = 0 : toutes les couleurs.
func colorier(gris: float) -> void:
	var sol := get_node_or_null("../Sol")
	if sol and sol.material:
		sol.material.set_shader_parameter("gris", gris)
