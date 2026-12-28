// Testing mock for @stencil/core/testing
import { expect } from 'vitest';

class SpecPage {
  async create<T>(component: any, html?: string): Promise<any> {
    return { component };
  }
}

function normalizeHtml(html: string): string {
  return html
    .replace(/\s+/g, ' ')
    .replace(/\s*>\s*/g, '>')
    .replace(/\s*<\s*/g, '<')
    .trim();
}

const newSpecPage = (options: any) => {
  const root = options.html ? document.createElement('div') : null;
  if (root && options.html) {
    root.innerHTML = options.html;
  }
  
  return {
    component: options.components?.[0],
    root: root,
    html: () => root ? root.innerHTML : '',
    autoApplyChanges: true,
    expect: (element: any) => ({
      toEqualHtml: (expected: string) => {
        const actual = element ? element.innerHTML.trim() : '';
        const expectedNormalized = normalizeHtml(expected);
        const actualNormalized = normalizeHtml(actual);
        expect(actualNormalized).toEqual(expectedNormalized);
      },
    }),
    get rootElement() {
      return root;
    },
  };
};

export { SpecPage, newSpecPage };
export default SpecPage;
