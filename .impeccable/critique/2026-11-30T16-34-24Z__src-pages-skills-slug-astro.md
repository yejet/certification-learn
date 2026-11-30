---
target: skill page /skills/d1-1 (template for all skill pages)
total_score: 22
max_score: 40
na_heuristics: 
p0_count: 0
p1_count: 3
target_identity: "file:/Users/estebanhernandez/.t3/projects/certification-learn/src/pages/skills/[slug].astro"
target_fingerprint: "sha256:234646643a61446ca3fa2785ecc217f3f94e5f33223b37be8700068dee5c31da"
target_path: /Users/estebanhernandez/.t3/projects/certification-learn/src/pages/skills/[slug].astro
timestamp: 2026-11-30T16-34-24Z
slug: src-pages-skills-slug-astro
closed: true
---
Method: dual-agent (A: a42586054efa646c3 · B: a8f3314bb4a504eeb)

## Design Health Score
| # | Heurística | Nota | Problema clave |
|---|---|---|---|
| 1 | Visibilidad del estado | 2 | En ~19.000px no se ve en qué item estás ni cuántos faltan; "read" se marca en silencio al pasar con scroll |
| 2 | Lenguaje del usuario | 3 | Vocabulario de examen correcto; "Priority: High" en los 4 items de D1.1 no aporta señal |
| 3 | Control y libertad | 2 | Sin volver al índice, sin item anterior/siguiente; solo top de página o pager final |
| 4 | Consistencia | 2 | Cuadros .mk del índice parecen checkboxes; borde punteado = "secundario" pero Outside siempre abierto; "Next" de la barra vs pager apuntan a sitios distintos |
| 5 | Prevención de errores | 3 | Toggles reversibles; el auto-read infla el progreso |
| 6 | Reconocer vs recordar | 2 | Índice, Practice y "I know this" solo arriba; regla y su trampa a 2.000–3.000px |
| 7 | Flexibilidad | 1 | Sin atajos, sin vista "solo reglas + trampas", sin colapsar |
| 8 | Minimalismo | 2 | Reglas, tablas y trampas se repiten; 13 cajas rojas compiten con Rules |
| 9 | Recuperación de errores | 3 | Poca superficie de error; estado "Not written yet" honesto |
| 10 | Ayuda | 2 | Procedencia excelente; nada explica los cuadros del índice ni el auto-read |
| **Total** | | **22/40** | **Aceptable** |

## Veredicto de especificidad
Cabeza de item propia del producto (caja de ID que se invierte, flag ámbar, cuota mono); cuerpo = artículo Markdown genérico (H3, tabla, callout rojo, nota punteada). Faltan las promesas del contrato en el cuerpo: cero enlaces de servicios a Compare en los 14 MDX; el "folded flag" solo existe en localStorage.
Detector: fuente limpia (exit 0, 4 avisos de tokens). HTML construido: 77 hallazgos; reales: flat-type-hierarchy (salto 1.20 < 1.25). Falsos positivos: cramped-padding en .table-wrap/.toc, colores de Shiki, #000 de máscara. Sin overlay: solo Chrome headless.

## Priority Issues
1. [P1] Sin orientación ni contexto de item en páginas de 20+ pantallas → cabecera de item sticky (ID, título corto, toggles, ant/sig) o "D1.1.3 · 3 de 4" en la barra. layout
2. [P1] Los items terminan sin veredicto ni práctica → pie de item con "I know this / Flag / Practicar este item"; Practice junto al pager; read solo explícito o con umbral real. layout
3. [P1] Jerarquía invertida: trampas gritan más que reglas y viven lejos → Rules más fuerte; trampas agrupadas en un bloque "Exam traps (n)" justo debajo de Rules; bold solo en cue→respuesta. typeset + distill
4. [P2] Divulgación progresiva casi sin uso → modo "solo reglas + trampas" por página; Outside como etiqueta de procedencia, no caja punteada; código largo plegable. distill
5. [P2] Tablas de comparación rotas en móvil (3ª columna cortada, code desborda) → filas apiladas con data-label o pista de scroll; overflow-wrap en code; menos padding anidado. adapt

## Persona red flags
- Alex: sin atajos; sin vista condensada; dos "next" ambiguos.
- Casey: acciones arriba, fuera de la zona del pulgar; tablas cortadas; botones de 40px.
- Sam: 13 landmarks "Exam trap" idénticos; botones Flag/Known sin nombre de item.
- Crammer de 2 semanas: la vía rápida (reglas+trampas) no se puede aislar; nada pone a prueba la memoria; servicios sin enlace a Compare; "read" inflado.

## Minor
Cuadros .mk parecen checkboxes clicables; sin aria-current en la nav en páginas de skill; lede en ink-2 apagado; H3, rules-h y trap-h al mismo tamaño; "~1.8%" con falsa precisión; botones sin nombre del item.

## Questions
¿Y si la página abre en modo cram (reglas+trampas) y la tabla/prosa es la capa expandible? ¿La trampa debería vivir dentro de la regla que rompe? ¿"I know this" debería exigir un mini recall antes?
