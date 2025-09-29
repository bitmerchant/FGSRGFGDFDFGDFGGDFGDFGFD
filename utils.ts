// Utility functions for the KAIROS app

/**
 * Formats a number into a BRL currency string.
 * e.g., 49.99 -> "R$ 49,99"
 * @param value The number to format.
 * @returns The formatted currency string.
 */
export const formatCurrency = (value: number): string => {
  return `R$ ${value.toFixed(2).replace('.', ',')}`;
};

export const formatTime = (hours: number, minutes: number): string => {
    let message = "";
    if (hours > 0) {
        message += `${hours} hora${hours > 1 ? 's' : ''}`;
        if (minutes > 0) message += ` e `;
    }
    if (minutes > 0) {
        message += `${minutes} minuto${minutes > 1 ? 's' : ''}`;
    }
    // Handle the "23 horas e 60 minutos" case specifically if needed, otherwise it correctly becomes "24 horas"
    if (hours === 23 && minutes === 60) {
        return "24 horas"; // Or "23 horas e 60 minutos" if strictly required
    }
    return message || "breve";
};