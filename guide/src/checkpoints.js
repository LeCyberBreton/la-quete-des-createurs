/* ===== POINTS DE CONTRÔLE : les scripts complets à certaines étapes ===== */
const controle = (titre, src, file) => `<details class="ctrl"><summary>📜 Point de contrôle : ${titre}</summary><p class="muted">Compare avec ton propre script, ligne par ligne. L'ordre des fonctions peut être un peu différent chez toi : ce n'est pas grave, du moment que tout y est. Les défis ne sont pas inclus.</p>${code(src, 'GDScript', file)}</details>`;

const CK_HEROS_1 = String.raw`extends CharacterBody2D

@export var vitesse: float = 80.0
@export var label_rubis: Label

@onready var anim: AnimatedSprite2D = $AnimatedSprite2D

var rubis: int = 0
var vies: int = 3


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
        get_tree().call_deferred("reload_current_scene")`;

const CK_HEROS_2 = String.raw`extends CharacterBody2D

@export var vitesse: float = 80.0

@onready var anim: AnimatedSprite2D = $AnimatedSprite2D

var invincible: bool = false
var recul := Vector2.ZERO


func _physics_process(delta: float) -> void:
    var direction := Input.get_vector("gauche", "droite", "haut", "bas")
    velocity = direction * vitesse + recul
    recul = recul.move_toward(Vector2.ZERO, 900 * delta)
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


func ramasser_rubis(nombre: int = 1) -> void:
    Global.rubis += nombre
    $SonRubis.play()


func prendre_degats(quantite: int, depuis: Vector2 = Vector2.ZERO) -> void:
    if invincible:
        return
    Global.vies -= quantite
    $SonAie.play()
    if Global.vies <= 0:
        mourir()
        return
    if depuis != Vector2.ZERO:
        recul = depuis.direction_to(global_position) * 220
    devenir_invincible()


func devenir_invincible() -> void:
    invincible = true
    var t := create_tween().set_loops(5)
    t.tween_property(anim, "modulate:a", 0.2, 0.08)
    t.tween_property(anim, "modulate:a", 1.0, 0.08)
    $TimerInvincible.start()
    await $TimerInvincible.timeout
    invincible = false


func mourir() -> void:
    Global.vies = Global.vies_max
    Global.rubis = 0
    get_tree().call_deferred("reload_current_scene")`;

const CK_HEROS_3 = String.raw`extends CharacterBody2D

enum Etat { LIBRE, ATTAQUE }

@export var vitesse: float = 80.0

@onready var anim: AnimatedSprite2D = $AnimatedSprite2D
@onready var epee: Area2D = $Epee

var etat: Etat = Etat.LIBRE
var regard := Vector2.DOWN
var invincible: bool = false
var recul := Vector2.ZERO


func _physics_process(delta: float) -> void:
    if Global.en_dialogue and etat == Etat.LIBRE:
        velocity = Vector2.ZERO
        anim.stop()
        return
    recul = recul.move_toward(Vector2.ZERO, 900 * delta)
    if etat == Etat.ATTAQUE:
        velocity = recul
        move_and_slide()
        return
    var direction := Input.get_vector("gauche", "droite", "haut", "bas")
    if direction != Vector2.ZERO:
        regard = direction_4(direction)
    if Input.is_action_just_pressed("attaque"):
        attaquer()
        return
    velocity = direction * vitesse + recul
    move_and_slide()
    mettre_a_jour_animation(direction)


func direction_4(v: Vector2) -> Vector2:
    if abs(v.x) > abs(v.y):
        return Vector2(signf(v.x), 0)
    return Vector2(0, signf(v.y))


func attaquer() -> void:
    etat = Etat.ATTAQUE
    epee.position = Vector2(0, -8) + regard * 12
    epee.set_deferred("monitoring", true)
    if regard.x != 0:
        anim.play("attaque_cote")
        anim.flip_h = regard.x < 0
    elif regard.y > 0:
        anim.play("attaque_bas")
    else:
        anim.play("attaque_haut")
    await anim.animation_finished
    epee.set_deferred("monitoring", false)
    etat = Etat.LIBRE


func _on_epee_body_entered(body: Node2D) -> void:
    if body.has_method("subir_coup"):
        body.subir_coup(1, global_position)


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


func ramasser_rubis(nombre: int = 1) -> void:
    Global.rubis += nombre
    $SonRubis.play()


func prendre_degats(quantite: int, depuis: Vector2 = Vector2.ZERO) -> void:
    if invincible:
        return
    Global.vies -= quantite
    $SonAie.play()
    if Global.vies <= 0:
        mourir()
        return
    if depuis != Vector2.ZERO:
        recul = depuis.direction_to(global_position) * 220
    devenir_invincible()


func devenir_invincible() -> void:
    invincible = true
    var t := create_tween().set_loops(5)
    t.tween_property(anim, "modulate:a", 0.2, 0.08)
    t.tween_property(anim, "modulate:a", 1.0, 0.08)
    $TimerInvincible.start()
    await $TimerInvincible.timeout
    invincible = false


func mourir() -> void:
    Global.vies = Global.vies_max
    Global.rubis = 0
    get_tree().call_deferred("reload_current_scene")`;

const CK_HEROS_6 = String.raw`extends CharacterBody2D

const SORTILEGE = preload("res://scenes/sortilege.tscn")

enum Etat { LIBRE, ATTAQUE }

@export var vitesse: float = 80.0

@onready var anim: AnimatedSprite2D = $AnimatedSprite2D
@onready var epee: Area2D = $Epee

var etat: Etat = Etat.LIBRE
var regard := Vector2.DOWN
var invincible: bool = false
var recul := Vector2.ZERO


func _ready() -> void:
    Global.equipement_change.connect(_on_equipement_change)
    _on_equipement_change()


func _process(delta: float) -> void:
    $Torche.energy = 1.0 + randf_range(-0.08, 0.08)   # monde 5
    Global.mana += 4.0 * delta                        # monde 6


func _physics_process(delta: float) -> void:
    if Global.en_dialogue and etat == Etat.LIBRE:
        velocity = Vector2.ZERO
        anim.stop()
        return
    recul = recul.move_toward(Vector2.ZERO, 900 * delta)
    if etat == Etat.ATTAQUE:
        velocity = recul
        move_and_slide()
        return
    var direction := Input.get_vector("gauche", "droite", "haut", "bas")
    if direction != Vector2.ZERO:
        regard = direction_4(direction)
    if Input.is_action_just_pressed("attaque"):
        attaquer()
        return
    if Input.is_action_just_pressed("magie"):
        lancer_sort()
    if Input.is_action_just_pressed("changer_sort"):
        Global.sort_actif = (Global.sort_actif + 1) % Global.sorts_connus.size()
        var s: Sort = Global.SORTS[Global.sorts_connus[Global.sort_actif]]
        Global.texte_flottant(s.nom, global_position)
    # La vitesse, avec le bonus d'équipement et la glace
    var cible_vitesse := direction * (vitesse + Global.bonus("bonus_vitesse"))
    if sur_la_glace():
        velocity = velocity.lerp(cible_vitesse, 0.03) + recul
    else:
        velocity = cible_vitesse + recul
    move_and_slide()
    # Pousser les blocs (monde 5)
    for i in get_slide_collision_count():
        var choc := get_slide_collision(i)
        var objet := choc.get_collider()
        if objet and objet.has_method("pousser"):
            objet.pousser(direction_4(-choc.get_normal()))
    mettre_a_jour_animation(direction)


func direction_4(v: Vector2) -> Vector2:
    if abs(v.x) > abs(v.y):
        return Vector2(signf(v.x), 0)
    return Vector2(0, signf(v.y))


func sur_la_glace() -> bool:
    var sol := get_tree().get_first_node_in_group("sol") as TileMapLayer
    if sol == null:
        return false
    var case_sol := sol.local_to_map(sol.to_local(global_position))
    var donnees := sol.get_cell_tile_data(case_sol)
    return donnees != null and donnees.get_custom_data("glissant")


func attaquer() -> void:
    etat = Etat.ATTAQUE
    epee.position = Vector2(0, -8) + regard * 12
    epee.set_deferred("monitoring", true)
    $Epee/Trainee.rotation = regard.angle()
    $Epee/Trainee.show()
    if regard.x != 0:
        anim.play("attaque_cote")
        anim.flip_h = regard.x < 0
    elif regard.y > 0:
        anim.play("attaque_bas")
    else:
        anim.play("attaque_haut")
    await anim.animation_finished
    $Epee/Trainee.hide()
    epee.set_deferred("monitoring", false)
    etat = Etat.LIBRE


func _on_epee_body_entered(body: Node2D) -> void:
    if body.has_method("subir_coup"):
        body.subir_coup(1 + int(Global.bonus("bonus_attaque")), global_position)
        Global.arret_sur_image()


func _on_equipement_change() -> void:
    var arme := Global.objet(Global.equipement["arme"])
    $Epee/Trainee.modulate = arme.teinte if arme else Color.WHITE


func lancer_sort() -> void:
    var s: Sort = Global.SORTS[Global.sorts_connus[Global.sort_actif]]
    if Global.mana < s.cout:
        Global.texte_flottant("Pas assez de mana", global_position)
        return
    Global.mana -= s.cout
    var b := SORTILEGE.instantiate()
    b.sort = s
    b.direction = regard
    b.position = position + Vector2(0, -8) + regard * 10
    get_parent().add_child(b)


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


func ramasser_rubis(nombre: int = 1) -> void:
    Global.rubis += nombre
    $SonRubis.play()


func prendre_degats(quantite: int, depuis: Vector2 = Vector2.ZERO) -> void:
    if invincible:
        return
    if randi_range(1, 100) <= Global.bonus("bonus_defense"):
        Global.texte_flottant("Bloqué !", global_position)
        return
    Global.vies -= quantite
    $SonAie.play()
    get_tree().call_group("camera", "secouer", 3.0)
    if Global.vies <= 0:
        mourir()
        return
    if depuis != Vector2.ZERO:
        recul = depuis.direction_to(global_position) * 220
    devenir_invincible()


func devenir_invincible() -> void:
    invincible = true
    var t := create_tween().set_loops(5)
    t.tween_property(anim, "modulate:a", 0.2, 0.08)
    t.tween_property(anim, "modulate:a", 1.0, 0.08)
    $TimerInvincible.start()
    await $TimerInvincible.timeout
    invincible = false


func mourir() -> void:
    Global.vies = Global.vies_max
    Global.rubis = 0
    get_tree().call_deferred("reload_current_scene")`;

const CK_GLOBAL_4 = String.raw`extends Node

signal rubis_change(total: int)
signal vies_change(total: int)
signal inventaire_change

const FICHIER := "user://sauvegarde.json"
const FICHIER_OPTIONS := "user://options.cfg"

var vies_max: int = 3
var rubis: int = 0:
    set(valeur):
        rubis = valeur
        rubis_change.emit(rubis)
var vies: int = 3:
    set(valeur):
        vies = clampi(valeur, 0, vies_max)
        vies_change.emit(vies)
var porte_arrivee: String = ""
var en_dialogue: bool = false
var inventaire: Dictionary = {}
var coffres_ouverts: Array[String] = []


func _ready() -> void:
    charger_options()


# ----- L'inventaire (monde 3) -----
func ajouter_objet(nom: String, nombre: int = 1) -> void:
    inventaire[nom] = inventaire.get(nom, 0) + nombre
    inventaire_change.emit()


func a_objet(nom: String, nombre: int = 1) -> bool:
    return inventaire.get(nom, 0) >= nombre


func retirer_objet(nom: String, nombre: int = 1) -> void:
    inventaire[nom] = inventaire.get(nom, 0) - nombre
    if inventaire[nom] <= 0:
        inventaire.erase(nom)
    inventaire_change.emit()


# ----- Nouvelle partie et sauvegarde (monde 4) -----
func nouvelle_partie() -> void:
    vies_max = 3
    vies = vies_max
    rubis = 0
    inventaire = {}
    coffres_ouverts = []
    porte_arrivee = ""
    Aventure.recommencer()


func sauvegarder() -> void:
    var donnees := {
        "salle": get_tree().current_scene.scene_file_path,
        "rubis": rubis,
        "vies": vies,
        "vies_max": vies_max,
        "inventaire": inventaire,
        "coffres_ouverts": coffres_ouverts,
        "aventure": Aventure.souvenirs(),
    }
    var f := FileAccess.open(FICHIER, FileAccess.WRITE)
    f.store_string(JSON.stringify(donnees, "\t"))
    print("Partie sauvegardée !")


func a_une_sauvegarde() -> bool:
    return FileAccess.file_exists(FICHIER)


func charger() -> void:
    if not a_une_sauvegarde():
        return
    var f := FileAccess.open(FICHIER, FileAccess.READ)
    var donnees = JSON.parse_string(f.get_as_text())
    if typeof(donnees) != TYPE_DICTIONARY:
        print("Sauvegarde abîmée...")
        return
    vies_max = int(donnees.get("vies_max", 3))
    vies = int(donnees.get("vies", 3))
    rubis = int(donnees.get("rubis", 0))
    inventaire = {}
    var sac: Dictionary = donnees.get("inventaire", {})
    for nom in sac:
        inventaire[nom] = int(sac[nom])
    coffres_ouverts.assign(donnees.get("coffres_ouverts", []))
    Aventure.reprendre(donnees.get("aventure", {}))
    Transition.changer_scene(donnees.get("salle", "res://scenes/carte.tscn"))


# ----- Les options (monde 4) -----
func lire_volume(bus: String) -> float:
    return db_to_linear(AudioServer.get_bus_volume_db(AudioServer.get_bus_index(bus)))


func regler_volume(bus: String, valeur: float) -> void:
    AudioServer.set_bus_volume_db(AudioServer.get_bus_index(bus), linear_to_db(valeur))


func sauver_options() -> void:
    var cfg := ConfigFile.new()
    cfg.set_value("son", "musique", lire_volume("Musique"))
    cfg.set_value("son", "effets", lire_volume("Effets"))
    cfg.save(FICHIER_OPTIONS)


func charger_options() -> void:
    var cfg := ConfigFile.new()
    if cfg.load(FICHIER_OPTIONS) == OK:
        regler_volume("Musique", cfg.get_value("son", "musique", 1.0))
        regler_volume("Effets", cfg.get_value("son", "effets", 1.0))`;

const CK_GLOBAL_6 = String.raw`extends Node

signal rubis_change(total: int)
signal vies_change(total: int)
signal inventaire_change
signal equipement_change
signal mana_change(valeur: float)

const FICHIER := "user://sauvegarde.json"
const FICHIER_OPTIONS := "user://options.cfg"
const TEXTE_FLOTTANT = preload("res://scenes/texte_flottant.tscn")

# Le catalogue des objets (une ligne par fiche .tres qui existe vraiment !)
const OBJETS := {
    "herbe_lune": preload("res://objets/herbe_lune.tres"),
    "braise": preload("res://objets/braise.tres"),
    "larme_givre": preload("res://objets/larme_givre.tres"),
    "plume_orage": preload("res://objets/plume_orage.tres"),
    "pierre_racine": preload("res://objets/pierre_racine.tres"),
    "souffle": preload("res://objets/souffle.tres"),
    "epee_givre": preload("res://objets/epee_givre.tres"),
    "armure_ecailles": preload("res://objets/armure_ecailles.tres"),
    "amulette_vent": preload("res://objets/amulette_vent.tres"),
    "cle": preload("res://objets/cle.tres"),
    "potion": preload("res://objets/potion.tres"),
}

# Les sorts de base et les sorts fusionnés
const SORTS := {
    "flamme": preload("res://sorts/flamme.tres"),
    "givre": preload("res://sorts/givre.tres"),
    "eclair": preload("res://sorts/eclair.tres"),
    "roc": preload("res://sorts/roc.tres"),
    "rafale": preload("res://sorts/rafale.tres"),
    "vapeur": preload("res://sorts/vapeur.tres"),
    "lave": preload("res://sorts/lave.tres"),
    "tornade_feu": preload("res://sorts/tornade_feu.tres"),
    "cristal_tonnerre": preload("res://sorts/cristal_tonnerre.tres"),
    "tempete": preload("res://sorts/tempete.tres"),
    "blizzard": preload("res://sorts/blizzard.tres"),
    "tempete_sable": preload("res://sorts/tempete_sable.tres"),
}

const FUSIONS := {
    "feu+glace": "vapeur",
    "feu+terre": "lave",
    "feu+vent": "tornade_feu",
    "foudre+glace": "cristal_tonnerre",
    "foudre+vent": "tempete",
    "glace+vent": "blizzard",
    "terre+vent": "tempete_sable",
}

var vies_max: int = 3
var rubis: int = 0:
    set(valeur):
        rubis = valeur
        rubis_change.emit(rubis)
var vies: int = 3:
    set(valeur):
        vies = clampi(valeur, 0, vies_max)
        vies_change.emit(vies)
var porte_arrivee: String = ""
var en_dialogue: bool = false
var inventaire: Dictionary = {}
var coffres_ouverts: Array[String] = []
var equipement: Dictionary = {"arme": "", "armure": "", "accessoire": ""}
var mana_max: float = 50.0
var mana: float = 50.0:
    set(v):
        mana = clampf(v, 0.0, mana_max)
        mana_change.emit(mana)
var sorts_connus: Array[String] = ["flamme"]
var sort_actif: int = 0


func _ready() -> void:
    charger_options()


# ----- L'inventaire (monde 3) -----
func ajouter_objet(nom: String, nombre: int = 1) -> void:
    inventaire[nom] = inventaire.get(nom, 0) + nombre
    inventaire_change.emit()


func a_objet(nom: String, nombre: int = 1) -> bool:
    return inventaire.get(nom, 0) >= nombre


func retirer_objet(nom: String, nombre: int = 1) -> void:
    inventaire[nom] = inventaire.get(nom, 0) - nombre
    if inventaire[nom] <= 0:
        inventaire.erase(nom)
    inventaire_change.emit()


# ----- Nouvelle partie et sauvegarde (mondes 4 et 6) -----
func nouvelle_partie() -> void:
    vies_max = 3
    vies = vies_max
    rubis = 0
    inventaire = {}
    coffres_ouverts = []
    porte_arrivee = ""
    Aventure.recommencer()
    equipement = {"arme": "", "armure": "", "accessoire": ""}
    mana_max = 50.0
    mana = mana_max
    sorts_connus = ["flamme"]
    sort_actif = 0


func sauvegarder() -> void:
    var donnees := {
        "salle": get_tree().current_scene.scene_file_path,
        "rubis": rubis,
        "vies": vies,
        "vies_max": vies_max,
        "inventaire": inventaire,
        "coffres_ouverts": coffres_ouverts,
        "aventure": Aventure.souvenirs(),
        "equipement": equipement,
        "mana_max": mana_max,
        "sorts_connus": sorts_connus,
    }
    var f := FileAccess.open(FICHIER, FileAccess.WRITE)
    f.store_string(JSON.stringify(donnees, "\t"))
    print("Partie sauvegardée !")


func a_une_sauvegarde() -> bool:
    return FileAccess.file_exists(FICHIER)


func charger() -> void:
    if not a_une_sauvegarde():
        return
    var f := FileAccess.open(FICHIER, FileAccess.READ)
    var donnees = JSON.parse_string(f.get_as_text())
    if typeof(donnees) != TYPE_DICTIONARY:
        print("Sauvegarde abîmée...")
        return
    vies_max = int(donnees.get("vies_max", 3))
    vies = int(donnees.get("vies", 3))
    rubis = int(donnees.get("rubis", 0))
    inventaire = {}
    var sac: Dictionary = donnees.get("inventaire", {})
    for nom in sac:
        inventaire[nom] = int(sac[nom])
    coffres_ouverts.assign(donnees.get("coffres_ouverts", []))
    var eq: Dictionary = donnees.get("equipement", {})
    for emplacement in equipement:
        equipement[emplacement] = str(eq.get(emplacement, ""))
    mana_max = float(donnees.get("mana_max", 50.0))
    mana = mana_max
    sorts_connus.assign(donnees.get("sorts_connus", ["flamme"]))
    sort_actif = 0
    Aventure.reprendre(donnees.get("aventure", {}))
    Transition.changer_scene(donnees.get("salle", "res://scenes/carte.tscn"))


# ----- Les options (monde 4) -----
func lire_volume(bus: String) -> float:
    return db_to_linear(AudioServer.get_bus_volume_db(AudioServer.get_bus_index(bus)))


func regler_volume(bus: String, valeur: float) -> void:
    AudioServer.set_bus_volume_db(AudioServer.get_bus_index(bus), linear_to_db(valeur))


func sauver_options() -> void:
    var cfg := ConfigFile.new()
    cfg.set_value("son", "musique", lire_volume("Musique"))
    cfg.set_value("son", "effets", lire_volume("Effets"))
    cfg.save(FICHIER_OPTIONS)


func charger_options() -> void:
    var cfg := ConfigFile.new()
    if cfg.load(FICHIER_OPTIONS) == OK:
        regler_volume("Musique", cfg.get_value("son", "musique", 1.0))
        regler_volume("Effets", cfg.get_value("son", "effets", 1.0))


# ----- Le « juice » (monde 5) -----
func arret_sur_image(duree: float = 0.06) -> void:
    Engine.time_scale = 0.05
    await get_tree().create_timer(duree, true, false, true).timeout
    Engine.time_scale = 1.0


# ----- Objets, crafting et équipement (monde 6) -----
func objet(id: String) -> Objet:
    return OBJETS.get(id)


func texte_flottant(message: String, ou: Vector2) -> void:
    var l := TEXTE_FLOTTANT.instantiate()
    l.text = message
    l.position = ou + Vector2(-20, -16)
    get_tree().current_scene.call_deferred("add_child", l)


func peut_fabriquer(r: Recette) -> bool:
    for id in r.ingredients:
        if not a_objet(id, r.ingredients[id]):
            return false
    return true


func fabriquer(r: Recette) -> bool:
    if not peut_fabriquer(r):
        return false
    for id in r.ingredients:
        retirer_objet(id, r.ingredients[id])
    ajouter_objet(r.resultat.id, r.nombre_resultat)
    return true


func equiper(o: Objet) -> void:
    if not o.categorie in equipement:
        return
    equipement[o.categorie] = o.id
    equipement_change.emit()


func bonus(stat: String) -> float:
    var total := 0.0
    for emplacement in equipement:
        var o := objet(equipement[emplacement])
        if o:
            total += o.get(stat)
    return total


# ----- La fusion des magies (monde 6) -----
func cle_fusion(a: String, b: String) -> String:
    var duo: Array[String] = [a, b]
    duo.sort()
    return "+".join(duo)


func fusionner(a: Sort, b: Sort) -> Sort:
    if a == b:
        return null
    var cle := cle_fusion(a.element, b.element)
    if not FUSIONS.has(cle):
        return null
    var id_nouveau: String = FUSIONS[cle]
    if not id_nouveau in sorts_connus:
        sorts_connus.append(id_nouveau)
    return SORTS[id_nouveau]`;
