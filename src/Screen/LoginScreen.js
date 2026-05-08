import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  useWindowDimensions,
  ActivityIndicator,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { CustomToast } from '../component/CustomToast';
import { loginUser } from '../api/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { replaceLoggerImplementation } from 'react-native-reanimated/lib/typescript/logger';
import { saveUserData } from '../../utils/Storage';

const LoginScreen = () => {
  const { height } = useWindowDimensions();
  const navigation = useNavigation();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');


  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('');
  const [isLogging,setIsLogging] =useState(false)

  const hideToast = () => setToastVisible(false);

  const showToast = (message, type = 'success') => {
    setToastMessage(message);
    setToastType(type);
    setToastVisible(true);
  };


  console.log("useranme", username);
  console.log('pass', password)


  const handleLogin = async () => {
        // navigation.replace('ProfileScreen');

    if (!username || !password) {
      showToast("Invalid Credentials", 'error');
      return;
    }

    try {

      setIsLogging(true)
      const response = await loginUser(username, password);
      console.log("response==", response)
      if (response.result === 'true' || response.result === true) {

        console.log("responsechecki===", response?.data)
        await saveUserData(response.data);
        showToast("Login Successful", 'success');
        navigation.replace('ProfileScreen');
      } else {
        showToast("Login failed", 'error');
      }
    } catch (error) {
      console.error("Login error:", error);
      showToast("Something went wrong", 'error');
    }finally{
      setIsLogging(false)
    }
  };



  return (
    <LinearGradient colors={['#fdfefe', '#fdfefe']} style={[styles.container, { minHeight: height }]}>
      <TouchableOpacity style={styles.backArrow} onPress={() => navigation.goBack()}>
        {/* Optional back arrow image */}
        {/* <Image source={require('./assets/back-arrow.png')} style={{ width: 24, height: 24 }} /> */}
      </TouchableOpacity>

  <View style={styles.logoContainer}>
  <Text style={styles.logoText}>Euro Star</Text>
</View>

      <Text style={styles.title}>Welcome Back</Text>
      <Text style={styles.subtitle}>Login to continue</Text>

      <View style={styles.inputContainer}>
        <View style={styles.inputBox}>
          <Image source={require('../assets/user-svgrepo-com.png')} style={styles.icon} />
          <TextInput
            placeholder="Username"
            placeholderTextColor="#aaa"
            style={styles.input}
            value={username}
            onChangeText={setUsername}
          />
        </View>

        <View style={styles.inputBox}>
          <Image source={require('../assets/lock-svgrepo-com.png')} style={styles.icon} />
          <TextInput
            placeholder="Password"
            placeholderTextColor="#aaa"
            secureTextEntry
            style={styles.input}
            value={password}
            onChangeText={setPassword}
          />
        </View>
      </View>

      <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
        {isLogging?(<ActivityIndicator size="large" color="#4c669f" />):(<Text style={styles.loginText}>LOGIN</Text>)}
      </TouchableOpacity>
      <CustomToast visible={toastVisible} message={toastMessage} message_type={toastType} onRequestClose={hideToast} />
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  backArrow: {
    position: 'absolute',
    top: 50,
    left: 20,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 30,
  },
  inputContainer: {
    marginBottom: 50,
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 30,
    paddingHorizontal: 15,
    paddingVertical: 5,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: 'rgba(8, 8, 8, 0.2)',
  },
  icon: {
    marginRight: 10,
    width: 22,
    height: 22,
    tintColor: '#000',
  },
  input: {
    flex: 1,
    color: 'black',
    fontSize: 16,
  },
  loginButton: {
    backgroundColor: '#fff',
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: 'center',
    marginVertical: 10,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },
  loginText: {
    color: '#7F00FF',
    fontWeight: 'bold',
    fontSize: 16,
  },
   logoContainer: {
    width: 100,
    height: 100,
    borderRadius: 50, // makes it a circle
    backgroundColor: "#0077cc", // circle color, you can change
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 20,
    alignSelf:'center'
  },
  logoText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
});

export default LoginScreen;
