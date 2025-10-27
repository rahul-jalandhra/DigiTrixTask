import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const TabHeader = ({ title }) => {
    return (
        <View style={styles.header}>
            <Text style={styles.title}>{title}</Text>
        </View>
    )
}

export default TabHeader

const styles = StyleSheet.create({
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
})