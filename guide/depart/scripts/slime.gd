extends CharacterBody2D

# Ces deux nombres se changent dans l'Inspector, slime par slime.
@export var vitesse: float = 30.0
@export var distance: float = 48.0

var depart: Vector2
var sens: int = 1


func _ready() -> void:
	depart = position
	# Les personnages se traversent. Sinon, deux slimes empilés se poussent hors de la salle !
	for autre in get_tree().get_nodes_in_group("vivants"):
		add_collision_exception_with(autre)


func _physics_process(_delta: float) -> void:
	velocity = Vector2(sens * vitesse, 0)
	move_and_slide()
	if position.x > depart.x + distance:
		sens = -1
	elif position.x < depart.x - distance:
		sens = 1
	if is_on_wall():
		sens = -sens


func _on_zone_degats_body_entered(body: Node2D) -> void:
	if body.has_method("prendre_degats"):
		body.prendre_degats(1)
