import { Text } from 'react-native';
import type { ReactNode } from 'react';

import { typography } from '../constants/typography';
import { colors } from '../constants/colors';

type AppTextProps = {
  children: ReactNode;
  size?: keyof typeof typography.sizes;
  weight?: keyof typeof typography.weights;
  color?: string;
};

export default function AppText({
  children,
  size = 'md',
  weight = 'regular',
  color = colors.text,
}: AppTextProps) {
  return (
    <Text
      style={{
        fontSize: typography.sizes[size],
        fontWeight: typography.weights[weight],
        color,
      }}
    >
      {children}
    </Text>
  );
}