// Champ de date (Android / iOS) : un appui ouvre le calendrier du système.
// La version web est dans DateField.web.tsx (calendrier du navigateur).
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import React, { useState } from 'react';
import { Platform, Pressable, StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { dateVersIso, formaterDateFR, isoVersDate } from '@/lib/dates';

export type DateFieldProps = {
  /** Date au format « AAAA-MM-JJ », ou '' si aucune date choisie. */
  value: string;
  onChange: (iso: string) => void;
  placeholder?: string;
  /** Affiche une croix pour effacer (pour les dates facultatives). */
  clearable?: boolean;
  style?: StyleProp<ViewStyle>;
};

export default function DateField({ value, onChange, placeholder = 'Choisir une date', clearable = false, style }: DateFieldProps) {
  const [ouvert, setOuvert] = useState(false);

  const surChangement = (event: DateTimePickerEvent, date?: Date) => {
    setOuvert(false);
    if (event.type === 'set' && date) onChange(dateVersIso(date));
  };

  return (
    <View>
      <Pressable style={[styles.champ, style]} onPress={() => setOuvert(true)}>
        <Text style={value ? styles.texte : styles.placeholder}>
          {value ? formaterDateFR(value) : placeholder}
        </Text>
        {clearable && value ? (
          <Pressable onPress={() => onChange('')} hitSlop={10}>
            <Ionicons name="close-circle" size={16} color="#8a93a3" />
          </Pressable>
        ) : (
          <Ionicons name="calendar-outline" size={16} color="#8a93a3" />
        )}
      </Pressable>

      {ouvert && (
        <DateTimePicker
          value={value ? isoVersDate(value) : new Date()}
          mode="date"
          display={Platform.OS === 'ios' ? 'inline' : 'default'}
          onChange={surChangement}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  champ: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#0f1115',
    borderColor: '#262b36',
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  texte: { color: '#e8edf4', fontSize: 13 },
  placeholder: { color: '#8a93a3', fontSize: 13 },
});
