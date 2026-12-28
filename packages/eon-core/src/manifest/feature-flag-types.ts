export type ComponentFeature = {
  enabled: boolean;
  options?: string[];
  default?: string;
  description: string;
};

export type ComponentFeatureFlag = {
  component: string;
  category: string;
  features: Record<string, ComponentFeature>;
};

export type FeatureFlagConfig = {
  defaultEnabled: boolean;
  defaultOptions: {
    default: string | null;
    options: string[] | null;
  };
  themeSupport: string[];
  accessibility: {
    default: boolean;
    enforced: boolean;
  };
  responsive: {
    default: boolean;
    enforced: boolean;
  };
};

export type FeatureFlagState = {
  enabled: boolean;
  options?: string[];
  default?: string;
  description: string;
};
