extends CanvasLayer

# Ce script accompagne tout le jeu : il affiche les bulles et retient les salles finies.
# Les textes, eux, sont dans histoire.gd.
const Histoire = preload("res://scripts/histoire.gd")

var salles_finies := {}
var venu_de := ""
var deja_dit := {}
var lignes: Array = []
var bulle := Panel.new()
var texte := Label.new()


func _ready() -> void:
	layer = 10
	ThemeDB.get_default_theme().default_font = load("res://art/police.woff2")   # l'écriture en pixels
	process_mode = Node.PROCESS_MODE_ALWAYS   # les bulles marchent pendant la pause
	var fond := StyleBoxFlat.new()
	fond.bg_color = Color("120c2c")
	fond.border_color = Color("ffc94a")
	fond.set_border_width_all(1)
	bulle.add_theme_stylebox_override("panel", fond)
	bulle.position = Vector2(6, 124)
	bulle.size = Vector2(308, 50)
	texte.position = Vector2(8, 6)
	texte.size = Vector2(292, 38)
	texte.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	texte.add_theme_font_size_override("font_size", 8)
	texte.add_theme_constant_override("line_spacing", 4)
	bulle.add_child(texte)
	add_child(bulle)
	bulle.hide()


# Raconte un morceau de l'histoire, une seule fois (sauf si encore vaut true).
func raconter(cle: String, encore: bool = false) -> void:
	if deja_dit.has(cle) and not encore:
		return
	deja_dit[cle] = true
	lignes.append_array(Histoire.TEXTES.get(cle, []))
	if not bulle.visible:
		suivante()


func suivante() -> void:
	if lignes.is_empty():
		bulle.hide()
		get_tree().paused = false
		return
	get_tree().paused = true
	texte.text = lignes.pop_front()
	texte.visible_characters = 0
	bulle.show()


func _process(delta: float) -> void:
	if not bulle.visible:
		return
	get_tree().paused = true   # tant qu'une bulle parle, le jeu attend
	# Les lettres arrivent une par une.
	if texte.visible_ratio < 1.0:
		texte.visible_ratio += delta * 45.0 / texte.text.length()


func _input(event: InputEvent) -> void:
	if not bulle.visible:
		return
	var clic: bool = event is InputEventMouseButton and event.pressed
	if event.is_action_pressed("ui_cancel"):
		get_viewport().set_input_as_handled()
		lignes.clear()
		suivante()
	elif clic or event.is_action_pressed("ui_accept"):
		get_viewport().set_input_as_handled()   # cette touche a déjà servi
		if texte.visible_ratio < 1.0:
			texte.visible_ratio = 1.0
		else:
			suivante()


func aller(scene: String) -> void:
	venu_de = get_tree().current_scene.scene_file_path
	get_tree().call_deferred("change_scene_to_file", scene)


# Ces trois fonctions serviront au monde 4, pour les parties sauvegardées.
func recommencer() -> void:
	reprendre({})


func souvenirs() -> Dictionary:
	return {"salles_finies": salles_finies, "deja_dit": deja_dit}


func reprendre(anciens: Dictionary) -> void:
	salles_finies = anciens.get("salles_finies", {}).duplicate()
	deja_dit = anciens.get("deja_dit", {}).duplicate()
	venu_de = ""
	lignes.clear()
	bulle.hide()
