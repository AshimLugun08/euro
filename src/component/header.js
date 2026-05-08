import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, StatusBar } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { getUserData, removeUserData } from '../../utils/Storage';
import { ProfileDetailsData } from '../api/auth';
import { Remote } from '../../utils/Remote';

const Header = ({ title }) => {
  const [userData, setUserData] = useState(null);
  const navigation = useNavigation();
  const [profile, setProfile] = useState({});


  // Fetch user details
  const getUserDetails = async () => {
    const user = await getUserData();
    setUserData(user);


    try {
      const user = await getUserData();

      if (!user?.UserId) {
        console.log('User ID not found');
        return;
      }

      const response = await ProfileDetailsData(user.UserId);
      console.log('Profile details response:', response);

      if (response?.data) {
        setProfile(response.data);
      }
    } catch (error) {
      console.log('Unable to fetch user details:', error);
    }
  };

  useEffect(() => {
    getUserDetails();
  }, []);

  console.log("profile==", profile)

  // Handle logout
  const handleLogout = async () => {
    try {
      await removeUserData();
      navigation.replace('LoginScreen');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#5363b2" barStyle="light-content" />

      {/* Left side */}
      <TouchableOpacity style={styles.leftContainer} onPress={() => navigation.navigate('ProfileDetails')}>
        {/* <TouchableOpacity style={styles.leftContainer}  onPress={() => navigation.openDrawer()}> */}

        {title === 'Profile' ? (
          <>

            <Image
              source={
                profile?.ProfileImage
                  ? { uri: `${Remote.IMAGE_URL}/${profile.ProfileImage}` }
                  : require('../assets/16.png')
              }
              style={styles.profileImage}
            />

            <Text style={styles.title} numberOfLines={1}>
              {userData?.UserName || 'Profile'}
            </Text>
          </>
        ) : (
          <>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
              <Image
                source={require('../assets/back.png')}
                style={{ width: 25, height: 25, tintColor: 'white' }}
              />
            </TouchableOpacity>
            {title ? (
              <Text style={styles.title} numberOfLines={1}>
                {title}
              </Text>
            ) : null}
          </>
        )}
      </TouchableOpacity>

      {/* Right side - Logout button */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    backgroundColor: '#5363b2',
    borderBottomWidth: 1,
    borderColor: '#ccc',
  },
  leftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  backButton: {
    width: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileImage: {
    width: 35,
    height: 35,
    borderRadius: 35 / 2,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#fff',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    maxWidth: 200,
  },
  logoutButton: {
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});

export default Header;
