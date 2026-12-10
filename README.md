# 🎌 SekaiFest 2026

Página web de un festival ficticio de manga, anime y cosplay. Es una página de **una sola pantalla larga** (one page): todo está en el mismo lugar y te movés con el menú de arriba.

Trabajo Final de JavaScript. **Autor:** Cristian Nuñez · [cristiannunez@gmail.com](mailto:cristiannunez@gmail.com)

🌐 **Deploy:** [https://maverick23710.github.io/TPFINALJS/](https://maverick23710.github.io/TPFINALJS/)

---

## 1. Qué hace la página


| Sección           | Qué contiene                                                                           |
|--------------------|-----------------------------------------------------------------------------------------|
| **Inicio**         | Título animado y botón para ir al formulario.                                         |
| **Nosotros**       | Tarjetas con el equipo organizador.                                                     |
| **Beneficios**     | Qué ofrece el festival (torneos, invitados, feria, zona cosplay).                      |
| **Personajes**     | Personajes reales de anime y manga, traídos de internet en tiempo real. Se ven de a 5. |
| **Contacto**       | Formulario para anotarse (nombre, correo e Instagram).                                  |
| **Footer** (final) | Autor, contacto, enlaces rápidos, año actual y botón "Volver arriba".                |


---

## 2. Qué necesito para verla

**Mínimo indispensable (no hace falta instalar nada):**

- Un navegador: Chrome, Edge, Firefox o Safari.
- **Conexión a internet.** Sin internet la página abre, pero no se cargan los personajes ni las fotos del equipo.

**Opcional, solo si querés ver o editar el código:**

- **Bloc de notas** (ya viene en Windows): alcanza para leer los archivos.
- **Visual Studio Code** (gratis, [https://code.visualstudio.com](https://code.visualstudio.com)): es el programa que usan los programadores. Muestra el código con colores y ordenado.
- **Live Server** (extensión de Visual Studio Code): abre la página y la recarga sola cada vez que guardás un cambio.

---

## 3. Cómo abrirla con Live Server (opcional)

1. Abrí Visual Studio Code → *Archivo → Abrir carpeta* → elegí `sekaifest`.
2. Instalá la extensión **Live Server** (ícono de cuadritos a la izquierda).
3. Clic derecho sobre `index.html` → **Open with Live Server**.


>
> ⚠️ Si movés `index.html` solo a otra carpeta, la página se ve sin colores y no funciona. Los 3 archivos deben ir siempre juntos.
>

---

## 4. Qué hace cada archivo

- **`index.html`** → el contenido: textos, títulos, imágenes y el formulario.
- **`estilos.css`** → el diseño: colores, tamaños, animaciones.
- **`script.js`** → la lógica: pide datos a internet, valida el formulario, abre el menú.
- **`README.md`** → este manual.

Para ver el código: clic derecho sobre el archivo → *Abrir con* → Bloc de notas (o Visual Studio Code).

---

## 5. Cómo usar la página

### Menú

- En computadora, el menú está arriba y siempre visible.
- En celular o ventana angosta aparece el botón **☰**. Tocalo para desplegar el menú y volvelo a tocar (**✕**) para cerrarlo.

### Personajes (API)

- Al entrar, la página muestra "Cargando personajes..." durante unos 2 segundos. Esperá a que termine.
- Aparecen **5 personajes**. Con **"Siguientes 5 →"** y **"← Anteriores 5"** recorrés los 100 (son 20 tandas).
- Cada tarjeta muestra la foto, el nombre, el **ID** (número único del personaje) y los favoritos (❤).

**Buscar un personaje:**

1. Elegí en el desplegable **"Por nombre"** o **"Por ID"**.
2. Escribí en el cuadro:3. Por nombre: al menos 3 letras. Ejemplo: `Luffy`. Muestra hasta 5 resultados, ordenados del más al menos popular.
3. Por ID: solo números enteros. Ejemplo: `40`. Muestra ese único personaje.
4. Tocá **Buscar**.
5. Para volver a la lista de 100, tocá **"Ver top 100"**.


Mensajes posibles:

- `Cargando...` / `Buscando...` → esperá.
- `No se encontró ese personaje.` → ese ID no existe.
- `No hay resultados para "..."` → probá con otro nombre (mejor en inglés/romaji, como figura en AniList).
- `Demasiadas solicitudes` → esperá unos segundos y reintentá.
- Si no hay internet, o un bloqueador de anuncios frena el pedido, aparece "No se pudo conectar".

---

## 6. Formulario: cómo cargar los datos

Hay **3 campos y los 3 son obligatorios**. Si falta alguno o está mal escrito, aparece un mensaje en rojo debajo y **no se envía**.


| Campo                   | Qué escribir           | Reglas                                                                                                                            | Ejemplo válido                  | Ejemplo inválido                |
|-------------------------|-------------------------|-----------------------------------------------------------------------------------------------------------------------------------|----------------------------------|----------------------------------|
| **Nombre completo**     | Tu nombre y apellido    | No puede estar vacío. Mínimo 3 caracteres.                                                                                      | `Naruto Uzumaki`                 | `Na`                             |
| **Correo electrónico** | Tu email                | No puede estar vacío. Debe tener `@` y un dominio con punto.                                                                     | `ninja@konoha.com`               | `ninja@konoha` o `ninja.com`     |
| **Instagram**           | Tu usuario de Instagram | No puede estar vacío. Letras, números, punto (`.`) y guion bajo (`_`). Máximo 30 caracteres. El `@` es opcional. Sin espacios. | `@naruto_uzumaki` o `naruto.uzu` | `naruto uzumaki` (tiene espacio) |


**Qué pasa al enviar:**

- Si todo está bien, aparece arriba el cartel **"✅ ¡Datos enviados con éxito!"** durante 4 segundos y el formulario se vacía.
- Si hay errores, se marcan en rojo todos juntos para que los corrijas de una vez.

>
> ℹ️ **Importante:** en este trabajo el formulario **solo valida y muestra el mensaje**. Los datos **no se guardan ni se mandan a ningún servidor**: al recargar la página se pierden. Guardarlos requeriría un servidor, que queda fuera del alcance de este trabajo.
>

---

## 7. La API

### ¿Qué es una API?

Es una "ventanita" de internet. Tu página le pide información a otro sitio (por ejemplo "dame 25 personajes") y ese sitio responde con los datos. La página no tiene los personajes guardados: **los pide cada vez que se abre**.

### ¿Cuál se usa?

**AniList**: [https://anilist.co](https://anilist.co) (dirección técnica de la API: `https://graphql.anilist.co`).Es una de las bases de datos de anime y manga más grandes.

- Es **gratis, pública y no requiere clave** (por eso no hay claves ocultas en el proyecto).
- Tiene un límite de pedidos por minuto. La página hace solo 2 pedidos al cargar, así que no lo alcanza salvo que recargues muchas veces seguidas.
- Usa **GraphQL**: en vez de muchas direcciones distintas, hay una sola dirección y se le envía una "consulta" (un texto que dice qué datos queremos).

### Qué pedidos hace la página

Todos se envían a `https://graphql.anilist.co` y piden: ID, nombre, imagen y favoritos.


| Para qué                 | Consulta (resumida)                                                |
|---------------------------|--------------------------------------------------------------------|
| Top 100 (2 pedidos de 50) | `Page(page: 1, perPage: 50) { characters(sort: FAVOURITES_DESC) }` |
| Buscar por ID             | `Character(id: 40)`                                                |
| Buscar por nombre         | `Page { characters(search: "luffy") }` (hasta 5 resultados)        |


### Cómo ver la API con tus propios ojos

**Opción A — Probar una consulta en el navegador (la más fácil):**

1. Entrá a [https://anilist.co/graphiql](https://anilist.co/graphiql) (herramienta oficial para probar consultas).
2. Pegá esto en el panel izquierdo y tocá el botón ▶:		{ Character(id: 40) { id name { full } favourites } }
3. A la derecha vas a ver un texto lleno de llaves `{ }` y comillas. Eso es **JSON**, el formato en el que las computadoras se pasan datos. Ahí están el nombre, el ID y los favoritos.


**Opción B — Ver los pedidos mientras la página funciona:**

1. Abrí la página y presioná **F12** (abre las "herramientas de desarrollador").
2. Entrá a la pestaña **Red** (o **Network** si está en inglés).
3. Recargá la página con **F5**.
4. Vas a ver una lista de pedidos. Buscá el pedido llamado `graphql.anilist.co`: hacé clic en uno y mirá **Respuesta** (o *Response*) para ver los datos que llegaron.


\*\*Opción C — Ver errores:\*\*Con **F12** → pestaña **Consola**. Si algo falla, el error aparece en rojo.

---

## 8. Problemas frecuentes


| Problema                                  | Causa probable                              | Solución                                                        |
|-------------------------------------------|---------------------------------------------|------------------------------------------------------------------|
| La página se ve sin colores              | `estilos.css` no está junto a `index.html` | Poné los archivos en la misma carpeta.                          |
| Los botones no hacen nada                 | `script.js` no está junto a `index.html`   | Ídem.                                                           |
| Los personajes no cargan                  | Sin internet, o la API está saturada       | Revisá la conexión y recargá con F5.                          |
| Error "Demasiadas solicitudes"            | Recargaste muchas veces seguidas            | Esperá 1 minuto y recargá.                                     |
| No aparecen las fotos del equipo          | Sin internet                                | Las fotos vienen de internet (randomuser.me).                    |
| La búsqueda por nombre no encuentra nada | Nombre escrito distinto al de AniList       | Probá con la grafía en inglés/romaji (ej: `Luffy`, `Naruto`). |


---

## 9. Tecnologías usadas

- **HTML5**: estructura.
- **CSS3**: diseño, animaciones (`@keyframes`) y adaptación a celulares (`@media`).
- **JavaScript** (sin librerías): `fetch` (método POST) y `async/await` para pedir datos, `forEach` para mostrarlos, condicionales y expresiones regulares para validar el formulario, y eventos (`click`, `submit`) para la interactividad.

---

## 10. Autor

**Cristian Nuñez** · [cristiannunez@gmail.com](mailto:cristiannunez@gmail.com)

 
