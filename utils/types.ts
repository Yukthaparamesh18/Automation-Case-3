// Type definitions for API responses and payloads

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  expiresIn?: number;
  user?: {
    id: string;
    email: string;
  };
}

export interface LearningInstanceField {
  name: string;
  displayName: string;
  dataType: 'TEXT' | 'DATE' | 'NUMBER' | 'ADDRESS';
  featureType: 'KEY_VALUE';
  confidenceThreshold: number;
  isMandatory: boolean;
  isCustom: boolean;
}

export interface LearningInstanceTable {
  name: string;
  description: string;
}

export interface LearningInstancePayload {
  name: string;
  description: string;
  domainId: string;
  domainLanguageId: string;
  domainLanguageProviderId: string;
  fields: LearningInstanceField[];
  genaiFeature: {
    tableFieldSupported: boolean;
  };
  genaiProvider: string;
  isCloudExtraction: boolean;
  isDefault: boolean;
  isGenAIEnabled: boolean;
  isHeuristicFeedbackEnabled: boolean;
  locale: string;
  rules: any[];
  tables: LearningInstanceTable[];
  useGenai: boolean;
}

export interface LearningInstance {
  id: string;
  name: string;
  description?: string;
  status: string;
  domainId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ApiError {
  code: string;
  message: string;
  details: any;
}
