import React, { useEffect, useRef } from 'react';
import {
  StyleSheet,
  View,
  Animated,
  Text,
} from 'react-native';
import { getUserData } from '../../utils/Storage';

const SplashScreen = ({ navigation }) => {
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const bgColorAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Parallel animations: circle zoom-in and background color fade
    Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 1500,
        useNativeDriver: true,
      }),
      Animated.timing(bgColorAnim, {
        toValue: 1,
        duration: 2000,
        useNativeDriver: false, 
      }),
    ]).start();

    const checkTokenAndNavigate = async () => {
      try {
        const userData = await getUserData();
        console.log("token==", userData);
        if (userData) {
          navigation.replace('ProfileScreen');
        } else {
          navigation.replace('LoginScreen');
        }
      } catch (error) {
        console.error('Error checking token:', error);
        navigation.replace('LoginScreen');
      }
    };

    const timer = setTimeout(() => {
      checkTokenAndNavigate();
    }, 3000);

    return () => clearTimeout(timer);
  }, [scaleAnim, bgColorAnim, navigation]);

  const backgroundColor = bgColorAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['#d0e8ff', '#ffffff'], // from soft blue to white
  });

  return (
    <Animated.View style={[styles.container, { backgroundColor }]}>
      <Animated.View
        style={[
          styles.circle,
          { transform: [{ scale: scaleAnim }] },
        ]}
      >
        <Text style={styles.circleText}>Euro Star</Text>
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  circle: {
    width: 200,
    height: 200,
    borderRadius: 100, // makes it circular
    backgroundColor: '#0077cc', // circle color
    justifyContent: 'center',
    alignItems: 'center',
  },
  circleText: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
});

export default SplashScreen;
