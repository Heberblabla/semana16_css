# Sesión 16 — Material Design (UTP)

Portal web interactivo de la **Guía de Práctica — Sesión 16: Material Design** del curso **Hojas de Estilo en Cascada Avanzado (100000SI58)** — Universidad Tecnológica del Perú (2026, Ciclo 2 Agosto), Docente: Antonio Arroyo Paz.

Diseñado siguiendo los principios y tokens de **Material Design 3** y preparado con rutas estrictamente relativas para publicarse directamente en **GitHub Pages**.

---

## Estructura del Proyecto

```text
sesion16-material-design/
├── .nojekyll               # Evita el procesamiento Jekyll en GitHub Pages
├── README.md               # Documentación del proyecto y despliegue
├── index.html              # Menú principal minimalista (título y botones de ejercicios)
├── css/
│   └── portal.css          # Estilos del menú (tipografía, fondo texturizado y tarjetas glass)
├── img/
│   ├── bg-menu.jpg         # Fondo abstracto editorial de capas y vidrio
│   ├── art-layers.jpg      # Arte táctil de capas Material en papel
│   ├── art-contact.jpg     # Escena de estudio creativo para página de contacto
│   └── art-material-3d.svg # Composición vectorial 3D estilo Material Design 3
├── js/
│   └── portal.js           # Efecto spotlight sutil al mover el puntero sobre los botones
├── ej1/                    # Resuelto 1: Tarjeta Material, elevación, botones y FAB
├── ej2/                    # Resuelto 2: Formulario con etiqueta flotante y tema claro/oscuro
├── ej3/                    # Resuelto 3: Componentes oficiales Material Web (@material/web)
├── propuesto1/             # Propuesto 1: Página de contacto Material con tokens de color y elevación
├── propuesto2/             # Propuesto 2: Lista responsiva de tarjetas con FAB y diálogo dinámico
├── propuesto3/             # Propuesto 3: Tema claro/oscuro, comparativa visual y contraste WCAG 2.1
├── propuesto4/             # Propuesto 4: Pantalla de registro con Material Web + guía servidor Windows
└── cuestionario/           # Sección 4 (Cuestionario justificado) y Sección 5 (Referencias)
```

---

## Cómo abrirlo localmente en Windows

Los ejercicios `ej3/` y `propuesto4/` cargan módulos ES de `@material/web` mediante `<script type="importmap">`. Por política CORS de los navegadores, los módulos ES **no cargan si se abre `index.html` con doble clic (`file:///...`)**. Utilice un servidor HTTP local:

### Opción 1: Node.js (`npx http-server`)
1. Instale **Node.js LTS** desde [nodejs.org](https://nodejs.org) marcando *Add to PATH*.
2. Reinicie su terminal (CMD o VS Code) y verifique con `node -v` y `npm -v`.
3. Ubíquese dentro de `sesion16-material-design` y ejecute:
   ```cmd
   npx http-server -p 8080
   ```
4. Abra `http://localhost:8080` en su navegador.

*(Si PowerShell bloquea `npx`, use CMD o ejecute una vez: `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.)*

### Opción 2: Python
```cmd
python -m http.server 8080
```

### Opción 3: Visual Studio Code (Live Server)
Abra la carpeta `sesion16-material-design` en VS Code, haga clic derecho en `index.html` y seleccione **Open with Live Server**.

---

## Cómo publicar en GitHub Pages

1. Cree un repositorio en GitHub (por ejemplo `sesion16-material-design`).
2. Suba el **contenido** de esta carpeta (`index.html`, `.nojekyll`, `css/`, `js/`, `ej1/`, ..., `cuestionario/`) a la rama `main` (o suba la carpeta completa y apunte a ella).
   ```bash
   git init
   git add .
   git commit -m "Portal Sesión 16 Material Design"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
   git push -u origin main
   ```
3. En GitHub, vaya a **Settings → Pages**.
4. En **Build and deployment**, elija **Source: Deploy from a branch**, seleccione la rama `main` y la carpeta `/ (root)` y guarde.
5. En ~1 minuto GitHub Pages publicará el sitio en `https://TU_USUARIO.github.io/TU_REPOSITORIO/`. Todos los módulos (incluyendo `@material/web`) funcionarán directamente sobre HTTPS.
