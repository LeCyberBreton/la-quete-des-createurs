shader_type canvas_item;

// 1 : tout est gris. 0 : toutes les couleurs.
uniform float gris : hint_range(0.0, 1.0) = 0.0;

void fragment() {
	float clarte = dot(COLOR.rgb, vec3(0.3, 0.55, 0.15)) * 0.8;
	COLOR.rgb = mix(COLOR.rgb, vec3(clarte, clarte, clarte * 1.12), gris);
}
