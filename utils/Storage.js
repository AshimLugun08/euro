// tokenStorage.js
import AsyncStorage from "@react-native-async-storage/async-storage";

// Save token object (converted to string)
export const saveUserData = async (user) => {
  try {
    const userStr = JSON.stringify(user);
    await AsyncStorage.setItem('user_data', userStr);
  } catch (error) {
    console.error('Error saving user data:', error);
  }
};

export const getUserData = async () => {
  try {
    const str = await AsyncStorage.getItem('user_data');
    return str ? JSON.parse(str) : null;
  } catch (error) {
    console.error('Error getting user data:', error);
    return null;
  }
};


// Remove token if needed
export const removeUserData = async () => {
  try {
    await AsyncStorage.removeItem('user_data');
    console.log('User data removed from storage');
  } catch (error) {
    console.error('Error removing user data:', error);
  }
};
