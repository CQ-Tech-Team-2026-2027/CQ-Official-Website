export interface LoginCredentials {
  username: string;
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
