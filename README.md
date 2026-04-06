# Character Lab RM (Aeroméxico UI Challenge)

A responsive, high-performance web application built with **React 19 & Next.js** to query and display the Rick and Morty API universe, conforming to a strict dark neon aesthetic.

It allows users to search characters, view detailed stats, and manage a favorite character collection utilizing `json-server` and Redux Toolkit.

---

## 🛠 Instalación y Ejecución

Para iniciar el proyecto en tu máquina local, por favor sigue estos pasos:

1. **Instalar dependencias:**
   \`\`\`bash
   npm install
   \`\`\`

2. **Levantar el servicio de la API Local (JSON Server):**
   Abre una terminal y ejecuta el siguiente comando. Esto levantará nuestro servidor falso en el puerto 3001 para guardar los favoritos localmente.
   \`\`\`bash
   npm run server
   \`\`\`

3. **Ejecutar el entorno de desarrollo:**
   Abre **una nueva pestaña/terminal** y ejecuta el proyecto Next.js y React 19:
   \`\`\`bash
   npm run dev
   \`\`\`

   La aplicación estará disponible en [http://localhost:3000](http://localhost:3000).

4. **Correr Pruebas Unitarias:**
   Se ha integrado `jest` junto a `react-testing-library` para verificar los componentes y la lógica de estado. Las pruebas se pueden correr con:
   \`\`\`bash
   npm run test
   \`\`\`

---

## 💡 Preguntas del Challenge

### ¿Qué es lo que más te gustó de TU desarrollo?
Me encantó la oportunidad de replicar un diseño pixel-perfect utilizando CSS Modules combinados con las capacidades modernas de React 19. Implementar la interfaz para que funcionara dinámicamente y coincidiera con el tema oscuro/neón de Rick And Morty de Figma resultó ser un desafío visualmente muy gratificante. En particular, crear el layout de grid responsivo que priorizaba la usabilidad y la estética (con transiciones fluidas en las tarjetas) fue muy divertido.

### Si hubieras tenido más tiempo ¿qué hubieras mejorado o qué más hubieras hecho?
1. **Optimización Avanzada de Carga:** Hubiera integrado paginación con "Infinite Scroll" usando `IntersectionObserver`, además de Skeleton loaders más elaborados (y animados) mientras los servicios o la API devuelven repuestas.
2. **Animaciones Fluidas (Framer Motion o View Transitions):** Hubiera añadido micro-animaciones al entrar y salir del modo Hero detallado, especialmente en móvil, haciendo que la vista se sintiera como un popup o drawer dinámico.
3. **Persistencia Avanzada y Optimistic UI:** Modificar la lógica de "Favoritos" en Redux no solo para esperar la confirmación de la respuesta HTTP, sino aplicar UI Optimista para que las pulsaciones se sientan instantáneas al usuario incluso con redes lentas.

### Descríbenos un pain point o bug con el que te hayas encontrado y cómo lo solucionaste.
**Pain point:** Un inconveniente técnico surgió en la instalación de dependencias y emparejamiento con el ecosistema de React 19 y testing (@testing-library/react y @types/react). El salto a la versión más nueva trajo conflictos de `peerDependencies` con Jest y las versiones predeterminadas.
**Solución:** Tuve que orquestar cuidadosamente las configuraciones de `--legacy-peer-deps` e indicar explícitamente conversiones y tipos de parámetros `any` y `unknown` que el nuevo compilador de Typescript para Next.js no perdonaba en el build, asegurando que las funciones como `.map((char: Character))` fuesen absolutamente predecibles a lo largo del estado de Redux Toolkit. De esta manera aislamos el problema de tipado que pausaba las compilaciones y estandarizamos la respuesta de red.
