extends Area2D

@export_file("*.tscn") var vers: String = ""   # la salle derrière le passage
@export var nom: String = ""                   # le nom écrit au-dessus
@export var salles_a_finir: int = 0            # il reste fermé avant

var ferme: bool = false
var instants: int = 0   # temps de jeu écoulé, les pauses ne comptent pas


func _ready() -> void:
	vers = ResourceUID.ensure_path(vers)
	ferme = Aventure.salles_finies.size() < salles_a_finir
	$Nom.text = nom
	# Image 0 : fermé. Image 1 : ouvert. Image 2 : salle finie.
	$Sprite2D.frame = 0 if ferme else 2 if Aventure.salles_finies.has(vers) else 1
	# On revient de cette salle ? Le héros sort juste devant.
	var heros := get_node_or_null("../Heros")
	if heros and vers != "" and Aventure.venu_de == vers:
		heros.position = position + Vector2(0, 26)


func _physics_process(_delta: float) -> void:
	instants += 1


func _on_body_entered(body: Node2D) -> void:
	# Un héros posé sur la porte dès le départ ne la prend pas : il doit d'abord en sortir.
	if instants < 10 or not body.has_method("ramasser_rubis"):
		return
	if ferme:
		Aventure.raconter("ferme", true)
	elif vers == "":
		Aventure.raconter("vide", true)
	else:
		Aventure.aller(vers)
