
/**
 * @description Recebe uma data (new Date) e retorna no formato YYYY-MM-DD
 * @returns { string } YYYY-MM-DD
 */
export function formatDate(date : Date, separator : string = "-" , format : string = "yyyy-mm-dd" ) : string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-based
    const day = String(date.getDate()).padStart(2, '0');

    switch (format.toLowerCase()) {
        case "yyyy-mm-dd":
            return `${year}${separator}${month}${separator}${day}`;
        case "dd-mm-yyyy":
            return `${day}${separator}${month}${separator}${year}`;
        case "mm-dd-yyyy":
            return `${month}${separator}${day}${separator}${year}`;
        default:
            throw new Error("Unsupported date format. Use 'yyyy-mm-dd', 'dd-mm-yyyy', or 'mm-dd-yyyy'.");
    }
}


export function formatTimeAgo(date: Date): string {
    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    
    const msPerDay = 24 * 60 * 60 * 1000;
    const daysAgo = Math.floor(diffInMs / msPerDay);
  
    if (daysAgo < 1) {
      return "Hoje";
    } else if (daysAgo === 1) {
      return "Ontem";
    } else if (daysAgo < 7) {
      return `${daysAgo} Dias Atrás`;
    } else if (daysAgo < 30) {
      const weeksAgo = Math.floor(daysAgo / 7);
      return `${weeksAgo} Semana${weeksAgo > 1 ? 's' : ''} Atrás`;
    } else if (daysAgo < 365) {
      const monthsAgo = Math.floor(daysAgo / 30);
      return `${monthsAgo} Mês${monthsAgo > 1 ? 'es' : ''} Atrás`;
    } else if (daysAgo < 730) {
      return "1 Ano Atrás";
    } else {
      const day = date.getDate().toString().padStart(2, '0');
      const month = (date.getMonth() + 1).toString().padStart(2, '0'); // Month is 0-indexed
      const year = date.getFullYear();
      return `${day}/${month}/${year}`;
    }
  }
  