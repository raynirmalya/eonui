import { describe, expect, it } from 'vitest';
import { EonVectorMap } from './vector-map';

describe('EonVectorMap', () => {
  it('has default values', () => {
    const component = new EonVectorMap();
    expect(component.heading).toBe('Nominal GDP');
    expect(component.subtitle).toBe('in millions of US dollars');
    expect(component.items).toBe('Canada|5200000;Greenland|90000;Brazil|2100000;Europe|3900000;Africa|1200000;Russia|2500000;China|18000000;India|3700000;Australia|1700000');
    expect(component.markers).toBe('Toronto|170|160;London|452|170;Shanghai|720|262;Sydney|810|446');
    expect(component.routes).toBe('Atlantic corridor|170|160|452|170;Growth route|452|170|720|262;Pacific route|720|262|810|446');
    expect(component.showLegend).toBe(true);
    expect(component.legendTitle).toBe('Legend');
    expect(component.showControls).toBe(true);
    expect(component.allowZoom).toBe(true);
    expect(component.showLabels).toBe(true);
    expect(component.showMarkers).toBe(true);
    expect(component.showRoutes).toBe(true);
  });

  it('sets heading property', () => {
    const component = new EonVectorMap();
    component.heading = 'test-value';
    expect(component.heading).toBe('test-value');
  });

  it('sets subtitle property', () => {
    const component = new EonVectorMap();
    component.subtitle = 'test-value';
    expect(component.subtitle).toBe('test-value');
  });

  it('sets items property', () => {
    const component = new EonVectorMap();
    component.items = 'test-value';
    expect(component.items).toBe('test-value');
  });

  it('sets markers property', () => {
    const component = new EonVectorMap();
    component.markers = 'test-value';
    expect(component.markers).toBe('test-value');
  });

  it('sets routes property', () => {
    const component = new EonVectorMap();
    component.routes = 'test-value';
    expect(component.routes).toBe('test-value');
  });

  it('sets showLegend property', () => {
    const component = new EonVectorMap();
    component.showLegend = true;
    expect(component.showLegend).toBe(true);
  });

  it('sets legendTitle property', () => {
    const component = new EonVectorMap();
    component.legendTitle = 'test-value';
    expect(component.legendTitle).toBe('test-value');
  });

  it('sets showControls property', () => {
    const component = new EonVectorMap();
    component.showControls = true;
    expect(component.showControls).toBe(true);
  });

  it('sets allowZoom property', () => {
    const component = new EonVectorMap();
    component.allowZoom = true;
    expect(component.allowZoom).toBe(true);
  });

  it('sets showLabels property', () => {
    const component = new EonVectorMap();
    component.showLabels = true;
    expect(component.showLabels).toBe(true);
  });

  it('sets showMarkers property', () => {
    const component = new EonVectorMap();
    component.showMarkers = true;
    expect(component.showMarkers).toBe(true);
  });

  it('sets showRoutes property', () => {
    const component = new EonVectorMap();
    component.showRoutes = true;
    expect(component.showRoutes).toBe(true);
  });

});
