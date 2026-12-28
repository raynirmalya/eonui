import { describe, expect, it } from 'vitest';
import { EonGallery } from './gallery';

describe('EonGallery', () => {
  it('has default values', () => {
    const component = new EonGallery();
    expect(component.items).toBe('Coastal residence~Oceanfront suite with panoramic windows~Featured stay|#dbeafe,#93c5fd; Downtown studio~Creative review room and lounge~Urban workspace|#e0f2fe,#38bdf8; Forest retreat~Calm woodland lodge with spa access~Wellness escape|#dcfce7,#22c55e');
    expect(component.loop).toBe(true);
    expect(component.showNavButtons).toBe(true);
    expect(component.showIndicators).toBe(true);
    expect(component.showCaptions).toBe(true);
    expect(component.showThumbnails).toBe(false);
    expect(component.slideShow).toBe(false);
    expect(component.slideShowDelay).toBe(3200);
    expect(component.pauseOnHover).toBe(false);
    expect(component.keyboardNavigation).toBe(true);
    expect(component.height).toBe('');
    expect(component.startIndex).toBe(0);
    expect(component.showCounter).toBe(false);
    expect(component.thumbnailPosition).toBe('bottom');
  });

  it('sets items property', () => {
    const component = new EonGallery();
    component.items = 'test-value';
    expect(component.items).toBe('test-value');
  });

  it('sets loop property', () => {
    const component = new EonGallery();
    component.loop = true;
    expect(component.loop).toBe(true);
  });

  it('sets showNavButtons property', () => {
    const component = new EonGallery();
    component.showNavButtons = true;
    expect(component.showNavButtons).toBe(true);
  });

  it('sets showIndicators property', () => {
    const component = new EonGallery();
    component.showIndicators = true;
    expect(component.showIndicators).toBe(true);
  });

  it('sets showCaptions property', () => {
    const component = new EonGallery();
    component.showCaptions = true;
    expect(component.showCaptions).toBe(true);
  });

  it('sets showThumbnails property', () => {
    const component = new EonGallery();
    component.showThumbnails = true;
    expect(component.showThumbnails).toBe(true);
  });

  it('sets slideShow property', () => {
    const component = new EonGallery();
    component.slideShow = true;
    expect(component.slideShow).toBe(true);
  });

  it('sets slideShowDelay property', () => {
    const component = new EonGallery();
    component.slideShowDelay = 999;
    expect(component.slideShowDelay).toBe(999);
  });

  it('sets pauseOnHover property', () => {
    const component = new EonGallery();
    component.pauseOnHover = true;
    expect(component.pauseOnHover).toBe(true);
  });

  it('sets keyboardNavigation property', () => {
    const component = new EonGallery();
    component.keyboardNavigation = true;
    expect(component.keyboardNavigation).toBe(true);
  });

  it('sets height property', () => {
    const component = new EonGallery();
    component.height = 'test-value';
    expect(component.height).toBe('test-value');
  });

  it('sets startIndex property', () => {
    const component = new EonGallery();
    component.startIndex = 999;
    expect(component.startIndex).toBe(999);
  });

  it('sets showCounter property', () => {
    const component = new EonGallery();
    component.showCounter = true;
    expect(component.showCounter).toBe(true);
  });

  it('sets thumbnailPosition property', () => {
    const component = new EonGallery();
    component.thumbnailPosition = 'side';
    expect(component.thumbnailPosition).toBe('side');
  });
});
