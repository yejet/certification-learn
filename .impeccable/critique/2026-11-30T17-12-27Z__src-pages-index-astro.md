---
target: home review screen (/), after rework
total_score: 25
max_score: 40
na_heuristics: 
p0_count: 0
p1_count: 3
target_identity: "file:/Users/estebanhernandez/.t3/projects/certification-learn/src/pages/index.astro"
target_fingerprint: "sha256:1106c3550ce77bbd8c846d9631dd131ecf85cab76d1a6b199f9c766a7442d78b"
target_path: /Users/estebanhernandez/.t3/projects/certification-learn/src/pages/index.astro
timestamp: 2026-11-30T17-12-27Z
slug: src-pages-index-astro
---
Method: dual-agent (A: a05b81a8aba71014d · B: a477c5989c00d9820)

## Design Health Score
| # | Heurística | Nota | Problema clave |
|---|---|---|---|
| 1 | Visibilidad del estado | 3 | Ritmo, stats por dominio y resume visibles; bajo 60rem la barra muestra "8" y "15%" sin etiqueta |
| 2 | Lenguaje del usuario | 3 | Copy honesto; "Review screen" dice poco a quien no conoce Pearson VUE |
| 3 | Control y libertad | 2 | No se puede marcar/saltar un pick desde la home; Unflag sin deshacer; filtro se pierde al recargar |
| 4 | Consistencia | 2 | Next de la barra y Study next usan reglas distintas; "Weak in practice" vs "Practice disagrees"; dos inputs de fecha; DESIGN.md desfasado |
| 5 | Prevención de errores | 3 | Unflag es la única acción con pérdida |
| 6 | Reconocer vs recordar | 2 | En táctil los cuadros son números anónimos; leyenda de 7 marcas |
| 7 | Flexibilidad | 2 | Sin atajos ni sesión de práctica desde Study next; filtro no va en la URL |
| 8 | Minimalismo | 3 | Días y % known duplicados; huecos bajo bandas cortas |
| 9 | Recuperación | 3 | Aviso de storage bloqueado |
| 10 | Ayuda | 2 | La definición de "weak" (<60%) desaparece cuando hay items débiles |
| **Total** | | **25/40** | **Aceptable** |

## Priority Issues
1. [P1] Next de la barra y Study next pueden recomendar cosas distintas → un solo módulo de picks.
2. [P1] El plan y Study next no están conectados (7/día vs 5 picks; débiles no cuentan; sin "hecho hoy") → cuota diaria con progreso.
3. [P1] El tamaño de la grilla sigue engañando sobre el peso (D3 la columna más alta).
4. [P2] Filas de Study next parecen checkboxes y no se pueden accionar.
5. [P2] Pantallas chicas pierden significado (barra sin etiquetas, cuadros anónimos, leyenda larga).

Detector: .today border-top 3px en caja redondeada (real); side-tab en barra roja de weak (falso positivo, marca de estado); #000 de máscara (falso positivo). Contraste: flag sobre cuadro leído 2.48:1; flag sobre ground 3.16 (justo). Tab order ≠ orden visual en móvil (bandas reordenadas con CSS order).
