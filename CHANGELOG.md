# Changelog

Todos los cambios notables de este proyecto se documentan en este archivo.
Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/);
versiones según [SemVer](https://semver.org/lang/es/).

## [2027-A.0] - 2026-12-02

### Agregado

- **vscode**: agregar extensión VS Code mínima para diagnósticos y lsp-quickfix (`bf17f08`)
- **cli**: soportar --json en export-rules para el catálogo versionado (`7a31a83`)
- **cli**: decir cómo aceptar un hallazgo con justificación (gaff:ignore) (`d9fd544`)
- **check**: --stdin para el linter en caliente, con las reglas del TP y sin lo inconcluso (`a9d958b`)
- **json**: archivo relativo normalizado y explicación de la regla en cada hallazgo (`7a8dd02`)
- **reglas**: sufijo _e en las enumeraciones y 0x3020h opcional para separar tipo y declaración (`48b925a`)
- **fix**: ordenar los #include (estándar primero) y no dejar que clang-format los reordene (QoL #404) (`13b21ef`)
- **config**: severidad y familias por actividad; matrices mágicas y cadenas sin lugar para el '\0' (QoL #388, #390) (`4156f0d`)
- **json**: violaciones en la taxonomía común del ecosistema (`204109e`)
- **explain-syntax**: equivalencias sintácticas de C, el desazucarado (revisión 05 §3) (`2a3d60f`)

### Cambiado

- **espaciado**: medir los espacios sobre los tokens de tree-sitter (ola R4) (`56f72df`)
- **autofix**: partir aplicar_autofix_archivo en un paso por corrección (387 → 94 líneas) (`653ea4d`)
- **rules**: una función por regla también en las familias 20xx, 30xx, 50xx y 70xx (N-ECO-16) (`eb1cbb9`)
- **rules**: una función por regla en cada familia, con caracterización previa (N-GAFF-04) (`4f9ec66`)
- **cli**: tomar el contrato de línea de comandos y los textos en español de yutani (N-ECO-14) (`81f8ca9`)

### Corregido

- **format**: aplicar siempre el estilo de la cátedra, embebido en gaff (`a1e643a`)
- **mensajes**: unificar términos con el apunte (lazo, tiempo límite, falla) (`73b4fd1`)
- **rules**: los contadores que inicializa un for no son variables sin inicializar (`9aadef1`)
- **rules**: asignar dueno spunkmeyer a reglas implementadas solo en spunkmeyer (`8655e9d`)
- **rules**: alinear 0x500Ah con zhora, declarar dueno canonico y acotar tree-sitter <0.26 (`6e46a85`)
- **rules**: exportar únicamente reglas canónicas v2.0 sin duplicar alias renumerados (`bf230c8`)
- **0x0002h**: sin falsos positivos en llamadas y con la línea correcta (`39de5f0`)
- **espaciado**: el signo tras return/case no es resta y las continuaciones no exigen múltiplo de 4 (`b586a2a`)
- **tipos**: mypy limpio en explain-syntax, el CI de Linux estaba en rojo (`c0689e3`)
- **cli**: diff y lsp-quickfix rechazan un archivo que no existe (N-ECO-18) (`b95a4bf`)
- **reglas**: no suponer ancestros del directorio actual al buscar el apunte (N-GAFF-08) (`bb4a373`)
- **check**: error ante una ruta que no existe y aviso cuando no hay archivos C que analizar (N-GAFF-07) (`92d104e`)
- **plugin**: informar a ripley la versión real de gaff (`7df2a63`)
- **reglas**: 0x000Ah, 0x0008h y 0x0009h con los literales tapados (N-GAFF-06) (`80a7c7f`)

### Documentación

- **readme**: actualizar información de contacto (`4ebc682`)
- **readme**: códigos de salida y salida JSON en la referencia generada (N-ECO-09) (`ad56d3d`)
- **manual**: instalar desde git y no desde la ruta local del docente (N-ECO-21) (`fc30668`)
- **readme**: referencia generada de requisitos por sistema y comandos (N-ECO-09) (`e5e79d0`)

### Mantenimiento

- **workflows**: actualizar actions a versiones con Node.js 24 (`76834a1`)
- **deps**: actualizar pin de yutani a 6e42d7ab (`cfae5ee`)
- **deps**: apuntar yutani a INGCOM-UNRN (`af46aa0`)
- **windows**: tope de 20 minutos para el job de Windows (`3065c71`)
- **ruff**: reglas B (bugbear, sin B008) corregidas y exigidas en el CI (`7278d0f`)
- **autofix**: caracterización independiente del fin de línea y del separador de rutas (Windows) (`198af67`)
- **autofix**: caracterización de aplicar_autofix_archivo sobre los ejemplos antes de partirla (`02fea4a`)
- **imports**: quitar los imports sin usar y exigirlo en el CI (ruff F401, N-ECO-08) (`472204c`)
- **deps**: sube yutani a cf49348 (problemas de YAML en español) y alinea fijaciones (`ec1d82a`)
- **deps**: subir yutani a 31f79c9 (taxonomía común de hallazgos) (`9f29161`)
- **windows**: el job de Windows pasa a ser bloqueante (N-ECO-10) (`7559e7a`)
- **caracterizacion**: claves del golden con «/» también en Windows (N-ECO-10) (`b3134af`)
- leer y escribir los archivos de prueba en UTF-8 (N-ECO-10) (`214f6ac`)
- **deps**: subir yutani a 4b99a42 (N-ECO-14) (`b81e9eb`)
- probar en Windows con MSYS2 UCRT64, por ahora como informativo (N-ECO-10) (`de38b11`)

## [0.2.0] - 2026-09-28

Primera versión con registro de cambios; lo anterior está en el historial de git.

### Agregado

- **cli**: cumplir el contrato de línea de comandos de LINEAMIENTOS §3.2 (N-ECO-04) (`57b3bda`)

### Corregido

- **tipos**: dejar mypy sin errores y ejecutarlo en el CI (N-GAFF-03) (`b0708e0`)
- **tipos**: importar los nombres de typing usados en anotaciones (N-ECO-08, N-GAFF-03) (`aa1b058`)
- **dead-store**: no marcar como sobreescritura las asignaciones en ramas de un switch (N-GAFF-05) (`7cea944`)
- **documentacion**: el esqueleto de gaff fix no cuenta como documentación (N-GAFF-02) (`e91f09f`)
- **espaciado**: no tomar los literales como espacios en las reglas de espaciado (N-GAFF-01) (`7779861`)

### Documentación

- agregar el texto de la licencia GPL-3.0-or-later que declara pyproject (N-ECO-06) (`0541024`)
- incorporar manual de uso integral y referencia tecnica (gaff) (`64aa958`)

### Mantenimiento

- **calidad**: verificar errores de Python y dependencias vulnerables (N-ECO-08, N-ECO-13) (`34b78a4`)
- **deps**: mover las dependencias de desarrollo a dependency-groups (N-ECO-07) (`9393dcd`)
