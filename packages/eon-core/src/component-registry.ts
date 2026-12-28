// Component registry for test setup
// This file dynamically imports all component classes and registers them with customElements

interface GlobImportMeta {
  glob: <T = unknown>(pattern: string, options: { eager: boolean }) => Record<string, T>;
}

const componentImports = (import.meta as unknown as GlobImportMeta).glob('./components/*/!(*.test|*.scss).tsx', { eager: true });

export function registerComponents() {
  const registeredComponents = new Map<string, any>();
  const originalDefine = typeof window !== 'undefined' ? window.customElements?.define : undefined;
  
  if (typeof window === 'undefined') return { registeredComponents };
  
  window.customElements = {
    define: (tagName: string, componentClass: any) => {
      registeredComponents.set(tagName, componentClass);
      if (originalDefine) {
        originalDefine.call(window.customElements, tagName, componentClass);
      }
    },
    get: (tagName: string) => registeredComponents.get(tagName) || undefined,
    whenDefined: (tagName: string) => {
      if (registeredComponents.has(tagName)) {
        return Promise.resolve();
      }
      return Promise.resolve();
    },
    upgrade: () => {}
  } as any;
  
  // Import and register all components
  for (const path in componentImports) {
    const module = componentImports[path] as any;
    if (module && module.default) {
      const ComponentClass = module.default;
      // Extract tag name from __componentConfig if available
      const config = (ComponentClass && ComponentClass.__componentConfig) || {};
      const tag = config.tag || path.split('/').pop()?.replace('.tsx', '');
      if (tag && ComponentClass) {
        window.customElements.define(tag, ComponentClass);
      }
    }
  }
  
  // Override createElement to use registered components
  const originalCreateElement = window.document.createElement.bind(window.document);
  window.document.createElement = (tagName: string) => {
    const ComponentClass = registeredComponents.get(tagName);
    if (ComponentClass) {
      return new ComponentClass() as unknown as HTMLElement;
    }
    return originalCreateElement(tagName);
  };
  
  return { registeredComponents };
}

// Auto-register on import in test environment
if (typeof window !== 'undefined' && window.customElements) {
  registerComponents();
}
