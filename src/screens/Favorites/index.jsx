import React, { useMemo } from 'react';
import { StyleSheet, Text, View, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import RenderUser from '../../components/RenderUser';
import { selectUsersList } from '../../store/slices/usersSlice';
import TabHeader from '../../components/TabHeader';
const FavoritesScreen = () => {
  const users = useSelector(selectUsersList);
  const favoriteIds = useSelector(state => state.favorites?.ids ?? []);

  const favoriteUsers = useMemo(
    () => users.filter(u => u && favoriteIds.includes(u.id)),
    [users, favoriteIds]
  );

  const renderItem = ({ item }) => {
    const name = `${item.first_name ?? ''} ${item.last_name ?? ''}`.trim();
    return (
      <View style={styles.itemWrap}>
        <RenderUser
          id={item.id}
          name={name || item.email}
          email={item.email}
          avatar={item.avatar}
          containerStyle={{ width: '100%' }}
        />
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <TabHeader title="Favorites" />
      <FlatList
        data={favoriteUsers}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        contentContainerStyle={favoriteUsers.length ? styles.listContent : styles.emptyContainer}
        ListEmptyComponent={<Text style={styles.emptyText}>No favorites yet</Text>}
      />
    </SafeAreaView>
  );
};

export default FavoritesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F7FB',
  },
  listContent: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  itemWrap: {
    width: '100%',
    marginBottom: 6,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  emptyText: {
    color: '#8E8E93',
    fontSize: 16,
  },
});