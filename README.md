# Michi Bingo

Primera versión web de prueba para mostrar el catálogo de personajes de Michi Bingo.

## Qué incluye
- Portada adaptable a computadora y celular.
- Catálogo de personajes consultado desde Supabase.
- Imágenes servidas desde el bucket público `michi-personajes`.

## Seguridad
La clave `sb_publishable_` incluida en `app.js` es una clave publicable, diseñada para usarse en el navegador. Nunca incluyas claves `sb_secret_`, `service_role` ni contraseñas en este repositorio.

Esta versión solo consulta `public.characters`. No crea eventos ni permite modificar datos.

## Publicar
Se puede publicar como sitio estático usando GitHub Pages o un servicio de hosting estático.
