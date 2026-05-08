import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Image, Animated } from 'react-native';

export const CustomToast = ({ message, visible, onRequestClose, message_type }) => {
    const [fadeAnim] = useState(new Animated.Value(0));

    useEffect(() => {
        if (visible) {
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 300,
                useNativeDriver: true,
            }).start();

            const timer = setTimeout(() => {
                Animated.timing(fadeAnim, {
                    toValue: 0,
                    duration: 300,
                    useNativeDriver: true,
                }).start(() => {
                    onRequestClose();
                });
            }, 3000); // Toast duration

            return () => clearTimeout(timer);
        }
    }, [visible]);

    const getBackgroundColor = () => {
        return message_type === 'success' ? '#315417' : '#030700';
    };

    return visible ? (
        <Animated.View style={[styles.toastContainer, { backgroundColor: getBackgroundColor(), opacity: fadeAnim }]}>
            {/* <Image
                source={require('../assets/logo.png')} 
                style={styles.icon}
            /> */}
            <Text style={styles.toastText}>{message}</Text>
        </Animated.View>
    ) : null;
};

const styles = StyleSheet.create({
    toastContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 12,
        position: 'absolute',
        bottom: 60,
        left: 20,
        right: 20,
        zIndex: 999,
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        // borderWidth:1,
    },
    icon: {
        width: 25,
        height: 25,
        marginRight: 10,
        resizeMode: 'contain',
        // borderWidth:1,
        borderRadius:50,
        backgroundColor:'white',
    },
    toastText: {
        color: 'white',
        fontSize: 14,
        flexShrink: 1,
    },
});
