export interface LoginCredentials {
  email: string;
  password: string;
  securityAnswer: string;
}

export interface LoginFormProps {
  securityQuestion?: string;
  onAuthenticate?: (credentials: LoginCredentials) => Promise<void> | void;
}

export interface LoginShowcaseProps {
  quote?: string;
  quoteAuthor?: string;
}

export interface AuthenticatedAdmin {
  id: string;
  name: string;
  email: string;
  role: string;
}
