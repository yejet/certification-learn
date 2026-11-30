---
target: home review screen (/)
total_score: 27
max_score: 40
na_heuristics: 
p0_count: 0
p1_count: 3
target_identity: "file:/Users/estebanhernandez/.t3/projects/certification-learn/src/pages/index.astro"
target_fingerprint: "sha256:6995e1664f1ea9ea559f85872831bb7ea6b860abcd8d445fbdaf7f4d15876a48"
target_path: /Users/estebanhernandez/.t3/projects/certification-learn/src/pages/index.astro
timestamp: 2026-11-30T16-58-06Z
slug: src-pages-index-astro
---
Method: dual-agent (A: a18d51e280226277b · B: a3e345e4896d9cb3c)

## Design Health Score
| # | Heurística | Nota | Problema clave |
|---|---|---|---|
| 1 | Visibilidad del estado | 3 | Barra con cuenta regresiva, % y Resume; barras por banda sin número; readiness solo autodeclarado |
| 2 | Lenguaje del usuario | 3 | Metáfora de examen clara; cómo se gana "read" y qué es "high priority" no se explica |
| 3 | Control y libertad | 3 | Nada destructivo; no se puede desflagear desde la home |
| 4 | Consistencia | 3 | "4% known" ponderado vs "Known 2/64" sin ponderar; dos Resume; stop marcado aunque el item ya es known |
| 5 | Prevención de errores | 3 | Date picker nativo; marcador de stop contradice la barra |
| 6 | Reconocer vs recordar | 2 | 64 cuadros con solo "1"–"8"; títulos solo en title (no en táctil) |
| 7 | Flexibilidad | 2 | Sin filtros (unseen/high/missed), sin atajos, ~40 tabs hasta D4 |
| 8 | Minimalismo | 3 | Sobria; leyenda de 6 estados y tallies mal agrupados |
| 9 | Recuperación de errores | 2 | localStorage bloqueado falla en silencio |
| 10 | Ayuda | 3 | Leyenda y tooltips cubren lo básico |
| **Total** | | **27/40** | **Aceptable (alto)** |

## Especificidad
Propia del producto (review screen de examen, estado por forma de marca). Dos fallas: el peso del examen solo se lee a medias (D3 con 16 items es el bloque más grande pese a valer 10–15%) y la marca high priority parece un bisel de botón.
Detector: fuente 7 avisos (6 tamaños fuera de escala, #000 de máscara = falso positivo). HTML: 0 (no cubre CSS externo). Contraste: esquina ámbar del flag 2.05:1 sobre surface y 1.50:1 sobre cuadro leído (<3:1); seam-strong 2.58:1 en el borde del input de fecha. Sin aria-live; nombre accesible del botón de fecha no cambia al poner fecha. Sin overlay (solo Chrome headless).

## Priority Issues
1. [P1] Readiness solo autodeclarado: la práctica nunca llega a bandas ni cuadros → precisión por dominio en cada banda, marca "missed in practice", lista de fallados. clarify/shape
2. [P1] El peso del examen se contradice con la masa visual → % de banda grande, "≈2% por item", barra con x/y, D2 primero en móvil. layout
3. [P1] La grilla no responde "¿qué sigo?": cuadros anónimos, prioridad ilegible → franja "Hoy" con próximos 5 (ID, título, motivo); marca de prioridad real; caption del título al hover/focus. clarify/distill
4. [P2] La primera visita esconde el plan: fecha opcional y discreta → línea de plan "N items, M días ≈ X/día" sobre la leyenda. onboard
5. [P2] Paneles inferiores mal agrupados y Flagged enterrado en móvil → tallies a "Standing", stop con título y hace cuánto, chips de flagged arriba en móvil. layout/adapt

## Personas
Alex: sin filtros ni atajos; Next solo muestra ID. Sam: progreso por banda aria-hidden; sin aria-live; "–" como valor. Casey: títulos invisibles en táctil, flagged a 1.500px. Dev día 10: no puede ver su dominio más débil.

## Minor
"Cram path" se parte en 1024px; stop sobre item known; Read vs Unseen poco contraste; flag ámbar <3:1; borde input <3:1; nombre del botón de fecha fijo.

## Questions
¿La home debería ser el plan de hoy y no un mapa de 64? ¿"Known" debería ganarse con práctica? ¿Cuadros con área proporcional al peso?
