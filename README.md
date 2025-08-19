# Frontend Mentor - Article preview component solution

Esta es mi solución al [reto *Article Preview Component* de Frontend Mentor](https://www.frontendmentor.io/challenges/article-preview-component-dYBN_pYFT).  
Los retos de Frontend Mentor ayudan a mejorar las habilidades de desarrollo construyendo proyectos reales.  

## Tabla de contenidos  

- [Resumen](#resumen)  
  - [El reto](#el-reto)  
  - [Captura de pantalla](#captura-de-pantalla)  
  - [Enlaces](#enlaces)  
- [Mi proceso](#mi-proceso)  
  - [Construido con](#construido-con)  
  - [Lo que aprendí](#lo-que-aprendí)  
  - [Desarrollo futuro](#desarrollo-futuro)  
  - [Recursos útiles](#recursos-útiles)  
- [Autor](#autor)  
- [Agradecimientos](#agradecimientos)  

---

## Resumen  

### El reto  

Los usuarios deben poder:  

- Ver el diseño óptimo del componente según el tamaño de la pantalla de su dispositivo.  
- Mostrar los enlaces para compartir en redes sociales al hacer clic en el ícono de compartir.  

### Captura de pantalla  

![Vista previa del proyecto](./design/solution-desktop.png)  
![Vista previa del proyecto](./design/solution-mobile.png)  


### Enlaces  

- URL de la solución: [GitHub](https://github.com/marco-moya/Article-preview-component-solution/)  
- Sitio en vivo: [GitHub Page](https://marco-moya.github.io/Article-preview-component-solution)  

---

## Mi proceso  

### Construido con  

- HTML5 semántico  
- Propiedades personalizadas de CSS  
- Flexbox  
- CSS Grid  
- Flujo de trabajo *mobile-first*  
- Sass para organizar estilos  

### Lo que aprendí  

Durante este proyecto reforcé conceptos importantes:  

1. **Uso de Sass con mixins** para reutilizar código de alineación y *media queries*.  
2. **Toggling con JavaScript** para mostrar y ocultar el panel de compartir al hacer clic.  
3. **Diseño adaptable** que cambia entre *flexbox* en móvil y *grid* en escritorio.  

Ejemplo de código que me gustó:  

```js
const d = document,
  $author = d.getElementById("author"),
  $sharePanel = d.getElementById("share-panel"),
  $btnShare = d.getElementById("btn-share");

$btnShare.addEventListener("click", (e) => {
  $sharePanel.classList.toggle("hidden");
  $btnShare.classList.toggle("active");
});
````

### Desarrollo futuro

Quiero seguir mejorando:

- Implementar animaciones para la aparición y desaparición del panel de compartir.

- Probar el componente con accesibilidad (uso de teclado y aria-labels).

- Integrar el flujo con un backend falso que registre el número de veces que se comparte.

### Recursos útiles

- [MDN Web Docs - Flexbox](https://developer.mozilla.org/es/docs/Learn/CSS/CSS_layout/Flexbox) - Me ayudó a mejorar la maquetación responsiva.

- [CSS Tricks - Guía completa de Grid](https://css-tricks.com/snippets/css/complete-guide-grid/) - Muy útil para entender cómo estructurar la versión de escritorio.

## Autor

- Frontend Mentor - [@marco-moya](https://www.frontendmentor.io/profile/marco-moya)

## Agradecimientos

Gracias a Frontend Mentor por los retos y a la comunidad por la inspiración y feedback.