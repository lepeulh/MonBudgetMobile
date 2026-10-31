// Champ de date (web) : un clic n'importe où dans le champ ouvre le calendrier du navigateur.
import React from 'react';

import type { DateFieldProps } from './DateField';

export default function DateField({ value, onChange, clearable = false }: DateFieldProps) {
  return (
    <input
      type="date"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onClick={(e) => {
        try {
          e.currentTarget.showPicker();
        } catch {
          // Navigateur ancien : le calendrier s'ouvre avec l'icône, ce n'est pas grave.
        }
      }}
      // Champ vidable avec la touche Suppr ; « clearable » n'a pas d'autre effet sur le web.
      required={!clearable}
      style={{
        width: '100%',
        boxSizing: 'border-box',
        backgroundColor: '#0f1115',
        color: '#e8edf4',
        border: '1px solid #262b36',
        borderRadius: 6,
        padding: 10,
        fontSize: 13,
        fontFamily: 'inherit',
        colorScheme: 'dark',
        outline: 'none',
        cursor: 'pointer',
      }}
    />
  );
}
