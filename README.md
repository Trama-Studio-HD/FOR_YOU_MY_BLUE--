# Sorpresa para Azul 💙

Página estática hecha con HTML, CSS y JavaScript, preparada para GitHub Pages.

## Publicar
1. Extrae el ZIP.
2. Sube todo el contenido de la carpeta `sorpresa-azul` a la raíz de un repositorio de GitHub.
3. En **Settings → Pages → Build and deployment**, elige **Deploy from a branch**, selecciona `main` y `/ (root)`, y guarda.

## Recorrido
- Primero se responden las cinco preguntas de bienvenida.
- Las dos cajas se pueden abrir en cualquier orden.
- Cada caja tiene cinco acertijos, una carta y su video correspondiente.
- El progreso de los acertijos y la finalización de los videos se guarda en `localStorage`.
- La carta final y el poema aparecen después de que ambos videos hayan terminado y se vuelva al menú.

## Importante sobre el progreso
El progreso se guarda únicamente en el mismo navegador y dispositivo. Si se borran los datos del navegador o se abre la página en otro dispositivo, el avance no se comparte.

## Música y videos
Los cuatro audios y los dos videos se conservan con sus nombres originales. No renombres ni muevas los archivos de `assets/music` ni `assets/videos`.

En móviles, el navegador puede exigir tocar el botón **♫ Música** para iniciar el audio. Los videos incluyen controles nativos y se reproducen dentro de la página.

## Estructura
- `index.html`: estructura de la página.
- `style.css`: diseño adaptable.
- `content.js`: preguntas, acertijos, cartas y poema.
- `script.js`: navegación, audio, videos y progreso.
- `assets/music/`: audios.
- `assets/videos/`: videos.
