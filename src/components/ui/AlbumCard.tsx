import { Image, Pressable, StyleSheet } from 'react-native';


import AppText from '../AppText';
import { colors } from '../../constants/colors';
import { spacing } from '../../constants/spacing';
import { radius } from '../../constants/radius';

type AlbumCardProps = {
  title: string;
  artist: string;
  cover: string;
  onPress?: () => void;
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    padding: spacing.sm,
    borderRadius: radius.md,
    gap: spacing.xs,
  },
  cover: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: radius.md,
  },
});

export default function AlbumCard({ title, artist, cover, onPress }: AlbumCardProps) {
  return (
    <Pressable onPress={onPress} style={styles.container}>
      <Image source={{ uri: cover }} style={styles.cover} />
      <AppText size="md" weight="semibold" color={colors.text}>
        {title}
      </AppText>
      <AppText size="sm" color={colors.text}>
        {artist}
      </AppText>
    </Pressable>
  );
}