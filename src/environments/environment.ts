export const environment = {
  production: false,
  // Em desenvolvimento as chamadas vão para /api, que o proxy (src/proxy.conf.json)
  // redireciona para o json-server local (npm run backend).
  baseUrl: '/api',
};
