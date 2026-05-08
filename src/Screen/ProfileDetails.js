import { useNavigation } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  Image,
  Alert,
} from 'react-native';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { getUserData, removeUserData } from '../../utils/Storage';
import { ProfileDetailsData, SelfReport, updateProfileData } from '../api/auth';
import { Remote } from '../../utils/Remote';

// Simple Icon renderer (replace with vector-icons if needed)
const IconComponent = ({ name, size = 20, color = '#A78BFA' }) => {
  return (
    <View style={{ width: size, height: size, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: size * 0.8, color }}>
        {name === 'user'
          ? '👤'
          : name === 'calendar'
          ? '📅'
          : name === 'phone'
          ? '📱'
          : name === 'mail'
          ? '✉️'
          : name === 'location'
          ? '📍'
          : name === 'camera'
          ? '📸'
          :name==='hash'
          ?'#️⃣'
          :name==='Gender'
          ?'⚧️'
          
          : '←'}
      </Text>
    </View>
  );
};

const ProfileDetails = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profileImage, setProfileImage] = useState(null);
  const [profile, setProfile] = useState({});
  const [editedProfile, setEditedProfile] = useState({});
  const navigation = useNavigation();

  const getProfileData = async () => {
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
        setEditedProfile(response.data);
      }
    } catch (error) {
      console.log('Unable to fetch user details:', error);
    }
  };

  useEffect(() => {
    getProfileData();
  }, []);

  // Pick from gallery
  const pickImage = () => {
    launchImageLibrary({ mediaType: 'photo', quality: 0.8 }, (res) => {
      if (res?.assets && res.assets[0]?.uri) {
        setProfileImage(res.assets[0].uri);
      }
    });
  };

  // Capture from camera
  const takePhoto = () => {
    launchCamera({ mediaType: 'photo', quality: 0.8 }, (res) => {
      if (res?.assets && res.assets[0]?.uri) {
        setProfileImage(res.assets[0].uri);
      }
    });
  };

  const handleImagePicker = () => {
    Alert.alert('Profile Picture', 'Choose an option', [
      { text: 'Take Photo', onPress: takePhoto },
      { text: 'Choose from Gallery', onPress: pickImage },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const handleEdit = async () => {
  if (isEditing) {
    // Prepare payload
    const payload = {
      EmployeeUserid: editedProfile.EmployeeUserid,
      EmployeeName: editedProfile.EmployeeName,
      FatherName: editedProfile.FatherName,
      Dob: editedProfile.Dob,
      Gender: editedProfile.Gender,
      Mobileno: editedProfile.Mobileno,
      Email: editedProfile.Email,
      Address: editedProfile.Address,
      CityName: editedProfile.CityName,
      DistrictName: editedProfile.DistrictName,
      StateName: editedProfile.StateName,
      PinCode: editedProfile.PinCode,
      CAddress: editedProfile.CAddress,
      CCityName: editedProfile.CCityName,
      CDistrictName: editedProfile.CDistrictName,
      CStateName: editedProfile.CStateName,
      CPinCode: editedProfile.CPinCode,
      ProfileImage: profileImage || editedProfile.ProfileImage,
      FrontAadharcardFile: editedProfile.FrontAadharcardFile || null,
      BackAadharcardFile: editedProfile.BackAadharcardFile || null,
      PancardFile: editedProfile.PancardFile || null,
      PassbookFile: editedProfile.PassbookFile || null,
    };

    try {
      const response = await updateProfileData(payload);

      if (response?.success) {
        Alert.alert('Success', 'Profile updated successfully!');
        setProfile({ ...editedProfile }); // update local state
        setIsEditing(false);
      } else {
        Alert.alert('Error', response?.message || 'Failed to update profile');
      }
    } catch (error) {
      console.error('Update failed:', error);
      Alert.alert('Error', 'Something went wrong while updating profile');
    }
  } else {
    setIsEditing(true);
  }
};


  const handleCancel = () => {
    setEditedProfile({ ...profile });
    setIsEditing(false);
  };

  const handleChange = (field, value) => {
    setEditedProfile((prev) => ({ ...prev, [field]: value }));
  };


 const handleReport = async () => {
  try {
    const user = await getUserData(); // <-- await here

    if (!user?.UserId) {
      console.log('User ID not found');
      return;
    }

    const payload = {
      userid: user.UserId,
    };

    const response = await SelfReport(payload);

    if (response) {
      console.log('SelfReport successful:', response);
    } else {
      console.log('SelfReport failed or no response');
    }

  } catch (error) {
    console.log('Unable to report data:', error);
  }
};


  const ProfileField = ({ icon, label, value, field, editable = true, keyboardType }) => {
    return (
      <View style={styles.fieldRow}>
        <IconComponent name={icon} size={20} color="#A78BFA" />
        <View style={styles.fieldContent}>
          {isEditing && editable ? (
            <TextInput
              style={styles.input}
              value={value}
              onChangeText={(text) => handleChange(field, text)}
              placeholder={label}
              placeholderTextColor="#9CA3AF"
              keyboardType={keyboardType}
            />
          ) : (
            <Text style={[styles.fieldText, !value && styles.placeholderText]}>
              {value || label}
            </Text>
          )}
        </View>
      </View>
    );
  };

  const handleLogout = async () => {
    try {
      await removeUserData();
      navigation.replace('LoginScreen');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#5363b2" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
              <Image
                source={require('../assets/back.png')}
                style={{ width: 25, height: 25, tintColor: 'white' }}
              />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>{profile?.EmployeeName}</Text>
          </View>

          {/* Card */}
          <View style={styles.card}>
            {/* Avatar */}
            <View style={styles.avatarContainer}>
              <TouchableOpacity
                style={styles.avatarOuter}
                onPress={handleImagePicker}
                activeOpacity={0.8}
              >
                <View style={styles.avatarInner}>
                  {profileImage ? (
                    <Image source={{ uri: profileImage }} style={styles.profileImage} />
                  ) : profile?.ProfileImage ? (
                    <Image
                      source={{ uri: `${Remote.IMAGE_URL}/${profile.ProfileImage}` }}
                      style={styles.profileImage}
                    />
                  ) : (
                    <IconComponent name="user" size={48} color="#8B5CF6" />
                  )}
                </View>
                <View style={styles.cameraIconBadge}>
                  <IconComponent name="camera" size={16} color="#FFF" />
                </View>
              </TouchableOpacity>
            </View>

            {/* Profile Fields */}
            <View style={styles.fieldsContainer}>
              <ProfileField
                icon="user"
                label="Employee Name"
                value={editedProfile.EmployeeName}
                field="EmployeeName"
              />

              <ProfileField
                icon="hash"
                label="Employee serial "
                value={editedProfile.EmployeeSerialid}
                field="EmployeeSerialid"
                 editable={false}
              />

               <ProfileField
                icon="hash"
                label="Employee Id "
                value={editedProfile.Employeeid}
                field="Employeeid"
                 editable={false}
              />


               <ProfileField
                icon="Gender"
                label="Gender "
                value={editedProfile.Gender}
                field="Gender"
              />


              <ProfileField
                icon="user"
                label="Father Name"
                value={editedProfile.FatherName}
                field="FatherName"
              />
              <ProfileField
                icon="calendar"
                label="Date of Birth"
                value={editedProfile.Dob}
                field="Dob"
              />
              <ProfileField
                icon="phone"
                label="Mobile"
                value={editedProfile.Mobileno}
                field="Mobileno"
                keyboardType="phone-pad"
              />
              <ProfileField
                icon="mail"
                label="Email"
                value={editedProfile.Email}
                field="Email"
                keyboardType="email-address"
              />
              <ProfileField
                icon="location"
                label="Address"
                value={editedProfile.Address}
                field="Address"
              />

              

              {/* Buttons */}
              <View style={styles.buttonsContainer}>
                <TouchableOpacity style={styles.editButton} onPress={handleEdit}>
                  <Text style={styles.editButtonText}>
                    {isEditing ? 'Save Profile' : 'Edit Profile'}
                  </Text>
                </TouchableOpacity>
                {isEditing && (
                  <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
                    <Text style={styles.cancelButtonText}>Cancel</Text>
                  </TouchableOpacity>
                )}
                <TouchableOpacity
                  style={[styles.cancelButton, { backgroundColor: '#FF0000' }]}
                  onPress={handleLogout}
                >
                  <Text style={{ color: '#FFF', fontWeight:'bold' }}>Logout</Text>
                </TouchableOpacity>

                {/* <TouchableOpacity
                  style={[styles.cancelButton, { backgroundColor: '#FF0000' }]}
                  onPress={handleReport}
                >
                  <Text style={{ color: '#FFF', fontWeight:'bold' }}>report</Text>
                </TouchableOpacity> */}
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3E8FF' },
  keyboardView: { flex: 1 },
  scrollContent: { flexGrow: 1, paddingBottom: 40 },
  header: {
    backgroundColor: '#5363b2',
    height: 220,
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  backButton: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 60 : 20,
    left: 20,
    zIndex: 10,
  },
  headerTitle: { color: '#FFF', fontSize: 20, fontWeight: '600' },
  card: {
    backgroundColor: '#FFF',
    marginHorizontal: 20,
    marginTop: -40,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
    paddingBottom: 24,
  },
  avatarContainer: { alignItems: 'center', marginTop: -40, marginBottom: 20 },
  avatarOuter: {
    width: 112,
    height: 112,
    backgroundColor: '#FFF',
    borderRadius: 56,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    position: 'relative',
  },
  avatarInner: {
    width: 96,
    height: 96,
    backgroundColor: '#EDE9FE',
    borderRadius: 48,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  profileImage: { width: '100%', height: '100%', resizeMode: 'cover' },
  cameraIconBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#8B5CF6',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#FFF',
  },
  fieldsContainer: { paddingHorizontal: 24 },
  fieldRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  fieldContent: { flex: 1, marginLeft: 16 },
  input: { flex: 1, fontSize: 16, color: '#374151', padding: 0 },
  fieldText: { flex: 1, fontSize: 16, color: '#374151' },
  placeholderText: { color: '#9CA3AF' },
  buttonsContainer: { marginTop: 24 },
  editButton: {
    backgroundColor: '#8B5CF6',
    paddingVertical: 16,
    borderRadius: 28,
    alignItems: 'center',
    elevation: 4,
  },
  editButtonText: { color: '#FFF', fontSize: 16, fontWeight: '600' },
  cancelButton: {
    backgroundColor: '#E5E7EB',
    paddingVertical: 16,
    borderRadius: 28,
    alignItems: 'center',
    marginTop: 12,
  },
  cancelButtonText: { color: '#374151', fontSize: 16, fontWeight: '600' },
});

export default ProfileDetails;
