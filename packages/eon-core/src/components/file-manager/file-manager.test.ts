import { describe, expect, it } from 'vitest';
import { EonFileManager } from './file-manager';

describe('EonFileManager', () => {
  it('has default values', () => {
    const component = new EonFileManager();
    expect(component.heading).toBe('Files');
    expect(component.items).toBe("Files|folder;Files/Cities|folder;Files/Contacts|folder;Files/Landscapes|folder;Files/Portraits|folder;Files/Widescreen|folder;Files/Widescreen/man-climbing-on-limestone-wall.jpg|image|34.3 KB|2026-04-07;Files/Widescreen/swimmer-underwater.jpg|image|51.8 KB|2026-04-07;Files/Widescreen/typing-male-hands.jpg|image|31.2 KB|2026-04-07;Files/Widescreen/woman-using-laptop.jpg|image|23.8 KB|2026-04-07;Files/Widescreen/woman-using-notebook.jpg|image|45.2 KB|2026-04-07;Files/Landscapes/alpine-lake.jpg|image|18.6 KB|2026-04-05;Files/Contacts/vendor-list.csv|doc|12.1 KB|2026-04-01;Files/Portraits/creative-director.jpg|image|28.4 KB|2026-03-26");
    expect(component.currentPath).toBe('Files/Widescreen');
    expect(component.showSearch).toBe(true);
    expect(component.searchPlaceholder).toBe('Search files');
    expect(component.showPreview).toBe(true);
    expect(component.allowCreate).toBe(true);
    expect(component.allowUpload).toBe(true);
    expect(component.allowDownload).toBe(true);
    expect(component.allowRename).toBe(true);
    expect(component.allowDelete).toBe(true);
  });

  it('sets heading property', () => {
    const component = new EonFileManager();
    component.heading = 'test-value';
    expect(component.heading).toBe('test-value');
  });

  it('sets items property', () => {
    const component = new EonFileManager();
    component.items = 'test-value';
    expect(component.items).toBe('test-value');
  });

  it('sets currentPath property', () => {
    const component = new EonFileManager();
    component.currentPath = 'test-value';
    expect(component.currentPath).toBe('test-value');
  });

  it('sets showSearch property', () => {
    const component = new EonFileManager();
    component.showSearch = true;
    expect(component.showSearch).toBe(true);
  });

  it('sets searchPlaceholder property', () => {
    const component = new EonFileManager();
    component.searchPlaceholder = 'test-value';
    expect(component.searchPlaceholder).toBe('test-value');
  });

  it('sets showPreview property', () => {
    const component = new EonFileManager();
    component.showPreview = true;
    expect(component.showPreview).toBe(true);
  });

  it('sets allowCreate property', () => {
    const component = new EonFileManager();
    component.allowCreate = true;
    expect(component.allowCreate).toBe(true);
  });

  it('sets allowUpload property', () => {
    const component = new EonFileManager();
    component.allowUpload = true;
    expect(component.allowUpload).toBe(true);
  });

  it('sets allowDownload property', () => {
    const component = new EonFileManager();
    component.allowDownload = true;
    expect(component.allowDownload).toBe(true);
  });

  it('sets allowRename property', () => {
    const component = new EonFileManager();
    component.allowRename = true;
    expect(component.allowRename).toBe(true);
  });

  it('sets allowDelete property', () => {
    const component = new EonFileManager();
    component.allowDelete = true;
    expect(component.allowDelete).toBe(true);
  });

});
