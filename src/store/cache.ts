/**
 * Função para armazenar dados no localStorage com timestamp.
 * @param {string} key - A chave para o armazenamento.
 * @param {any} data - Os dados a serem armazenados.
 */
export function storeInCache(key : string, data : any) {
    const cachedData = {
      data,
      timestamp: Date.now(),
    };
    localStorage.setItem(key, JSON.stringify(cachedData));
  }
  
  /**
   * Função para recuperar dados do cache com verificação de validade.
   * @param {string} key - A chave para recuperar os dados do armazenamento.
   * @param {number} cacheDuration - A duração do cache em milissegundos.
   * @returns {any|null} - Retorna os dados armazenados se forem válidos, ou null se expirados ou não existentes.
   */
 export function getFromCache(key : string, cacheDuration : number) {
    const cachedData = localStorage.getItem(key);

    if (cachedData) {
        const { data, timestamp } = JSON.parse(cachedData);
        const isCacheValid = (Date.now() - timestamp) < cacheDuration;

        if (isCacheValid) {
            return data; // Return valid cached data
        } else {
            localStorage.removeItem(key); // Remove expired cache
        }
    }

    return null;
}
  