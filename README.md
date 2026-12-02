# LLM-SEN.POC · Plataforma de la fase 10

Esta carpeta contiene el repositorio público preparado para GitHub Pages. La interfaz ya está compilada: no requiere ejecutar npm ni un proceso de compilación para publicarla.

## Publicar el repositorio

1. Crea en GitHub un repositorio llamado, por ejemplo, `llm-sen-fase10`. Para utilizar GitHub Pages con el plan gratuito, utiliza un repositorio público.
2. Descomprime `Repositorio_GitHub_Pages_Fase10.zip` y sube **su contenido** a la raíz del repositorio. Deben aparecer directamente `index.html`, `config.js`, `iniciar.js`, `assets` y este `README.md`. No subas el ZIP ni coloques esos archivos dentro de otra carpeta.
3. En **Settings → Pages**, selecciona **Deploy from a branch**, rama **main** y carpeta **/(root)**. Guarda la configuración. Son los nombres de las opciones de GitHub.
4. Abre la dirección que GitHub muestre al terminar la publicación. Hasta completar el servicio privado, la página indicará que la coordinación está preparando el acceso.

Los archivos `.nojekyll` y `.gitignore` están incluidos. Si utilizas Git, se incorporarán con el resto de archivos. `.nojekyll` evita el procesamiento de Jekyll; `.gitignore` ayuda a excluir datos privados cuando se utiliza Git, pero no protege una subida manual desde el navegador.

## Conectar el servicio de datos

La aplicación guarda las valoraciones y comprueba las contraseñas en Cloudflare Workers y D1. GitHub Pages publica la interfaz. Para completar la instalación utiliza el paquete separado `Servicio_Cloudflare_y_Accesos_PRIVADO.zip` y sigue su `INSTALACION.md`.

Cuando Cloudflare muestre la dirección del servicio, abre `config.js` y escribe esa dirección entre las comillas:

```js
window.SEN_API_BASE = 'https://llm-sen-fase10.tu-subdominio.workers.dev';
```

El ejemplo indica el formato; sustitúyelo por la dirección real de tu servicio. Usa únicamente el origen HTTPS, sin `/api`, sin parámetros y sin la ruta del repositorio. Guarda el cambio en GitHub y espera la actualización de Pages.

En la configuración privada de Cloudflare, `ORIGEN_WEB` debe coincidir con el origen de GitHub Pages. Por ejemplo, si la web está en `https://usuario.github.io/llm-sen-fase10/`, el origen es `https://usuario.github.io`.

## Primera entrada

Entra con `coord-01` y la contraseña de la hoja Administración del listado privado. En Inicio, pulsa **Preparar materiales**. Deben quedar 69 cuentas, 99 originales y 1.485 respuestas. La carga es reanudable y no crea valoraciones.

Después comprueba los perfiles de los candidatos y abre la calibración. El registro de comprobaciones, consentimiento, formación y puntuaciones corresponde a las actuaciones que se realicen.

## Contenido del repositorio

| Archivo | Función |
|---|---|
| `index.html` | Entrada de la web |
| `config.js` | Dirección pública del servicio de datos |
| `iniciar.js` | Inicio de la aplicación y aviso si falta configurar la dirección |
| `assets/` | Aplicación y estilos ya compilados |
| `.nojekyll` | Publicación directa de los archivos estáticos |
| `.gitignore` | Exclusiones para las subidas realizadas con Git |

Las rutas de los recursos son relativas y admiten la publicación dentro de un repositorio de proyecto. Este paquete no contiene contraseñas, bases de datos, verificadores de contraseñas ni el banco de textos. Conserva el paquete privado fuera de la carpeta que subas a GitHub.

## Si no aparece el formulario de acceso

- Si aparece «Preparación del acceso», comprueba `config.js` y guarda el cambio en GitHub.
- Si el formulario aparece pero no conecta, comprueba que el servicio está publicado y que `ORIGEN_WEB` coincide con el origen de esta página.
- Si falta algún recurso, comprueba que `assets` está junto a `index.html` y que no has cambiado sus nombres.

Documentación de referencia: [publicación desde una rama en GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
