import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import Screen from '../../src/components/Screen';
import AppText from '../../src/components/AppText';
import { colors } from '../../src/constants/colors';
import { spacing } from '../../src/constants/spacing';

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  icon: {
    backgroundColor: colors.surface,
    padding: spacing.sm,
    borderRadius: 999,
  },
});

export default function HomeScreen() {
  return (
    <Screen>
      <View style={styles.header}>
        <View>
          <AppText size="sm" color={colors.accent} weight="semibold">
            It's jamming time!
          </AppText>

          <AppText size="xxl" weight="bold">
            Your Music
          </AppText>
        </View>

        <View style={styles.icon}>
          <Ionicons name="musical-notes" size={24} color={colors.accent} />
        </View>
      </View>
    </Screen>
  );
}
