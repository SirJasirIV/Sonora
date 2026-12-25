import { StyleSheet, View, TextInput, Pressable, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';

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
  categories: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginVertical: spacing.md,
  },
   selected: {
  backgroundColor: colors.accent,
  paddingHorizontal: spacing.md,
  paddingVertical: spacing.sm,
  borderRadius: 999,
},

unselected: {
  backgroundColor: colors.surface,
  paddingHorizontal: spacing.md,
  paddingVertical: spacing.sm,
  borderRadius: 999,
}
});

const searchStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    height: 48,
    paddingHorizontal: spacing.sm,
    borderRadius: 999,
    gap: spacing.sm,
  },
  input: {
    flex: 1,
    color: colors.text,
    fontSize: 14,
  }
 });


const categories = ['All', 'Albums', 'Artists', 'Playlists', 'Songs', 'Genres', 'Favorites'];

export default function LibraryScreen() {

  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('All');

  return (
    <Screen>
      <AppText size="xxl" weight="bold">
        Library
      </AppText>
      <AppText size="md" color={colors.text}>
        Your music collection
      </AppText>
      <View style={searchStyles.container}>
  <Ionicons name="search-outline" size={20} color={colors.text} />

  <TextInput
    placeholder="Search your music..."
    placeholderTextColor={colors.text}
    style={searchStyles.input}
    autoCorrect={false}
    returnKeyType="search"
    value={searchQuery}
    onChangeText={setSearchQuery}
  />
  </View>

  <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categories}>
  <View style={styles.categories}>

  {categories.map((item) => (
    <Pressable
      key={item}
      onPress={() => setCategory(item)}
      style={category === item ? styles.selected : styles.unselected}
    >
      <AppText color={category === item ? colors.background : colors.text}>
        
        {item}
      
      </AppText>
    
    </Pressable>
  ))}

 </View>
 </ScrollView>
      
       
    </Screen>
  );
}

// <Ionicons name="library-outline" size={24} color={colors.accent}/>