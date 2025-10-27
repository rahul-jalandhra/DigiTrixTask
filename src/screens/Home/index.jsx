import React, { useEffect, useState, useCallback, useMemo } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  ActivityIndicator,
  RefreshControl,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllUsers } from '../../apis';
import RenderUser from '../../components/RenderUser';
import { setUsers, addUsers, selectUsersList } from '../../store/slices/usersSlice';
import TabHeader from '../../components/TabHeader';

const HomeScreen = () => {
  const dispatch = useDispatch();
  const users = useSelector(selectUsersList);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');

  const handleFetchUsers = useCallback(
    async (requestedPage = 1, isRefresh = false) => {
      try {
        if (requestedPage === 1) {
          if (isRefresh) setRefreshing(true);
          else setLoading(true);
        }

        const res = await fetchAllUsers(requestedPage);
        const list = res?.data ?? [];

        if (requestedPage === 1) {
          dispatch(setUsers(list));
        } else {
          dispatch(addUsers(list));
        }

        setPage(res?.page ?? requestedPage);
        setTotalPages(res?.total_pages ?? 1);
      } catch (error) {
        Alert.alert('API Error: ','Failed to fetch users. Please try again later.');
        console.error('Failed to fetch users:', error);
      } finally {
        setLoading(false);
        setLoadingMore(false);
        setRefreshing(false);
      }
    },
    [dispatch]
  );

  useEffect(() => {
    handleFetchUsers(1, false);
  }, [handleFetchUsers]);

  const onRefresh = () => {
    setPage(1);
    handleFetchUsers(1, true);
  };

  const handleLoadMore = () => {
    if (loading || loadingMore || refreshing) return;
    if (page >= totalPages) return;
    setLoadingMore(true);
    setTimeout(() => {
      handleFetchUsers(page + 1, false);
    }, 1000);
  };

  const filteredUsers = useMemo(() => {
    const query = (searchQuery ?? '').toLowerCase();
    if (!query) return users;
    return users.filter((user) => {
      if (!user) return false;
      const fullName = `${user.first_name ?? ''} ${user.last_name ?? ''}`.toLowerCase();
      return fullName.includes(query)
    });
  }, [users, searchQuery]);

  const rows = useMemo(() => {
    const r = [];
    for (let i = 0; i < filteredUsers.length; i++) {
      if (i % 3 === 0) {
        r.push({ type: 'single', items: [filteredUsers[i]] });
      } else if (i % 3 === 1) {
        const first = filteredUsers[i];
        const second = filteredUsers[i + 1];
        r.push({ type: 'pair', items: second ? [first, second] : [first] });
        if (second) i++;
      }
    }
    return r;
  }, [filteredUsers]);

  const renderRow = ({ item: row }) => {
    if (row.type === 'single') {
      const user = row.items[0];
      const name = `${user.first_name ?? ''} ${user.last_name ?? ''}`.trim();
      return (
        <View style={styles.rowContainer}>
          <RenderUser
            id={user.id}
            name={name || user.email}
            email={user.email}
            avatar={user.avatar}
            onPress={() => {}}
            containerStyle={{ width: '100%' }}
          />
        </View>
      );
    }

    const first = row.items[0];
    const second = row.items[1];
    const firstName = `${first.first_name ?? ''} ${first.last_name ?? ''}`.trim();
    return (
      <View style={[styles.rowContainer, styles.pairRow]}>
        <RenderUser
          id={first.id}
          name={firstName || first.email}
          email={first.email}
          avatar={first.avatar}
          onPress={() => {}}
          containerStyle={{ flex: 1, marginRight: second ? 8 : 0 }}
          vertical={true}
        />
        {second ? (
          <RenderUser
            id={second.id}
            name={`${second.first_name ?? ''} ${second.last_name ?? ''}`.trim() || second.email}
            email={second.email}
            avatar={second.avatar}
            onPress={() => {}}
            containerStyle={{ flex: 1, marginLeft: 8 }}
            vertical={true}
          />
        ) : (
          <View style={{ flex: 1, marginLeft: 8 }} />
        )}
      </View>
    );
  };

  const ListFooter = () => {
    if (!loadingMore) return null;
    return (
      <View style={styles.footer}>
        <ActivityIndicator size="small" color="#007AFF" />
      </View>
    );
  };

  const handleClearSearch = () => {
    setSearchQuery('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <TabHeader title="Users" />
      <View style={styles.searchWrap}>
      <TextInput
        placeholder="Search users..."
        style={styles.searchInput}
        placeholderTextColor={'gray'}
        value={searchQuery}
        onChangeText={setSearchQuery}
        returnKeyType="search"
      />
      {searchQuery.length > 0 ? (
        <TouchableOpacity onPress={handleClearSearch} style={styles.resetButton} activeOpacity={0.7}>
          <Text style={styles.resetText}>Reset</Text>
        </TouchableOpacity>
      ) : null}
    </View>
      {loading && users.length === 0 ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color="#007AFF" />
        </View>
      ) : (
        <FlatList
          data={rows}
          keyExtractor={(item, idx) => `row-${idx}`}
          renderItem={renderRow}
          contentContainerStyle={filteredUsers.length ? { paddingVertical: 8 } : styles.emptyContainer}
          ListEmptyComponent={<Text style={styles.emptyText}>No users found</Text>}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#007AFF" />}
          onEndReached={handleLoadMore}
          ListFooterComponent={ListFooter}
        />
      )}
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F7FB',
  },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    marginBottom: 6,
  },
  searchInput: {
    flex: 1,
    height: 50,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 20,
    paddingHorizontal: 14,
    fontSize: 16,
    backgroundColor: '#fff',
    marginTop:8
  },
  resetButton: {
    marginLeft: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#FF3B30',
    borderRadius: 18,
  },
  resetText: {
    color: '#fff',
    fontWeight: '600',
  },
  header: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EFEFF4',
    backgroundColor: '#FFF',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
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
  footer: {
    paddingVertical: 12,
    alignItems: 'center',
  },
  rowContainer: {
    paddingHorizontal: 12,
  },
  pairRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
  }, 
});