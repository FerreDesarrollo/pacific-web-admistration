export interface EstadoType {
    name: string;
    code: string;
}

export const EstadoService = {
    getData() {
        return [
            { name: 'Aguascalientes', code: 'AG' },
            { name: 'Baja California', code: 'BC' },
            { name: 'Baja California Sur', code: 'BS' },
            { name: 'Campeche', code: 'CM' },
            { name: 'Chiapas', code: 'CS' },
            { name: 'Chihuahua', code: 'CH' },
            { name: 'Coahuila', code: 'CO' },
            { name: 'Colima', code: 'CL' },
            { name: 'Durango', code: 'DG' },
            { name: 'Guanajuato', code: 'GT' },
            { name: 'Guerrero', code: 'GR' },
            { name: 'Hidalgo', code: 'HG' },
            { name: 'Jalisco', code: 'JA' },
            { name: 'Mexico', code: 'MX' },
            { name: 'Michoacán', code: 'MC' },
            { name: 'Morelos', code: 'MO' },
            { name: 'Nayarit', code: 'NA' },
            { name: 'Nuevo León', code: 'NL' },
            { name: 'Oaxaca', code: 'OA' },
            { name: 'Puebla', code: 'PU' },
            { name: 'Querétaro', code: 'QE' },
            { name: 'Quintana Roo', code: 'QR' },
            { name: 'San Luis Potosí', code: 'SL' },
            { name: 'Sinaloa', code: 'SI' },
            { name: 'Sonora', code: 'SO' },
            { name: 'Tabasco', code: 'TA' },
            { name: 'Tamaulipas', code: 'TM' },
            { name: 'Tlaxcala', code: 'TL' },
            { name: 'Veracruz', code: 'VE' },
            { name: 'Yucatán', code: 'YU' },
            { name: 'Zacatecas', code: 'ZA' }
        ];
    },

    getStates() {
        return Promise.resolve(this.getData());
    }
};
