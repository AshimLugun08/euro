import React, { useState, useEffect, useRef } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Dimensions,
  SafeAreaView,
  Platform,
  KeyboardAvoidingView,
  Animated,
  Pressable,
  Alert,
} from 'react-native';

const { width, height } = Dimensions.get('window');

const ContactUsModal = ({ visible, onClose }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const slideAnim = useRef(new Animated.Value(height)).current;

  const [form, setForm] = useState({
    name: '',
    email: '',
    mobile: '',
    message: '',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (visible) {
      setModalVisible(true);
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: height,
        duration: 400,
        useNativeDriver: true,
      }).start(() => {
        setModalVisible(false);
      });
    }
  }, [visible]);

  const handleClose = () => {
    Animated.timing(slideAnim, {
      toValue: height,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      setModalVisible(false);
      onClose();
    });
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = 'Invalid email address';
    }
    if (!form.mobile.trim()) {
      newErrors.mobile = 'Mobile number is required';
    } else if (!/^\d{10}$/.test(form.mobile)) {
      newErrors.mobile = 'Enter valid 10-digit mobile number';
    }
    if (!form.message.trim()) newErrors.message = 'Message is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSendMessage = () => {
    if (validate()) {
      Alert.alert('Success', 'Your message has been sent!');
      handleClose();
    } else {
      // Optionally, show first validation error
      const firstError = Object.values(errors)[0];
      if (firstError) Alert.alert('Error', firstError);
    }
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <Modal
      animationType="none"
      transparent
      visible={modalVisible}
      onRequestClose={handleClose}
    >
      <View style={styles.overlay}>
        <Pressable style={styles.overlayPress} onPress={handleClose} />

        <Animated.View
          style={[
            styles.modalContainer,
            { transform: [{ translateY: slideAnim }] },
          ]}
        >
          <SafeAreaView style={{ flex: 1 }}>
            <KeyboardAvoidingView
              style={{ flex: 1 }}
              behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
              <View style={styles.header}>
                <TouchableOpacity onPress={handleClose} />
                <Text style={styles.headerText}>Contact Us</Text>
                <View style={{ width: 24 }} />
              </View>

              <ScrollView
                contentContainerStyle={styles.content}
                keyboardShouldPersistTaps="handled"
              >
                <View style={styles.inputContainer}>
                  <Text style={styles.label}>Name</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="Enter name"
                    placeholderTextColor="#888"
                    value={form.name}
                    onChangeText={(val) => handleChange('name', val)}
                  />
                  {errors.name && <Text style={styles.error}>{errors.name}</Text>}

                  <Text style={styles.label}>Email-ID</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="Enter email"
                    placeholderTextColor="#888"
                    keyboardType="email-address"
                    value={form.email}
                    onChangeText={(val) => handleChange('email', val)}
                  />
                  {errors.email && <Text style={styles.error}>{errors.email}</Text>}

                  <Text style={styles.label}>Mobile Number</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="Enter mobile"
                    placeholderTextColor="#888"
                    keyboardType="phone-pad"
                    maxLength={10}
                    value={form.mobile}
                    onChangeText={(val) => handleChange('mobile', val)}
                  />
                  {errors.mobile && <Text style={styles.error}>{errors.mobile}</Text>}

                  <Text style={styles.label}>Type Message</Text>
                  <TextInput
                    style={[styles.input, styles.textArea]}
                    placeholder="Enter message"
                    placeholderTextColor="#888"
                    multiline
                    numberOfLines={5}
                    textAlignVertical="top"
                    value={form.message}
                    onChangeText={(val) => handleChange('message', val)}
                  />
                  {errors.message && <Text style={styles.error}>{errors.message}</Text>}
                </View>

                <View style={styles.buttonRow}>
                  <TouchableOpacity
                    style={[styles.sendMessageButton, { backgroundColor: 'orange', borderColor: 'orange' }]}
                    onPress={handleSendMessage}
                  >
                    <Text style={[styles.buttonText, { color: '#fff' }]}>Send Message</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.sendMessageButton, { backgroundColor: '#fff', borderColor: '#abe5f8' }]}
                    onPress={handleClose}
                  >
                    <Text style={styles.buttonText}>Cancel</Text>
                  </TouchableOpacity>
                </View>
              </ScrollView>
            </KeyboardAvoidingView>
          </SafeAreaView>
        </Animated.View>
      </View>
    </Modal>
  );
};

export default ContactUsModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  overlayPress: {
    flex: 1,
  },
  modalContainer: {
    height: height * 0.75,
    backgroundColor: '#fff',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    overflow: 'hidden',
  },
  header: {
    backgroundColor: '#eeedede3',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 18,
  },
  headerText: {
    color: 'black',
    fontSize: 18,
    fontWeight: '600',
  },
  content: {
    padding: 16,
    paddingBottom: 10,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    marginBottom: 6,
    fontSize: 15,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    paddingHorizontal: 12,
    fontSize: 16,
    backgroundColor: '#fff',
    height: 48,
    marginBottom: 6,
  },
  textArea: {
    height: Platform.OS === 'ios' ? 120 : 130,
  },
  error: {
    color: 'red',
    fontSize: 12,
    marginBottom: 8,
    marginLeft: 4,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
    gap: 10,
  },
  sendMessageButton: {
    flex: 1,
    borderWidth: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    marginHorizontal: 5,
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '600',
  },
});
