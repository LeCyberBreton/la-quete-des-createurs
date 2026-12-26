extends Area2D


func _on_body_entered(body: Node2D) -> void:
	# Est-ce que ce corps sait ramasser des rubis ? (le héros, oui !)
	if body.has_method("ramasser_rubis"):
		body.ramasser_rubis()
		queue_free()
