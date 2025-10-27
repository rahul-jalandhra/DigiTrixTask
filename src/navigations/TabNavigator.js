import { Image } from 'react-native';
import FavoritesScreen from '../screens/Favorites';
import HomeScreen from '../screens/Home';
import { Tab } from './navigations.config';
import { localImages } from '../assets/images';

const TabNavigator = () => {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarIcon: ({ color, size, focused }) => {
                    let iconSource;
                    if (route.name === 'Home') {
                        iconSource = localImages.home;
                    } else if (route.name === 'Favorites') {
                        iconSource = localImages.favorite;;
                    }
                    //   return <Ionicons name={iconName} size={size ?? 24} color={color} />;
                    return <Image source={iconSource} style={{ tintColor: color, height: size, width: size, resizeMode: 'contain' }} />
                },
                tabBarActiveTintColor: '#007AFF',
                tabBarInactiveTintColor: 'gray',
            })}
        >
            <Tab.Screen name="Home" component={HomeScreen} />
            <Tab.Screen name="Favorites" component={FavoritesScreen} />
        </Tab.Navigator>
    )
}

export default TabNavigator;