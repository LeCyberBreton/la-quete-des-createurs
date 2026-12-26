extends Node

# La carte du monde reprend ses couleurs à mesure que les salles sont finies.


func _ready() -> void:
	var a_faire := 0
	var finies := 0
	var vides := 0
	for passage in get_tree().get_nodes_in_group("passages"):
		if passage.vers == "":
			vides += 1
		elif Aventure.salles_finies.has(ResourceUID.ensure_path(passage.vers)):
			finies += 1
		else:
			a_faire += 1
	$"../Sol".material.set_shader_parameter("gris", float(a_faire) / max(a_faire + finies, 1))
	Aventure.raconter("debut")
	if a_faire == 0:
		Aventure.raconter("porte" if vides > 0 else "epilogue")
