import { vitest } from 'vitest';

vitest.mock('@stencil/core', () => ({
  Component: (options: any) => (target: any) => {
    target.__stencilOptions = options;
    return target;
  },
  Prop: (options?: any) => (target: any, propKey: string) => {
    target.__propMetadata = target.__propMetadata || {};
    target.__propMetadata[propKey] = options;
  },
  Watch: (watchProp: string) => (target: any, propKey: string) => {
    target.__watchMetadata = target.__watchMetadata || {};
    target.__watchMetadata[propKey] = watchProp;
  },
  Method: (options?: any) => (target: any, propKey: string) => {
    target.__methodMetadata = target.__methodMetadata || {};
    target.__methodMetadata[propKey] = options;
  },
  Element: (options?: any) => (target: any, propKey: string) => {
    target.__elementMetadata = target.__elementMetadata || {};
    target.__elementMetadata[propKey] = options;
  },
  Event: (options?: any) => (target: any, propKey: string) => {
    target.__eventMetadata = target.__eventMetadata || {};
    target.__eventMetadata[propKey] = options;
  },
  State: (options?: any) => (target: any, propKey: string) => {
    target.__stateMetadata = target.__stateMetadata || {};
    target.__stateMetadata[propKey] = options;
  },
  Host: (options?: any) => (target: any, propKey: string) => {
    target.__hostMetadata = target.__hostMetadata || {};
    target.__hostMetadata[propKey] = options;
  },
  Listen: (eventName: string, options?: any) => (target: any, propKey: string) => {
    target.__listenMetadata = target.__listenMetadata || {};
    target.__listenMetadata[propKey] = { eventName, options };
  },
  AttachInternals: (options?: any) => (target: any, propKey: string) => {
    target.__attachInternals = true;
  },
}));

vitest.mock('@stencil/core/testing', () => ({
  SpecPage: class SpecPage {
    async create<T>(component: any, html?: string): Promise<any> {
      return { component };
    }
  },
  newSpecPage: (options: any) => ({
    component: options.components?.[0],
    root: null,
    html: () => '',
    autoApplyChanges: true,
  }),
}));
