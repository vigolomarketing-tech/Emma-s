# Web de Emma's — guía para publicarla y mantenerla

La web son archivos simples (no necesita instalar nada). Para verla en tu compu, abrí `index.html` con doble clic.

## 1. Cómo subirla a internet (gratis)

### Opción A: Netlify Drop (la más fácil, 2 minutos)
1. Entrá a https://app.netlify.com/drop y creá una cuenta gratis (con Google o mail).
2. Arrastrá **la carpeta completa** de la web (la que tiene `index.html`) a la pantalla.
3. Te da un link con la web ya online. Podés cambiarle el nombre en *Site configuration → Change site name* (por ejemplo `emmas-lenceria.netlify.app`).
4. Para actualizar algo, volvés a arrastrar la carpeta en *Deploys*.

### Opción B: GitHub Pages
1. En el repositorio, entrá a *Settings → Pages*.
2. En *Branch* elegí `main` y la carpeta `/ (root)`, y guardá.
3. En unos minutos queda en `https://vigolomarketing-tech.github.io/Emma-s/`.

## 2. Después de publicarla: poner el link real
Cuando tengas el link definitivo, reemplazá `https://vigolomarketing-tech.github.io/Emma-s/` por ese link en estos lugares (buscalo con Ctrl+F):
- `data.js` → `url`
- `index.html` → `og:image`, `og:url` y el bloque `application/ld+json` (el campo `url` y `image`)

Así el link se ve con foto y título cuando lo mandás por WhatsApp y Google lo entiende mejor.

También conviene completar el **Perfil de Empresa de Google** de Emma's, con el link de la web.

## 3. Cómo cambiar precios, productos y datos
Todo está en el archivo **`data.js`** (se abre con el Bloc de notas).
- **Precio:** cambiá el número de `precio` (sin puntos, ej. `15000`). Si no querés mostrar precio, poné `precio: null` y dice "Consultá precio".
- **Producto nuevo:** copiá un bloque entre `{ ... }` de `productos`, pegalo debajo y cambiá `id`, `nombre`, `descripcion`, `precio` y `fotos`.
- **Foto nueva:** guardala en la carpeta `img/` con nombre en minúscula, sin tildes ni espacios (ej. `tanga-roja.webp`) y poné `img/tanga-roja.webp` en `fotos`. Mejor si es vertical, entre 800 y 1200 px de ancho.
- **Promo de bikinis:** está en `promo` (cantidad y precio). Para que un producto entre en la promo ponele `promo2x: true`.
- **WhatsApp, Instagram y mapa:** en `contacto`.

## 4. Antes de publicar, confirmar (está marcado `PENDIENTE CLIENTE` en `data.js`)
- Que el WhatsApp sea el de ventas: 11 7182-0026.
- Precio de la Bikini Pilar: en un posteo decía $16.000 y en la historia $15.000 (quedó $15.000).
- Si la promo 2 x $20.000 vale con dos bikinis del mismo modelo.
- Nombres de colores/modelos de Pilar, Emma y Pinza flor.
- Precios de los productos que dicen "Consultá precio".
- Cambiar las fotos de baja calidad (salieron de capturas de Instagram) por las originales.

Web hecha por Vigolo Web Studio — vigolowebstudio.com
