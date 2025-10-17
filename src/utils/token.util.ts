export const generateBasicToken = (login: string, password: string): string => {
  const credentials = `${login}:${password}`;
  return Buffer.from(credentials, 'utf8').toString('base64');
};
