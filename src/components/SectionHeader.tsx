import { View, Pressable, StyleSheet } from 'react-native';

import AppText from './AppText';
import { colors } from "../constants/colors";
import { spacing } from "../constants/spacing";

type SectionHeaderProps = {
  title: string;
  actionLabel?: string;
  onActionPress?: () => void;
};

const styles = StyleSheet.create({
 container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
    },
})

export default function SectionHeader({
  title,
  actionLabel,
  onActionPress,
}: SectionHeaderProps) {
  return (
    <View style={styles.container}>
      <AppText size="lg" weight="semibold">
        {title}
      </AppText>
      {actionLabel && (
      <Pressable onPress={onActionPress}>
        <AppText size="sm" weight="medium" color={colors.accent}>
       {actionLabel}
    </AppText>
  </Pressable>
)}
    </View>
  );
}