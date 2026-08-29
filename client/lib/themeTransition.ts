export const createPolygonAnimation = () => {
  const darkFrom = 'polygon(50% -71%, -50% 71%, -50% 71%, 50% -71%)'
  const darkTo = 'polygon(50% -71%, -50% 71%, 50% 171%, 171% 50%)'
  const lightFrom = 'polygon(171% 50%, 50% 171%, 50% 171%, 171% 50%)'
  const lightTo = 'polygon(171% 50%, 50% 171%, -50% 71%, 50% -71%)'

  return `
    ::view-transition-group(root) {
      animation-duration: 0.7s;
      animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
    }
          
    ::view-transition-new(root) {
      animation-name: reveal-light-top-left;
    }

    ::view-transition-old(root),
    .dark::view-transition-old(root) {
      animation: none;
      z-index: -1;
    }
    .dark::view-transition-new(root) {
      animation-name: reveal-dark-top-left;
    }

    @keyframes reveal-dark-top-left {
      from {
        clip-path: ${darkFrom};
      }
      to {
        clip-path: ${darkTo};
      }
    }

    @keyframes reveal-light-top-left {
      from {
        clip-path: ${lightFrom};
      }
      to {
        clip-path: ${lightTo};
      }
    }
  `
}

export const updateThemeTransitionStyles = () => {
  if (typeof window === 'undefined') return

  const styleId = 'theme-transition-styles'
  let styleElement = document.getElementById(styleId) as HTMLStyleElement

  if (!styleElement) {
    styleElement = document.createElement('style')
    styleElement.id = styleId
    document.head.appendChild(styleElement)
  }

  styleElement.textContent = createPolygonAnimation()
}
