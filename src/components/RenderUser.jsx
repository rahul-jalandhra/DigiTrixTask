import React from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import { useDispatch, useSelector } from 'react-redux';
import { toggleFavorite } from '../store/slices/favoritesSlice';
import { localImages } from '../assets/images';

const RenderUser = (props) => {
    const {
        id,
        name,
        email,
        avatar,
        onFavoritePress,
        containerStyle,
        vertical = false,
    } = props;

    const dispatch = useDispatch();
    const favoriteIds = useSelector(state => state.favorites?.ids ?? []);
    const isFavorite = id != null && favoriteIds.includes(id);

    const handleToggleFavorite = () => {
        if (id == null) return;
        dispatch(toggleFavorite(id));
        if (typeof onFavoritePress === 'function') onFavoritePress(id, !isFavorite);
    };

    return (
        <View
            style={[styles.card, vertical ? styles.cardColumn : null, containerStyle]}
        >
            <Image
                source={{ uri: avatar }}
                style={[styles.avatar, vertical ? styles.avatarColumn : null]}
            />

            <View style={[styles.content, vertical ? styles.contentColumn : null]}>
                <Text style={[styles.name, vertical ? styles.nameColumn : null]} >{name}</Text>
                <Text style={[styles.email, vertical ? styles.emailColumn : null]}  >{email}</Text>
            </View>

            <TouchableOpacity
                style={[styles.favoriteButton, vertical ? styles.favoriteButtonColumn : null]}
                onPress={handleToggleFavorite}
                activeOpacity={0.7}
            >
                <Image
                    source={localImages.favorite}
                    style={[styles.favoriteIcon, { tintColor: isFavorite ? '#FFBF00' : 'gray' }]}
                />
            </TouchableOpacity>
        </View>
    )
}

export default RenderUser

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#ffffff',
        padding: 18,
        marginVertical: 10,
        marginHorizontal: 0,
        borderRadius: 12,
        minHeight: 96,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.12,
        shadowRadius: 4,
        position: 'relative',
    },
    // vertical / column variant for pair-row cards
    cardColumn: {
        flexDirection: 'column',
        alignItems: 'center',
        paddingVertical: 16,
        minHeight: 140,
    },
    avatar: {
        width: 68,
        height: 68,
        borderRadius: 34,
        marginRight: 14,
        backgroundColor: '#eaeaea',
    },
    avatarColumn: {
        marginRight: 0,
        marginBottom: 12,
    },
    content: {
        flex: 1,
        justifyContent: 'center',
    },
    contentColumn: {
        alignItems: 'center',
        width: '100%',
    },
    name: {
        fontSize: 18,
        fontWeight: '700',
        color: '#222222',
    },
    nameColumn: {
        fontSize: 17,
    },
    email: {
        fontSize: 14,
        color: '#666666',
        marginTop: 6,
    },
    emailColumn: {
        marginTop: 6,
        fontSize: 13,
    },
    favoriteButton: {
        marginLeft: 12,
        padding: 6,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    // move favorite to top-right in column layout
    favoriteButtonColumn: {
        position: 'absolute',
        top: 12,
        right: 12,
        marginLeft: 0,
    },
    favoriteIcon: {
        width: 26,
        height: 26,
        resizeMode: 'contain',
    },
})