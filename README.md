# DevStore - Ecommerce de Segunda Mano

## Descripción del Proyecto

**DevStore** es una aplicación frontend de ecommerce para la compra y venta de productos de segunda mano, construida como proyecto de aprendizaje sobre **IA Agéntica** (Agentic AI).

Este proyecto no es solo una tienda en línea: es un laboratorio de aprendizaje para entender cómo los agentes de inteligencia artificial pueden colaborar de forma autónoma para desarrollar, probar y mejorar software.

## ¿Qué es la IA Agéntica?

La **IA Agéntica** se refiere a sistemas de inteligencia artificial que actúan como agentes autónomos capaces de:
- **Planificar** tareas complejas descomponiéndolas en pasos más pequeños
- **Ejecutar** acciones de forma independiente (ejecutar código, leer archivos, llamar APIs)
- **Revisar** su propio trabajo y corregir errores
- **Colaborar** entre múltiples agentes especializados para lograr un objetivo común

En este proyecto, la IA Agéntica se utilizó para:

| Rol del Agente | Responsabilidad |
|---------------|-----------------|
| **Plan Agent** | Analizar el diseño de Stitch, inspeccionar el proyecto local, crear planes de implementación y delegar tareas |
| **Fullstack-Pro Agent** | Implementar componentes React, CSS Modules, lógica de navegación y lógica de negocio |
| **QA-Tester Agent** | Ejecutar pruebas de aceptación, analizar riesgos, verificar accesibilidad (WCAG 2.1 AA) |
| **Explore Agent** | Inspeccionar la estructura del repositorio, verificar convenciones de código |

## Características de la Aplicación

### Pantalla Principal (Catalog)
- **Listado de productos**: Muestra productos de segunda mano con imagen, nombre, categoría y precio
- **Búsqueda**: Filtro por nombre de producto (case-insensitive, búsqueda parcial)
- **Filtro por categoría**: Dropdown para filtrar por categoría (Furniture, Apparel, Ceramics & Home, Lighting, Collectibles)
- **Paginación**: Navegación entre páginas de resultados
- **Estado vacío**: Mensaje cuando no hay resultados que coincidan con los filtros
- **Responsive**: Diseño adaptable para móvil, tablet y desktop

### Arquitectura del Proyecto

```
DevStore/
├── src/
│   ├── App.jsx              # Router principal (React Router DOM)
│   ├── main.jsx             # Punto de entrada de React
│   ├── setupTests.jsx       # Configuración de tests (Vitest + Testing Library)
│   ├── assets/
│   │   └── data.json        # Datos de productos (16 productos)
│   ├── components/
│   │   ├── ProductCard/     # Tarjeta de producto individual
│   │   ├── ProductList/     # Lista de productos
│   │   ├── SearchBar/       # Barra de búsqueda
│   │   └── CategoryFilter/  # Filtro por categoría
│   ├── pages/
│   │   └── Home/            # Página principal (catálogo)
│   └── utils/
│       └── filterProducts.js # Utilidad de filtrado
├── public/
│   └── images/products/     # Imágenes de productos
├── tests/
│   └── e2e/
│       ├── catalog.spec.ts       # Pruebas E2E (Playwright)
│       └── screenshots.spec.ts   # Capturas de pantalla
├── vite.config.js           # Configuración de Vite
├── playwright.config.ts     # Configuración de Playwright
└── package.json             # Dependencias y scripts
```

## Stack Tecnológico

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| React | 18.3.1 | Framework de interfaz de usuario |
| React Router DOM | 6.26.2 | Enrutamiento del lado del cliente |
| Vite | 5.4.10 | Herramienta de construcción y servidor de desarrollo |
| CSS Modules | - | Estilos encapsulados por componente |
| Vitest | 2.1.4 | Framework de pruebas unitarias |
| @testing-library/react | 16.0.1 | Pruebas de componentes React |
| Playwright | Latest | Pruebas E2E y capturas de pantalla |
| JavaScript | ES6+ | Lenguaje de programación |

**Nota**: El proyecto utiliza **JavaScript puro** (no TypeScript) y **CSS Modules** (no Tailwind), según las convenciones del proyecto.

## Cómo Ejecutar el Proyecto

### Instalación de dependencias

```bash
npm install
```

### Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`.

### Producción

```bash
npm run build
npm run preview
```

### Pruebas Unitarias (Vitest)

```bash
npm test
```

### Pruebas E2E (Playwright)

```bash
npx playwright test
```

### Capturas de pantalla

```bash
npx playwright test tests/e2e/screenshots.spec.ts
```

Las capturas se guardan en `screenshots/`.

## Flujo de Trabajo con IA Agéntica

Este proyecto demuestra un flujo de trabajo de desarrollo asistido por IA Agéntica:

1. **Análisis**: El agente `plan` inspecciona el diseño de referencia (Stitch) y el proyecto local
2. **Planificación**: Se crea un plan detallado de implementación con tareas, dependencias y criterios de aceptación
3. **Implementación**: El agente `fullstack-pro` ejecuta las tareas siguiendo el plan
4. **QA**: El agente `qa-tester` ejecuta pruebas de aceptación y analiza riesgos
5. **Iteración**: Basándose en los resultados, se refinan los componentes y se corrigen defectos

## Archivos Importantes

| Archivo | Descripción |
|---------|-------------|
| `README.md` | Este archivo |
| `src/pages/Home/Home.jsx` | Componente principal del catálogo |
| `src/pages/Home/Home.module.css` | Estilos del catálogo (CSS Modules) |
| `src/components/ProductCard/ProductCard.jsx` | Componente de tarjeta de producto |
| `src/components/SearchBar/SearchBar.jsx` | Componente de búsqueda |
| `src/components/CategoryFilter/CategoryFilter.jsx` | Componente de filtro de categoría |
| `src/assets/data.json` | Datos de productos (16 productos) |
| `tests/e2e/catalog.spec.ts` | Pruebas E2E completas |
| `playwright.config.ts` | Configuración de Playwright |
| `vite.config.js` | Configuración de Vite |

## Aprendizajes Clave

Este proyecto demuestra que la IA Agéntica puede:

1. **Analizar código existente** y entender sus convenciones antes de hacer cambios
2. **Planificar implementaciones** complejas descomponiéndolas en tareas manejables
3. **Implementar código funcional** siguiendo las convenciones del proyecto
4. **Ejecutar pruebas de calidad** de forma autónoma
5. **Colaborar entre agentes especializados** para lograr un objetivo común

## Próximos Pasos Posibles

- Agregar autenticación de usuarios
- Implementar páginas de detalle de producto
- Agregar funcionalidad de carrito de compras
- Implementar pago con pasarela de pagos
- Agregar más pruebas de integración
- Mejorar la accesibilidad con herramientas automatizadas (axe-core)

---

*Proyecto desarrollado como ejercicio de aprendizaje sobre IA Agéntica y desarrollo de software asistido por agentes autónomos.*
