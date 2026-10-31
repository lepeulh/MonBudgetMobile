// Sur le web, Alert.alert() de React Native n'affiche RIEN (c'est une fonction vide).
// Ce fichier la remplace, sur le web uniquement, par les boîtes de dialogue du navigateur.
// À importer UNE SEULE FOIS, tout en haut de src/app/_layout.tsx :
//   import '@/lib/alert-web';
import { Alert, AlertButton, Platform } from 'react-native';

if (Platform.OS === 'web') {
  Alert.alert = (titre: string, message?: string, boutons?: AlertButton[]) => {
    const texte = message ? `${titre}\n\n${message}` : titre;

    // Simple message (aucun bouton, ou un seul bouton « OK »)
    if (!boutons || boutons.length <= 1) {
      window.alert(texte);
      boutons?.[0]?.onPress?.();
      return;
    }

    // Choix entre deux boutons ou plus : confirmer / annuler
    const annuler = boutons.find((b) => b.style === 'cancel');
    const confirmer = boutons.find((b) => b.style !== 'cancel') ?? boutons[boutons.length - 1];
    if (window.confirm(texte)) confirmer.onPress?.();
    else annuler?.onPress?.();
  };
}
