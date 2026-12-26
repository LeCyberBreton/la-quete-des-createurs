extends CharacterBody2D

# La vitesse du héros. Tu peux la changer ici ou dans l'Inspector.
@export var vitesse: float = 80.0
@export var label_rubis: Label

@onready var anim: AnimatedSprite2D = $AnimatedSprite2D

var rubis: int = 0
var vies: int = 3


# Godot appelle cette fonction 60 fois par seconde.
func _physics_process(_delta: float) -> void:
	var direction := Input.get_vector("gauche", "droite", "haut", "bas")
	velocity = direction * vitesse
	move_and_slide()
	mettre_a_jour_animation(direction)


func mettre_a_jour_animation(direction: Vector2) -> void:
	if direction == Vector2.ZERO:
		anim.stop()
		return
	if abs(direction.x) > abs(direction.y):
		anim.play("marche_cote")
		anim.flip_h = direction.x < 0
	elif direction.y > 0:
		anim.play("marche_bas")
	else:
		anim.play("marche_haut")


func ramasser_rubis() -> void:
	rubis += 1
	if label_rubis:
		label_rubis.text = "Rubis : " + str(rubis)


func prendre_degats(quantite: int) -> void:
	vies -= quantite
	print("Aïe ! Vies restantes : ", vies)
	# Un éclair rouge, puis le héros reprend ses couleurs.
	modulate = Color.RED
	create_tween().tween_property(self, "modulate", Color.WHITE, 0.4)
	if vies <= 0:
		get_tree().call_deferred("reload_current_scene")
