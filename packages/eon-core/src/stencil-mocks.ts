// Stencil decorator mocks for jsdom environment
// These decorators are only available in the Stencil compiler environment

// Stencil decorator types matching @stencil/core
type ClassDecorator = (target: Object) => void;
type PropertyDecorator = (target: Object, propertyKey: string | symbol) => void;
type PropertyDecoratorFactory = (options?: unknown) => PropertyDecorator;
type MethodDecorator = (target: Object, propertyKey: string | symbol, descriptor: PropertyDescriptor) => PropertyDescriptor | void;
type MethodDecoratorFactory = (options?: unknown) => MethodDecorator;

// Export decorators with proper types
export const Component: (config: { tag: string; styleUrls?: string[]; formAssociated?: boolean; shadow?: boolean }) => ClassDecorator = 
  (config: { tag: string; styleUrls?: string[]; formAssociated?: boolean; shadow?: boolean }) => 
  (target: Object): void => {
    (target as any).__componentConfig = config;
    
    // Register component with customElements if available (test environment)
    if (typeof window !== 'undefined' && window.customElements && typeof window.customElements.define === 'function') {
      const tagName = config.tag;
      if (!window.customElements.get(tagName)) {
        window.customElements.define(tagName, target as any);
      }
    }
  };

export const AttachInternals: () => PropertyDecorator = 
  (): PropertyDecorator => 
  (target: Object, propertyKey: string | symbol): void => {
    // No-op
  };

export const Element: () => PropertyDecorator = 
  (): PropertyDecorator => 
  (target: Object, propertyKey: string | symbol): void => {
    // No-op
  };

export const Event: <T = unknown>() => PropertyDecorator = 
  <T = unknown>(): PropertyDecorator => 
  (target: Object, propertyKey: string | symbol): void => {
    // No-op
  };

export const EventEmitter: () => PropertyDecorator = 
  (): PropertyDecorator => 
  (target: Object, propertyKey: string | symbol): void => {
    // No-op
  };

export const Host: () => PropertyDecorator = 
  (): PropertyDecorator => 
  (target: Object, propertyKey: string | symbol): void => {
    // No-op
  };

export const Prop: PropertyDecoratorFactory = 
  (options?: unknown): PropertyDecorator => 
  (target: Object, propertyKey: string | symbol): void => {
    // Record property metadata for TypeScript class field initialization
    const constructor = target.constructor as any;
    if (!constructor.__propMetadata) {
      constructor.__propMetadata = {};
    }
    constructor.__propMetadata[String(propertyKey)] = options || {};
  };

export const State: PropertyDecoratorFactory = 
  (options?: unknown): PropertyDecorator => 
  (target: Object, propertyKey: string | symbol): void => {
    // No-op decorator
  };

export const Watch: (value: string) => MethodDecorator = 
  (value: string): MethodDecorator => 
  (target: Object, propertyKey: string | symbol, descriptor: PropertyDescriptor): void => {
    // No-op decorator
  };

export const Method: () => MethodDecorator = 
  (): MethodDecorator => 
  (target: Object, propertyKey: string | symbol, descriptor: PropertyDescriptor): void => {
    // No-op decorator
  };

export function h(tagName: string, _attrs?: unknown, ..._children: unknown[]): unknown {
  return { tagName, type: 'virtual' };
}

export const Fragment = (props: { children: unknown }): unknown => props.children;

// Testing mock for @stencil/core/testing
export class SpecPage {
  constructor() {}
  async create<T>(component: any, html?: string): Promise<any> {
    return { component };
  }
}
export const newSpecPage = SpecPage.prototype.create.bind(new SpecPage());

// Note: ElementInternals is provided by lib.dom.d.ts in TypeScript
// and includes all required properties for form-associated components
