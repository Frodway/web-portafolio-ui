# Portafolio como sistema — Francisco Rodway

Adaptación del contenido v1 para presentarlo como un **sistema documentado**, no como una landing.
El contenido es el mismo; cambia la forma: cada sección se trata como un nodo del sistema, con identificador, estado, metadatos y relaciones con los demás nodos.

Prototipo navegable de referencia: `docs/prototipo-sistema.html`.

---

## 0. Concepto

**Idea central:** el portafolio se comporta como la documentación de un sistema de diseño (estilo Storybook / Zeroheight / docs técnicas). Quien lo visita no "recorre una página", sino que **consulta un sistema**: un índice, un registro de proyectos, especificaciones, decisiones registradas y un reporte de validación.

**Por qué funciona para este perfil:** el mensaje del portafolio es "diseño en la intersección entre interfaz y sistema". Si la forma también es un sistema, el portafolio demuestra la habilidad en vez de solo afirmarla.

**Regla para no pasarse:** la estética de sistema se aplica a la **estructura** (navegación, metadatos, estados, IDs). El texto de lectura sigue siendo prosa clara, en tamaño cómodo. Nada de terminal verde ni texto en monoespaciada largo: un reclutador tiene que poder leer el caso en 6–8 minutos.

### Piezas del sistema (componentes del portafolio)

| Componente | Qué hace | Dónde aparece |
|---|---|---|
| **Shell** | Barra lateral con árbol de navegación + barra superior con breadcrumb, buscador y estado | Todas las vistas |
| **Buscador ⌘K** | Paleta de comandos para saltar a cualquier nodo | Barra superior |
| **Indicador de estado** | `● Disponible` — reemplaza el típico "Contrátame" | Barra superior y Contacto |
| **ID de nodo** | Código corto por sección (`SYS-00`, `PRJ-01`, `ADR-02`) | Encabezado de cada vista |
| **Ficha de metadatos** | Tabla clave/valor (rol, estado, plataforma) | Encabezado de casos |
| **Pill de estado** | `Implementado` · `Validado` · `En consolidación` · `Próxima etapa` · `Concepto` · `Confidencial` | Registro, arquitectura, roadmap |
| **ADR** | Registro de decisión: Contexto → Decisión → Consecuencia | Decisiones clave |
| **Reporte de pruebas** | Resultado con barra y conteo (10/10, 141/141) | Validación |
| **Matriz de referencias** | Cruza capacidades con los proyectos que las demuestran | Inicio |
| **Bloque redactado** | Texto tachado/oculto para lo confidencial | Caso municipal |

### Los estados son el hilo conductor

La guía de edición pide diferenciar "implementado", "validado" y "próxima etapa". En este formato eso deja de ser una advertencia y se vuelve **parte del lenguaje visual**: cada afirmación lleva su estado. Esto evita presentar Meta Lab, RAG o IA avanzada como terminados.

| Estado | Significado | Color sugerido |
|---|---|---|
| Implementado | Existe y funciona | Verde |
| Validado | Existe y tiene evidencia (pruebas, partidas) | Azul |
| En consolidación | Existe pero distribuido o parcial | Ámbar |
| Próxima etapa | Planificado, no construido | Gris punteado |
| Concepto | Propuesta de diseño, sin implementación | Violeta |
| Confidencial | Contenido anonimizado o limitado | Rayado / redactado |

---

## 1. Mapa del sistema (arquitectura de información)

```
SISTEMA
├── SYS-00  Índice            ← antes "Inicio"
├── SYS-01  Capacidades       ← antes "Áreas de trabajo"
REGISTRO
├── PRJ-00  Registro de proyectos   ← antes "Proyectos seleccionados"
├── PRJ-01  Cerebro Arena           (caso principal / especificación)
│   ├── 01 Problema
│   ├── 02 Alcance
│   ├── 03 Enfoque
│   ├── 04 Arquitectura
│   ├── 05 Decisiones (ADR-01…04)
│   ├── 06 Sistema de interfaz
│   ├── 07 Validación
│   └── 08 Resultado y roadmap
├── PRJ-02  Gobernanza de Design Systems  (concepto)
├── PRJ-03  Producto municipal            (confidencial)
OPERADOR
├── OPR-01  Perfil            ← antes "Sobre mí"
└── OPR-02  Canal abierto     ← antes "Contacto"
```

En móvil, la barra lateral se convierte en un menú desplegable y el buscador queda en la barra superior.

---

## 2. Contenido adaptado por vista

### SYS-00 · Índice

**Barra superior:** `francisco-rodway / índice` · `⌘K Buscar` · `● Disponible`

**Eyebrow:** `SYS-00 · Índice del sistema · v1.0`

**Titular:**
> Diseño productos digitales que convierten sistemas complejos en experiencias claras.

**Ficha del operador** (reemplaza el párrafo de presentación):

| Campo | Valor |
|---|---|
| Operador | Francisco Rodway |
| Rol | Diseñador de interfaces |
| Especialidad | Sistemas de diseño · productos de alta complejidad · diseño ↔ desarrollo |
| Método | Interfaz + reglas de negocio + componentes reutilizables + validación técnica |
| Estado | Disponible |

**Texto:**
Trabajo conectando interfaz, reglas de negocio, componentes reutilizables y validación técnica para diseñar soluciones que no solo se vean bien, sino que puedan crecer y mantenerse.

**Acciones:** `Abrir PRJ-01 Cerebro Arena` (primaria) · `Ver perfil del operador` (secundaria)

**Accesos rápidos:** tres tarjetas al registro (PRJ-01, PRJ-02, PRJ-03) con su pill de estado.

---

### SYS-01 · Capacidades

En vez de una lista de áreas, una **matriz de referencias**: cada capacidad apunta al proyecto que la demuestra. Así las habilidades no quedan como afirmaciones sueltas.

| Capacidad | PRJ-01 Cerebro Arena | PRJ-02 Gobernanza DS | PRJ-03 Municipal |
|---|:-:|:-:|:-:|
| Diseño de interfaces y productos digitales | ● | ● | ● |
| Sistemas de diseño y arquitectura de componentes | ● | ● | ● |
| Accesibilidad y diseño responsive | | ● | ● |
| Prototipado y validación de flujos | ● | | ● |
| Colaboración diseño–desarrollo | ● | ● | ● |
| IA aplicada al proceso de diseño y construcción | ● | | |

> Revisar los cruces antes de publicar: deben reflejar solo lo que cada caso muestra con evidencia.

---

### PRJ-00 · Registro de proyectos

Formato tabla (en móvil, tarjetas apiladas). Filtros por tipo: `Todos` · `Caso principal` · `Caso breve`.

| ID | Proyecto | Tipo | Estado | Áreas |
|---|---|---|---|---|
| PRJ-01 | **Cerebro Arena** — Plataforma para desarrollar y validar un juego de cartas complejo | Caso principal | Producto funcional en desarrollo | Product Design · UI · Arquitectura de sistemas · Frontend · Automatización · IA |
| PRJ-02 | **Gobernanza de Design Systems** — Detectar inconsistencias, deuda visual y problemas de adopción sobre librerías de terceros | Caso breve | Concepto | Design Systems · UX B2B · Visualización de información · Gobernanza |
| PRJ-03 | **Producto municipal** — Estandarización de interfaces y flujos para procesos administrativos | Caso breve | Confidencial | UI Design · Flujos operacionales · Design Systems · Accesibilidad · Handoff |

Al expandir una fila se muestra la descripción corta original de cada proyecto y el botón `Abrir especificación` / `Ver resumen`.

---

### PRJ-01 · Cerebro Arena (especificación)

**Encabezado**

`PRJ-01 · Caso principal · Lectura 7 min`

# Cerebro Arena
Diseño de una plataforma para desarrollar y validar un juego de cartas complejo.

| Campo | Valor |
|---|---|
| Rol | Product Designer y creador del producto |
| Responsabilidades | Definición de producto, arquitectura de experiencia, interfaz, sistema visual, especificaciones, validación y dirección de implementación |
| Estado | `En desarrollo` — producto funcional |
| Plataforma | Web local |
| Dominio | Mitos y Leyendas (juego de cartas) |

**Pregunta de origen** (bloque destacado):
> ¿Cómo puedo probar un mazo de forma consistente cuando jugar contra otra persona no siempre es posible?

**Índice lateral del caso:** 01 Problema · 02 Alcance · 03 Enfoque · 04 Arquitectura · 05 Decisiones · 06 Interfaz · 07 Validación · 08 Resultado

#### 01 · Problema
Probar un mazo competitivo requiere repetir partidas, enfrentar estrategias distintas y observar cómo responde cada decisión. En la práctica depende de encontrar jugadores, coordinar horarios y registrar resultados a mano que muchas veces no son comparables.

Una mesa virtual permite representar cartas, pero no comprende las reglas, no toma decisiones y no explica por qué una partida terminó de cierta forma.

**Requisitos del sistema** (como checklist de especificación):
- `REQ-1` Representar correctamente el estado de una partida
- `REQ-2` Aplicar reglas de forma consistente
- `REQ-3` Permitir que un bot tome acciones válidas
- `REQ-4` Repetir escenarios bajo las mismas condiciones
- `REQ-5` Registrar evidencia útil para analizar mazos y estrategias

#### 02 · Alcance
Cerebro Arena es un laboratorio de pruebas para jugadores y creadores de mazos: configurar dos mazos, ejecutar partidas manuales o automatizadas y revisar resultados reproducibles.

**Vertical verificable** (ficha de datos):

| Parámetro | Valor |
|---|---|
| Enfrentamiento | Guerrero vs. Sacerdote |
| Mazo principal | 50 cartas |
| Side deck | 15 cartas |
| Cartas únicas a certificar | 65 |
| Catálogo total | 1.782 registros |

**Criterio de éxito:** ¿puede el sistema completar partidas válidas, repetirlas y demostrar qué ocurrió?

#### 03 · Enfoque
Dos capas conectadas:
1. **Resolver la complejidad funcional.** Un motor determinista: mismo estado + misma acción + mismos datos = mismo resultado.
2. **Convertir esa capacidad en una experiencia clara.** La interfaz responde cinco preguntas del jugador: qué está ocurriendo, qué puede hacer, por qué una acción está o no disponible, cómo cambió el estado y qué aprender del resultado.

#### 04 · Arquitectura
Diagrama interactivo de la cadena (cada nodo con su estado):

`Motor → Acciones legales → Estrategia → Runner → Registro → Replay y certificación → Interfaz`

| Nodo | Responsabilidad | Estado* |
|---|---|---|
| Motor | Representa el estado y resuelve las reglas | Validado |
| Acciones legales | Determina qué decisiones están disponibles | En consolidación |
| Estrategia | Selecciona una acción válida según un objetivo | Implementado |
| Runner | Ejecuta la partida paso a paso | Implementado |
| Registro | Conserva acciones, estados y resultados | Implementado |
| Replay y certificación | Reproduce y verifica una partida | Próxima etapa |
| Interfaz | Traduce el sistema en información y controles | En desarrollo |

\*Estados inferidos del texto v1; **confirmar antes de publicar.**

Nota bajo el diagrama: la IA no reemplaza las reglas; opera solo sobre acciones permitidas por el motor.

#### 05 · Decisiones (formato ADR)

**ADR-01 · Núcleo determinista antes que IA compleja**
- Contexto: una IA sofisticada no sirve si ejecuta movimientos inválidos o sus resultados no se pueden repetir.
- Decisión: priorizar motor, validación de estados y certificación antes de modelos generativos.
- Consecuencia: las estrategias se pueden comparar con confianza.

**ADR-02 · Vertical completo antes que catálogo superficial**
- Contexto: el catálogo tiene 1.782 registros.
- Decisión: certificar primero 65 cartas únicas de dos mazos completos y sus side decks.
- Consecuencia: una demostración más estrecha, pero confiable.

**ADR-03 · Evidencia antes que una demo aislada**
- Contexto: una partida que parece funcionar no demuestra estabilidad.
- Decisión: pruebas automatizadas, semillas reproducibles y registros de ejecución.
- Consecuencia: el comportamiento se evalúa con datos.

**ADR-04 · Complejidad progresiva en la interfaz**
- Contexto: el usuario no debería interpretar el estado interno del motor para jugar.
- Decisión: registro, decisiones del bot y validaciones viven en capas secundarias.
- Consecuencia: el tablero se mantiene legible y el análisis queda disponible.

#### 06 · Sistema de interfaz
Mesa de juego funcional, no réplica literal de una mesa física.

**Jerarquía:** zonas jugador/oponente · cartas disponibles/seleccionadas/bloqueadas · fase y turno · acciones primarias y contextuales · eventos recientes · información avanzada.

**Matriz de estados de la carta** (componente estrella de la sección):
`Disponible` · `Seleccionada` · `Agotada` · `Bloqueada` · `Silenciada` · `Afectada`

Los componentes nacen de estados reales del motor: el design system funciona como puente entre reglas, Figma y código.

Visuales: anatomía del tablero · matriz de estados · tokens · antes/después.

#### 07 · Validación (reporte)

| Suite | Resultado |
|---|---|
| Partidas completas Guerrero vs. Sacerdote (con y sin side deck) | **10 / 10** |
| Pruebas automatizadas de motor y catálogo | **141 / 141** |

**Hallazgo de la auditoría** (bloque tipo alerta, ámbar):
Las acciones legales aún no están expuestas como una API única; parte de esa lógica está distribuida entre motor, interfaz y estrategia.
→ Define la siguiente etapa: **DAR Core v1** (Legal Action API, runner reproducible, fixtures de certificación).

*Confirmar cifras con la última ejecución.*

#### 08 · Resultado y roadmap
Cerebro Arena pasó de ser una idea para jugar contra un bot a una base verificable para experimentar con mazos, reglas y estrategias: una relación trazable entre reglas, decisiones automatizadas, interfaz y evidencia técnica.

**Principios extraídos** (se reutilizan en OPR-01 como reglas del operador):
1. La interfaz representa el estado real del sistema, no oculta inconsistencias.
2. La reutilización funciona mejor cuando los componentes nacen de reglas y estados compartidos.
3. La IA aporta más valor dentro de límites comprobables y con resultados evaluables.

**Roadmap** (línea de tiempo con estados):
- `Validado` Vertical Guerrero vs. Sacerdote · 141 pruebas
- `Próxima etapa` DAR Core v1: centralizar acciones legales · replays reproducibles · ampliar certificación · experiencia de análisis post-partida
- `Fuera de alcance por ahora` Meta Lab · RAG · estrategias avanzadas

---

### PRJ-02 · Gobernanza de Design Systems

`PRJ-02 · Caso breve · Concepto`

**Una propuesta para detectar inconsistencias, deuda visual y problemas de adopción en productos construidos sobre librerías de terceros.**

Diseñé el concepto de una plataforma para diseñadores y equipos frontend que audita componentes, tokens, variaciones, overrides y accesibilidad, y convierte hallazgos técnicos en acciones de gobernanza comprensibles.

**Qué audita** (lista de "checks" como en un reporte de auditoría): Componentes · Tokens · Variaciones · Overrides · Accesibilidad

Áreas: Design Systems · UX de productos B2B · Visualización de información · Gobernanza

---

### PRJ-03 · Producto municipal

`PRJ-03 · Caso breve · Confidencial`

**Estandarización de interfaces y flujos para procesos administrativos complejos.**

Módulos: gestión de funcionarios · remuneraciones · tesorería · conciliación · documentación digital.
Aporte: ordenar flujos, definir patrones reutilizables y mejorar la coherencia entre diseño e implementación.

**Aviso de acceso** (bloque con patrón rayado): por confidencialidad, este caso usa información anonimizada y una selección limitada de artefactos. Las capturas se muestran con datos redactados (barras negras sobre nombres y montos) — usar el recurso como estética, no solo como censura.

---

### OPR-01 · Perfil

`OPR-01 · Operador`

# Diseño en la intersección entre interfaz y sistema.

Soy diseñador de interfaces y me interesa lo que ocurre detrás de una pantalla: las reglas, los componentes, los estados y las decisiones que permiten que un producto sea coherente.

Mi experiencia se ha desarrollado en productos con procesos complejos, donde diseñar una pantalla aislada no es suficiente. Organizo flujos, defino patrones reutilizables, documento criterios y colaboro con desarrollo para que la experiencia implementada conserve la intención del diseño.

**Reglas del operador** (los tres principios de PRJ-01, reutilizados).

**En desarrollo actualmente:** sistemas de diseño · arquitectura de componentes · accesibilidad · frontend · IA aplicada de forma verificable.

**Busca:** equipos donde el diseño participe en la construcción del sistema, no solamente en su capa visual.

---

### OPR-02 · Canal abierto

`OPR-02 · Contacto · ● Disponible`

# ¿Construimos productos más claros y coherentes?

**Abierto a:** Diseño de interfaces · Sistemas de diseño · Product Design · Roles híbridos diseño + frontend

| Canal | Valor |
|---|---|
| Correo | `[agregar correo profesional]` + botón Copiar |
| LinkedIn | linkedin.com/in/francisco-rodway |
| CV | Descargar CV (PDF) |

---

## 3. Detalles que refuerzan la idea (opcionales)

- **El portafolio documenta su propio sistema:** una vista `SYS-02 Fundamentos` con los tokens de color, tipografía y espaciado del mismo portafolio. Es meta, pero demuestra exactamente lo que se ofrece.
- **Changelog** en el pie: `v1.0 · noviembre 2026 · primera publicación`. Muestra que el portafolio también se mantiene.
- **Breadcrumb tipo ruta:** `francisco-rodway / registro / prj-01`.
- **Atajos de teclado:** `⌘K` buscar, `G` + `P` ir a proyectos (solo si no complica la accesibilidad).

## 4. Pendientes antes de publicar

- Confirmar los estados de cada nodo de la arquitectura (tabla 04).
- Confirmar cifras (10/10, 141/141, 1.782, 65) con la última ejecución.
- Revisar la matriz de capacidades: solo marcar lo que tenga evidencia.
- Reemplazar `[agregar correo profesional]` y subir el CV.
- Anonimizar capturas del caso municipal.
