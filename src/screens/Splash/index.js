import { Image, StyleSheet, View } from 'react-native'
import { splashImageUri } from '../../utils/constants';

const SplashScreen = () => {
    return (
        <View style={styles.container}>
            <Image source={{ uri: splashImageUri }} style={styles.splashIcon} />
        </View>
    )
}

export default SplashScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center'
    },
    splashIcon: {
        width: 200,
        height: 200,
        alignSelf: 'center',
        resizeMode: 'contain'
    }
})