// AttendanceCalendar.js
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Alert, TouchableOpacity, ActivityIndicator, Platform, PermissionsAndroid } from 'react-native';
import { Calendar } from 'react-native-calendars';
import Geolocation from 'react-native-geolocation-service';
import Header from '../component/header';
import { getUserData } from '../../utils/Storage';
import { GetCalendarAttendance } from '../api/auth';
import { MarkLogInAttendance, MarkLogOutAttendance } from '../api/auth';

const AttendanceCalendar = () => {
  const [attendance, setAttendance] = useState({});
  const [currentMonth, setCurrentMonth] = useState({ month: new Date().getMonth() + 1, year: new Date().getFullYear() });
  const [currentLocation, setCurrentLocation] = useState(null);
  const [loadingLocation, setLoadingLocation] = useState(true);
    const [loading, setLoading] = useState(false);
const [loadingAttendance, setLoadingAttendance] = useState(false); // for API call

const [checkInOut,setCheckInOut]  =useState()

  const today = new Date().toISOString().split('T')[0]; // "2025-10-06"

  // Fetch attendance dynamically based on month/year
  const getAttendanceData = async (month = currentMonth.month, year = currentMonth.year) => {
    try {
      const user = await getUserData();
      if (!user?.UserId) return;

      const payload = { userId: user.UserId, month, year };
      const response = await GetCalendarAttendance(payload);

      if (response?.events && Array.isArray(response.events)) {
        const formattedData = {};
        response.events.forEach((item) => {
          formattedData[item.start] = { title: item.title, color: item.color };
        });
        setAttendance(formattedData);
      } else {
        setAttendance({});
      }
    } catch (error) {
      console.error('Unable to fetch attendance data:', error);
    }
  };

  console.log("attendance==",attendance)

  // Request location permission and fetch live location
  const requestLocation = async () => {
    try {
      let granted = false;
      if (Platform.OS === 'android') {
        const result = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION);
        granted = result === PermissionsAndroid.RESULTS.GRANTED;
      } else {
        granted = true; // iOS handled via plist
      }

      if (granted) {
        Geolocation.getCurrentPosition(
          async (position) => {
            const { latitude, longitude } = position.coords;
            // Reverse geocode
            const response = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`, {
              headers: {
                'User-Agent': 'AttendanceApp/1.0 (email@example.com)',
                'Accept-Language': 'en',
              },
            });
            const data = await response.json();

            setCurrentLocation({ latitude, longitude, address: data.display_name || 'Unknown Location' });
            setLoadingLocation(false);
          },
          (error) => {
            console.error(error);
            Alert.alert('Error', 'Unable to fetch location');
            setLoadingLocation(false);
          },
          { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
        );
      } else {
        Alert.alert('Permission Denied', 'Location permission is required');
        setLoadingLocation(false);
      }
    } catch (err) {
      console.error(err);
      setLoadingLocation(false);
    }
  };

  useEffect(() => {
    getAttendanceData();
    requestLocation();
  }, [currentMonth]);

  const updateAttendance = (date, title, color) => {
    setAttendance((prev) => ({ ...prev, [date]: { title, color } }));
  };


const handleMarkAttendance = async (date, type) => {
  if (!currentLocation) {
    Alert.alert('Location required', 'Please enable location to mark attendance.');
    return;
  }

  try {
    const user = await getUserData();
    if (!user?.UserId) return;

    setLoadingAttendance(true); // start API loader

    let res = null;
    if (type === 'Check-In' || type === 'Half Day') {
      res = await MarkLogInAttendance({ Userid: user.UserId, location: currentLocation.address });
    } else if (type === 'Check-Out') {
      res = await MarkLogOutAttendance({ Userid: user.UserId, location: currentLocation.address });
    }


    console.log("res------------------",res)



    if (res?.success) {

        setCheckInOut(res)


      getAttendanceData(); // refresh calendar
      Alert.alert('Success', `${type} marked successfully`);
    } else {
      Alert.alert('Error', `Unable to mark ${type}`);
    }
  } catch (error) {
    Alert.alert('Error', `Unable to mark ${type}`);
    console.error(error);
  } finally {
    setLoadingAttendance(false); // stop API loader
  }
};



const renderCheckButton = () => {
  if (loadingLocation) {
    return (
      <View style={{ flexDirection: 'row', justifyContent: 'center', marginVertical: 5 }}>
        <ActivityIndicator size="small" color="#0077cc" />
        <Text style={{ marginLeft: 5 }}>Fetching location...</Text>
      </View>
    );
  }

  if (loadingAttendance) {
    return (
      <View style={{ flexDirection: 'row', justifyContent: 'center', marginVertical: 5 }}>
        <ActivityIndicator size="small" color="#0077cc" />
        <Text style={{ marginLeft: 5 }}>Marking attendance...</Text>
      </View>
    );
  }

  const todayAttendance = attendance[today];

  // No record yet → Check-In
  if (!todayAttendance) {
    return (
      <TouchableOpacity
        style={[styles.checkButton, { backgroundColor: 'green' }]}
        onPress={() => handleMarkAttendance(today, 'Check-In')}
      >
        <Text style={styles.checkButtonText}>Check-In</Text>
      </TouchableOpacity>
    );
  }

  const { title } = todayAttendance;

  // Hide button if status is Present or Half Day
  if (title === '✅ Present' || title === '🕓 Half Day') {
    return null;
  }

  // Show Check-In if Absent
  if (title.includes('Absent')) {
    return (
      <TouchableOpacity
        style={[styles.checkButton, { backgroundColor: 'green' }]}
        onPress={() => handleMarkAttendance(today, 'Check-In')}
      >
        <Text style={styles.checkButtonText}>Check-In</Text>
      </TouchableOpacity>
    );
  }

  // Default: hide button
  return null;
};




  const renderDay = ({ date, state }) => {
    const dateString = date.dateString;
    const att = attendance[dateString];
    const backgroundColor = att ? att.color : 'transparent';
    const titleText = att ? att.title : '';

    return (
      <View style={{
        alignItems: 'center',
        justifyContent: 'center',
        margin: 2,
        paddingVertical: 5,
        width: 50,
        height: 50,
        borderRadius: 5,
        backgroundColor,
      }}>
        <Text style={{
          color: att ? 'white' : state === 'disabled' ? 'gray' : 'black',
          fontWeight: 'bold',
          fontSize: 10,
        }}>{date.day}</Text>
        {titleText ? <Text style={{ fontSize: 6, color: 'white', marginTop: 1 }}>{titleText}</Text> : null}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Header title="Attendance" />
      <Text style={styles.title}>Attendance Calendar</Text>

      {/* Dynamic Check-In / Check-Out Button */}
      <View style={{ alignItems: 'center', marginVertical: 5 }}>
        {renderCheckButton()}
      </View>

      <Calendar
        dayComponent={renderDay}
        onDayPress={(day) => handleMarkAttendance(day.dateString, 'Check-In')}
        onMonthChange={(monthObj) => setCurrentMonth({ month: monthObj.month, year: monthObj.year })}
        style={styles.calendar}
      />

      <View style={styles.summary}>
        <Text style={styles.summaryTitle}>Summary:</Text>
        <Text>✅ Present: {Object.values(attendance).filter(a => a.title.includes('Present')).length}</Text>
        <Text>🕓 Half Day: {Object.values(attendance).filter(a => a.title.includes('Half Day')).length}</Text>
        <Text>❌ Absent: {Object.values(attendance).filter(a => a.title.includes('Absent')).length}</Text>
      </View>
    </View>
  );
};

export default AttendanceCalendar;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  title: { fontSize: 18, fontWeight: 'bold', marginVertical: 10, textAlign: 'center' },
  calendar: { marginHorizontal: 10, marginBottom: 20 },
  summary: { padding: 10, backgroundColor: '#f2f2f2', borderRadius: 8, marginHorizontal: 10 },
  summaryTitle: { fontWeight: 'bold', fontSize: 16 },
  checkButton: { paddingVertical: 8, paddingHorizontal: 20, borderRadius: 5 },
  checkButtonText: { color: 'white', fontWeight: 'bold', fontSize: 14 },
});
