export interface Environment {
  apiUrl: string;
  useMocks: boolean;
}

export const environment: Environment = {
  apiUrl: 'http://localhost:8080',
  useMocks: true,
};
