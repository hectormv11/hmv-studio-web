PROYECTO: Carta digital Centro Civico Serrada

COMO USARLO EN LOCAL
1. Abre el archivo index.html en el navegador.
2. Tambien puedes abrir la carpeta con Live Server desde Visual Studio Code.

ESTRUCTURA
- index.html: pagina principal.
- assets/css/styles.css: estilos de la pagina.
- assets/js/main.js: boton para volver arriba.
- assets/img/: imagenes exportadas desde el PDF, una por pagina.
- assets/pdf/menu-centro-civico.pdf: PDF original para abrir o descargar.

COMO ACTUALIZAR LA CARTA
Cuando tengas el PDF definitivo:
1. Exporta cada pagina como imagen JPG manteniendo estos nombres:
   pagina-1.jpg, pagina-2.jpg, pagina-3.jpg, etc.
2. Sustituye las imagenes dentro de assets/img/.
3. Sustituye el PDF dentro de assets/pdf/ manteniendo el nombre menu-centro-civico.pdf.

QR
El QR debe apuntar a la URL publica donde subas esta web, por ejemplo:
https://tudominio.com/carta/

No recomiendo que el QR apunte directamente al PDF. Mejor que apunte a la web, asi podras cambiar el PDF o las imagenes sin tener que volver a imprimir el QR.
