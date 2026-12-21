# Fluxia — sitio web oficial

Sitio estático (HTML, CSS y JS sin dependencias ni build). Funciona en GitHub Pages, Vercel o Netlify sin configuración extra.

```
index.html              Inicio
privacidad/index.html   Política de Privacidad  → /privacidad
terminos/index.html     Términos y Condiciones  → /terminos
assets/styles.css
assets/main.js
assets/favicon.svg
assets/img/             Foto de las fundadoras (WebP + JPG)
assets/vendor/          GSAP 3.13 (+ ScrollTrigger, SplitText) y Lenis 1.3, incluidas localmente
404.html                Página de error con el diseño de Fluxia
CNAME                   Dominio propio para GitHub Pages (fluxia.com.ar)
robots.txt, sitemap.xml SEO básico
```

Animaciones: GSAP (títulos palabra por palabra, apariciones al hacer scroll, conversación animada del hero, parallax) y Lenis (scroll suave). Si el visitante tiene activado «reducir movimiento» en su sistema, las animaciones se desactivan y el contenido se muestra directo.

## 1. Antes de publicar: reemplazá 1 valor

El dominio (`fluxia.com.ar`) y el email de contacto (`contacto@fluxia.com.ar`) ya están configurados.

Buscá y reemplazá en **todos los archivos** (en VS Code: `Ctrl+Shift+H`):

| Buscar               | Reemplazar por                                   | Ejemplo            |
|----------------------|--------------------------------------------------|--------------------|
| `NUMERO_A_COMPLETAR`  | Número de WhatsApp en formato internacional, solo dígitos | `5493510000000` |

Verificá que no quede ninguna coincidencia antes de subir:

```bash
grep -rn "A_COMPLETAR" .
```

## 2. Formulario de contacto (opcional)

Por defecto, el formulario valida los datos y abre el cliente de correo del visitante con la consulta lista para enviar a `contacto@fluxia.com.ar`.

Para recibir las consultas directamente, abrí `assets/main.js` y completá `FORM_ENDPOINT` con la URL de tu endpoint (Formspree, webhook de Make / n8n / Zapier o tu propia API). Se envía un `POST` con JSON:
`nombre, empresa, email, whatsapp, servicio, mensaje, origen, fecha`.

## 3. Publicar con HTTPS

### Subir el código a GitHub
1. En github.com: **New repository** (por ejemplo `fluxia-web`), público, **sin** README, .gitignore ni licencia.
2. En una terminal, dentro de esta carpeta (el repositorio local ya está creado y con el primer commit):
   ```bash
   git remote add origin https://github.com/TU-USUARIO/fluxia-web.git
   git push -u origin main
   ```
   La primera vez, Git abre el navegador para iniciar sesión en GitHub.

### GitHub Pages
1. En el repositorio: **Settings → Pages → Build and deployment**: *Deploy from a branch*, rama `main`, carpeta `/ (root)`.
2. **Custom domain** ya aparece como `fluxia.com.ar` (lo toma del archivo `CNAME`).
3. En el panel DNS de tu dominio (NIC Argentina delega en tu proveedor de DNS):
   - 4 registros `A` para `fluxia.com.ar` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - 1 registro `CNAME` para `www` → `TU-USUARIO.github.io`
4. Cuando el DNS propague (de minutos a 24 h), activá **Enforce HTTPS**.

> Si el email `contacto@fluxia.com.ar` usa registros `MX` del mismo dominio, no los toques: los registros de GitHub Pages no los afectan.

### Vercel
1. **Add New → Project**, importá el repositorio. Framework: *Other*, sin build command.
2. **Settings → Domains**: agregá tu dominio y configurá los registros DNS que indica Vercel. El certificado HTTPS es automático.

## 4. Para Meta (verificación de empresa / App Review)

- URL de Política de Privacidad: `https://fluxia.com.ar/privacidad/`
- URL de instrucciones de eliminación de datos: `https://fluxia.com.ar/privacidad/#eliminacion-de-datos`
- URL de Términos del servicio: `https://fluxia.com.ar/terminos/`
- El email `contacto@fluxia.com.ar` debe existir y recibir correo: Meta puede usarlo para verificar el dominio.
