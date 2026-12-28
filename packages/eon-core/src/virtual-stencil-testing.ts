export class SpecPage {
  component: any;
  root: any;
  html = () => '';

  constructor(component: any, root: any) {
    this.component = component;
    this.root = root;
  }

  async waitForChanges() {
    await Promise.resolve();
  }
}

export const newSpecPage = (options: any) => {
  const componentClass = options.components?.[0];
  const root = new componentClass();
  return new SpecPage(componentClass, root);
};
