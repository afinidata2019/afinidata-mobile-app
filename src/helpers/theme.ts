import { StyleSheet } from 'react-native';
import { colors } from './colors';

export const globalStyles = StyleSheet.create({
  styledButtonPrimary: {
    marginTop: 5,
    borderRadius: 25,
    textAlign: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.primary,
    padding: 10,
  },
  styledButtonPrimaryText: {
    fontSize: 16,
    color: 'white',
    fontWeight: 'bold',
  },
});
