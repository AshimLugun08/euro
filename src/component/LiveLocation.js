import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  ActivityIndicator, 
  Platform, 
  Alert, 
  PermissionsAndroid 
} from 'react-native';
import Geolocation from 'react-native-geolocation-service';

const LiveLocation = ({setCureentLocation}) => {
  const [location, setLocation] = useState(null);
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    requestPermission();
  }, []);

  const requestPermission = async () => {
    let granted = false;

    if (Platform.OS === 'android') {
      const result = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
      );
      granted = result === PermissionsAndroid.RESULTS.GRANTED;
    } else {
      granted = true; // iOS handled via plist
    }

    if (granted) {
      getCurrentLocation();
    } else {
      Alert.alert('Permission Denied', 'Location permission is required');
      setLoading(false);
    }
  };

  const getCurrentLocation = () => {
    Geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        setLocation({ latitude, longitude });
        await fetchAddress(latitude, longitude);
      },
      (error) => {
        console.error(error);
        Alert.alert('Error', 'Unable to fetch location');
        setLoading(false);
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
    );
  };

  const fetchAddress = async (lat, lon) => {
    console.log("Coordinates:", lat, lon);
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`,
        {
          headers: {
            'User-Agent': 'LiveLocationApp/1.0 (your-email@example.com)', // required by Nominatim
            'Accept-Language': 'en',
          },
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log("Address data:", data);
      setAddress(data.display_name || 'Address not found');
      setCureentLocation(data.display_name || 'Address not found')
    } catch (error) {
      console.error('Reverse geocoding error:', error);
      setAddress('Address not found');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#9c0000" />
        <Text>Fetching current location...</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
      {location ? (
        <>
          {/* <Text>Latitude: {location.latitude}</Text> */}
          {/* <Text>Longitude: {location.longitude}</Text> */}
          {/* <Text style={{ marginTop: 10, fontWeight: 'bold' }}>Address:</Text> */}
          {/* <Text>{address}</Text> */}
        </>
      ) : (
        <Text>Location not available</Text>
      )}
    </View>
  );
};

export default LiveLocation;
