# MotoGear - Tienda de Accesorios para Motocicletas

Una tienda online moderna y profesional de accesorios premium para motocicletas, construida con React, Vite y Tailwind CSS.

## 🚀 Características

- ✅ Hero Section impactante con gradientes y CTAs
- ✅ Sección de marcas distribuidoras
- ✅ Catálogo de productos con ratings y precios
- ✅ Características y ventajas (USPs)
- ✅ Testimonios de clientes
- ✅ Newsletter para captura de leads
- ✅ Footer optimizado para SEO
- ✅ Diseño responsive para todos los dispositivos
- ✅ Animaciones y micro-interacciones

## 🛠️ Tecnologías

- React 18
- Vite
- Tailwind CSS
- Lucide React (iconos)

## 📦 Instalación Local

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview
```

## 🌐 Deploy en Vercel

### Opción 1: Deploy desde la línea de comandos

1. Instala Vercel CLI:
```bash
npm install -g vercel
```

2. Desde la carpeta del proyecto:
```bash
vercel
```

3. Sigue las instrucciones en la terminal

### Opción 2: Deploy desde GitHub

1. Sube tu proyecto a GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/tu-usuario/motogear-store.git
git push -u origin main
```

2. Ve a [vercel.com](https://vercel.com) y conéctate
3. Click en "New Project"
4. Importa tu repositorio de GitHub
5. Vercel detectará automáticamente que es un proyecto Vite
6. Click en "Deploy"

¡Listo! Tu sitio estará disponible en una URL de Vercel.

## 🎨 Personalización

### Colores
Los colores principales están definidos en Tailwind. Para cambiarlos, edita:
- `tailwind.config.js` - Define colores personalizados
- Los gradientes naranja/rojo están definidos directamente en los componentes

### Contenido
Todo el contenido editable está en `src/App.jsx`:
- Productos en el array `products`
- Marcas en el array `brands`
- Características en el array `features`
- Testimonios en el array `testimonials`

### Imágenes
Las imágenes actuales son de Unsplash (placeholders). Reemplázalas con tus propias imágenes:
1. Agrega tus imágenes en la carpeta `public/images`
2. Actualiza las rutas en `src/App.jsx`

## 📱 SEO

El proyecto incluye:
- Meta tags optimizados en `index.html`
- Estructura semántica HTML5
- Footer con enlaces internos
- URLs amigables para SEO

Para mejorar el SEO:
1. Agrega más meta tags específicos
2. Implementa React Helmet para meta tags dinámicos
3. Agrega un sitemap.xml
4. Implementa schema.org markup para productos

## 📄 Licencia

Este proyecto es un template y puede ser usado libremente para proyectos comerciales.

## 🤝 Soporte

Para preguntas o soporte, contacta a través de los issues del repositorio.
