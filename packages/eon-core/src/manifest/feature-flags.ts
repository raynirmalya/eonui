import type { ComponentFeatureFlag, FeatureFlagConfig } from './feature-flag-types';

export const componentFeatureFlags: ComponentFeatureFlag[] = [
  {
    component: 'eon-button',
    category: 'actions',
    features: {
      variants: {
        enabled: true,
        options: ['solid', 'outline', 'ghost', 'text'],
        default: 'solid',
        description: 'Visual button variants'
      },
      sizes: {
        enabled: true,
        options: ['sm', 'md', 'lg'],
        default: 'md',
        description: 'Button size options'
      },
      loading: {
        enabled: true,
        description: 'Loading state support'
      },
      disabled: {
        enabled: true,
        description: 'Disabled state support'
      },
      iconOnly: {
        enabled: true,
        description: 'Icon-only button variant'
      },
      iconPrefix: {
        enabled: true,
        description: 'Leading icon support'
      },
      iconSuffix: {
        enabled: true,
        description: 'Trailing icon support'
      }
    }
  },
  {
    component: 'eon-input',
    category: 'forms',
    features: {
      types: {
        enabled: true,
        options: ['text', 'email', 'password', 'search', 'tel', 'url'],
        default: 'text',
        description: 'Input type variants'
      },
      clearButton: {
        enabled: true,
        description: 'Inline clear button'
      },
      revealButton: {
        enabled: true,
        description: 'Password reveal toggle'
      },
      characterCount: {
        enabled: true,
        description: 'Character count display'
      },
      maxLength: {
        enabled: true,
        description: 'Maximum length enforcement'
      },
      helpText: {
        enabled: true,
        description: 'Helper text support'
      },
      errorText: {
        enabled: true,
        description: 'Error message display'
      },
      invalid: {
        enabled: true,
        description: 'Invalid state styling'
      },
      readOnly: {
        enabled: true,
        description: 'Read-only mode'
      }
    }
  },
  {
    component: 'eon-select',
    category: 'forms',
    features: {
      search: {
        enabled: true,
        description: 'Search/filter within options'
      },
      multiSelect: {
        enabled: true,
        description: 'Multiple selection support'
      },
      clearButton: {
        enabled: true,
        description: 'Clear selected value'
      },
      dropdownButton: {
        enabled: true,
        description: 'Dropdown button variant'
      },
      tags: {
        enabled: true,
        description: 'Tag display for selected values'
      },
      customItemTemplate: {
        enabled: true,
        description: 'Custom item rendering'
      },
      groupBy: {
        enabled: true,
        description: 'Group options by category'
      }
    }
  },
  {
    component: 'eon-data-grid',
    category: 'data',
    features: {
      sorting: {
        enabled: true,
        description: 'Column sorting'
      },
      filtering: {
        enabled: true,
        description: 'Row filtering'
      },
      grouping: {
        enabled: true,
        description: 'Column grouping'
      },
      paging: {
        enabled: true,
        options: ['numeric', 'scroll', 'infinite'],
        default: 'numeric',
        description: 'Paging mode'
      },
      selection: {
        enabled: true,
        options: ['single', 'multiple'],
        default: 'single',
        description: 'Row selection mode'
      },
      editing: {
        enabled: true,
        options: ['row', 'cell', 'batch'],
        default: 'row',
        description: 'Edit mode'
      },
      columnReordering: {
        enabled: true,
        description: 'Drag-to-reorder columns'
      },
      columnResizing: {
        enabled: true,
        description: 'Resize columns by dragging'
      },
      virtualization: {
        enabled: true,
        description: 'Virtualized rendering for large datasets'
      },
      export: {
        enabled: true,
        options: ['csv', 'excel'],
        default: [],
        description: 'Export formats'
      }
    }
  },
  {
    component: 'eon-tabs',
    category: 'navigation',
    features: {
      scrollable: {
        enabled: true,
        description: 'Scrollable tabs when overflow'
      },
      vertical: {
        enabled: true,
        description: 'Vertical tab orientation'
      },
      pillStyle: {
        enabled: true,
        description: 'Pill-style tabs'
      },
      centered: {
        enabled: true,
        description: 'Center-aligned tabs'
      },
      justified: {
        enabled: true,
        description: 'Justified tab width'
      }
    }
  },
  {
    component: 'eon-dialog',
    category: 'overlays',
    features: {
      modal: {
        enabled: true,
        options: ['true', 'false', 'alert', 'confirm'],
        default: 'true',
        description: 'Modal type'
      },
      closeOnOutsideClick: {
        enabled: true,
        description: 'Close on backdrop click'
      },
      closeOnEsc: {
        enabled: true,
        description: 'Close on Escape key'
      },
      maxWidth: {
        enabled: true,
        options: ['sm', 'md', 'lg', 'xl', 'full'],
        default: 'md',
        description: 'Maximum dialog width'
      },
      draggable: {
        enabled: false,
        description: 'Draggable dialog'
      },
      maximizable: {
        enabled: false,
        description: 'Maximize/restore button'
      }
    }
  },
  {
    component: 'eon-tooltip',
    category: 'overlays',
    features: {
      trigger: {
        enabled: true,
        options: ['hover', 'click', 'focus', 'manual'],
        default: 'hover',
        description: 'Activation trigger'
      },
      position: {
        enabled: true,
        options: ['top', 'bottom', 'left', 'right', 'auto'],
        default: 'top',
        description: 'Tooltip position'
      },
      delay: {
        enabled: true,
        description: 'Show/hide delay (ms)'
      },
      disabled: {
        enabled: true,
        description: 'Disable tooltip'
      }
    }
  },
  {
    component: 'eon-avatar',
    category: 'data display',
    features: {
      image: {
        enabled: true,
        description: 'Image source URL'
      },
      initials: {
        enabled: true,
        description: 'Show initials from name'
      },
      icon: {
        enabled: true,
        description: 'Display icon'
      },
      size: {
        enabled: true,
        options: ['sm', 'md', 'lg', 'xl', '2xl'],
        default: 'md',
        description: 'Avatar size'
      },
      status: {
        enabled: true,
        options: ['online', 'offline', 'away', 'busy'],
        description: 'Status indicator'
      },
      group: {
        enabled: true,
        description: 'Avatar group display'
      }
    }
  }
];

export const featureFlagConfig: FeatureFlagConfig = {
  defaultEnabled: true,
  defaultOptions: {
    default: null,
    options: null
  },
  themeSupport: ['generic', 'material', 'fluent'],
  accessibility: {
    default: true,
    enforced: true
  },
  responsive: {
    default: true,
    enforced: true
  }
};

export function getComponentFeatures(componentName: string): ComponentFeatureFlag | null {
  return componentFeatureFlags.find(f => f.component === componentName) || null;
}

export function isFeatureEnabled(componentName: string, featureName: string): boolean {
  const flags = getComponentFeatures(componentName);
  if (!flags || !flags.features[featureName]) {
    return featureFlagConfig.defaultEnabled;
  }
  return flags.features[featureName].enabled;
}

export function getFeatureOptions<T = string>(componentName: string, featureName: string): T[] | null {
  const flags = getComponentFeatures(componentName);
  if (!flags || !flags.features[featureName]) {
    return null;
  }
  return (flags.features[featureName].options as T[]) || null;
}

export function getFeatureDefault<T = string>(componentName: string, featureName: string): T | null {
  const flags = getComponentFeatures(componentName);
  if (!flags || !flags.features[featureName]) {
    return null;
  }
  return (flags.features[featureName].default as T) || null;
}
