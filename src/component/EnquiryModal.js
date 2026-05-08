// EnquiryModal.js
import React, { useCallback, useEffect, useState } from 'react';
import {
  Modal,
  Text,
  TouchableOpacity,
  View,
  StyleSheet,
  TextInput,
  ScrollView,
  Platform,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import RNPickerSelect from 'react-native-picker-select';
import { getCallTypeList, GetCategoryList, getStateList, GetSubCategoryList } from '../api/stateList';
import { CustomToast } from './CustomToast';
import { postEnquriyData } from '../api/addEnquriy';
import { useFocusEffect } from '@react-navigation/native';
import { isEnabled } from 'react-native/Libraries/Performance/Systrace';
import { getUserData } from '../../utils/Storage';
import LiveLocation from './LiveLocation';
import CameraPicker from './CameraPicker';

const EnquiryModal = ({ modalVisible, setModalVisible, }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [remark, setRemark] = useState('');
  const [cureentLocation, setCureentLocation] = useState('');
  const [requiredFor, setRequiredFor] = useState('');
  const [imageUri, setImageUri] = useState('');

  const [type, setType] = useState('');
  const [selectedType, setSelectedType] = useState(null);
  const [selectedState, setSelectedState] = useState('');


  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState(new Date());
  const [selectedDateFollow, setSelectedDateFollow] = useState(new Date());

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [showFollowDatePicker, setShowFollowDatePicker] = useState(false);

  // const [stateList, setStateList] = useState([]);
  const [callTime, setCallTime] = useState('');
  const [nextUrl, setNextUrl] = useState(null);

  const [subcategoryList, setSubcategoryList] = useState([]);

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedSubCategory, setSelectedSubCategory] = useState(null);

  const [categoryList, setCategoryList] = useState([]);

  const [categoryId, setCategoryId] = useState("")
  const [isEdit, setIsEdit] = useState(false)
  const [enquiryId, setEnquiryId] = useState(false)



  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('');

  const hideToast = () => setToastVisible(false);

  const [userData, setUserData] = useState([]);
  const [employeeUserId, setEmployeeUserId] = useState('');

  const stateList = [
    { label: "Andaman and Nicobar Islands", value: "Andaman and Nicobar Islands" },
    { label: "Andhra Pradesh", value: "Andhra Pradesh" },
    { label: "Arunachal Pradesh", value: "Arunachal Pradesh" },
    { label: "Assam", value: "Assam" },
    { label: "Bihar", value: "Bihar" },
    { label: "Chandigarh", value: "Chandigarh" },
    { label: "Chhattisgarh", value: "Chhattisgarh" },
    { label: "Dadra and Nagar Haveli and Daman and Diu", value: "Dadra and Nagar Haveli and Daman and Diu" },
    { label: "Delhi", value: "Delhi" },
    { label: "Goa", value: "Goa" },
    { label: "Gujarat", value: "Gujarat" },
    { label: "Haryana", value: "Haryana" },
    { label: "Himachal Pradesh", value: "Himachal Pradesh" },
    { label: "Jammu and Kashmir", value: "Jammu and Kashmir" },
    { label: "Jharkhand", value: "Jharkhand" },
    { label: "Karnataka", value: "Karnataka" },
    { label: "Kerala", value: "Kerala" },
    { label: "Ladakh", value: "Ladakh" },
    { label: "Lakshadweep", value: "Lakshadweep" },
    { label: "Madhya Pradesh", value: "Madhya Pradesh" },
    { label: "Maharashtra", value: "Maharashtra" },
    { label: "Manipur", value: "Manipur" },
    { label: "Meghalaya", value: "Meghalaya" },
    { label: "Mizoram", value: "Mizoram" },
    { label: "Nagaland", value: "Nagaland" },
    { label: "Odisha", value: "Odisha" },
    { label: "Puducherry", value: "Puducherry" },
    { label: "Punjab", value: "Punjab" },
    { label: "Rajasthan", value: "Rajasthan" },
    { label: "Sikkim", value: "Sikkim" },
    { label: "Tamil Nadu", value: "Tamil Nadu" },
    { label: "Telangana", value: "Telangana" },
    { label: "Tripura", value: "Tripura" },
    { label: "Uttar Pradesh", value: "Uttar Pradesh" },
    { label: "Uttarakhand", value: "Uttarakhand" },
    { label: "West Bengal", value: "West Bengal" },
  ];




  const resetForm = () => {
    setName('');
    setPhone('');
    setRemark('');
    setCureentLocation('');
    setRequiredFor('');
    setSelectedType(null);
    setSelectedState('');
    setCallTime('');
    setSelectedDate(new Date());
    setSelectedTime(new Date());
    setSelectedDateFollow(new Date());
    setSelectedCategory(null);
    setSelectedSubCategory(null);
    setSubcategoryList([]);
  };

  const showToast = (message, type = 'success') => {
    setToastMessage(message);
    setToastType(type);
    setToastVisible(true);
  };





  const fetchCategoryList = async () => {
    try {
      const response = await GetCategoryList();
      if (response?.result === 'true' || response?.result === true) {
        const formatted = response.data.map(item => ({
          label: item.CategoryName,
          value: item.CategoryId,
        }));
        setCategoryList(formatted);
      }
    } catch (error) {
      console.log("fetching employee list error", error);
    }
  };






  useEffect(() => {
    FetchUserData();
    fetchCategoryList();
  }, [])


  const FetchUserData = async () => {
    try {
      const userData = await getUserData();
      if (userData) {

        setUserData(userData)
        setEmployeeUserId(userData?.UserId)

      }
    } catch (error) {
      console.error('Error checking token:', error);
      navigation.replace('LoginScreen');
    }
  };


  console.log("Category List:\n", categoryList);
  console.log("Subcategory List:\n", subcategoryList);

  // useFocusEffect(
  //   useCallback(() => {
  //     let isActive = true;

  //     const fetchStates = async () => {
  //       try {
  //         const statesRes = await getStateList();

  //         if (!isActive) return;

  //         console.log("statesRes==", statesRes);

  //         const pickerStates = statesRes?.data?.map((state) => ({
  //           label: state,
  //           value: state,
  //         })) || [];

  //         setStateList(pickerStates);
  //       } catch (error) {
  //         console.error("Error fetching states:", error);
  //       }
  //     };

  //     fetchStates();

  //     return () => {
  //       isActive = false;
  //     };
  //   }, [])
  // );


  useEffect(() => {
    const fetchTypeData = async () => {
      const callTypesRes = await getCallTypeList();
      console.log("callTypesRes=", callTypesRes);

      // Convert the object to array of { label, value }
      const pickerCallTypes = Object.entries(callTypesRes?.data || {}).map(
        ([key, value]) => ({
          label: value,
          value: key,
        })
      );

      setType(pickerCallTypes);  // assuming setType is your state setter
    };

    fetchTypeData();
  }, []);


  // console.log("stateList==", stateList)
  console.log("type==", type)


  const durations = [
    { label: '15 Min', value: '15Min' },
    { label: '30 Min', value: '30Min' },
    { label: '45 Min', value: '45Min' },
    { label: '1 Hour', value: '60Min' },
  ];


  // Handlers for Date & Time pickers
  const onChangeDate = (event, selected) => {
    setShowDatePicker(Platform.OS === 'ios'); // keep open on iOS, close on Android
    if (selected) setSelectedDate(selected);
  };

  const onChangeTime = (event, selected) => {
    setShowTimePicker(Platform.OS === 'ios');
    if (selected) setSelectedTime(selected);
  };

  const onChangeFollowDate = (event, selected) => {
    setShowFollowDatePicker(Platform.OS === 'ios');
    if (selected) setSelectedDateFollow(selected);
  };


  const checkValidation = () => {
    if (!name) {
      showToast('Please enter name', 'error');
      return false;
    }
    if (!phone || phone.length !== 10) {
      showToast('Please enter a valid 10-digit phone number', 'error');
      return false;
    }
    if (!cureentLocation) {
      showToast('Please enter cureentLocation', 'error');
      return false;
    }
    if (!requiredFor) {
      showToast('Please enter required purpose', 'error');
      return false;
    }

    if (!selectedDateFollow) {
      showToast('Please select follow-up date', 'error');
      return false;
    }


    if (!remark) {
      showToast('Please enter remark', 'error');
      return false;
    }

    if (!selectedCategory) {
      showToast('Please select Category', 'error');
      return false;
    }

    if (!selectedSubCategory) {
      showToast('Please select Subcategory', 'error');
      return false;
    }

    return true; // ✅ All fields valid
  };



  const handleSubmit = async () => {
    if (!checkValidation()) return;

    const AddEnquiry = {
      // EnquiryId: isEdit ? enquiryId : 0,
      EmployeeUserId: employeeUserId,
      Name: name,
      MobileNo: phone,
      cureentLocation: cureentLocation,
      RequiredFor: requiredFor,
      FollowUpDate: selectedDateFollow.toISOString().split('T')[0],
      CategoryId: selectedCategory,
      SubCategoryId: selectedSubCategory,
      Remarks: remark,
      locationImage: imageUri,



    };

    try {
      const response = await postEnquriyData(AddEnquiry);

      if (response?.result == 'true' || response?.result == true) {
        showToast(response.message || 'Added successfully', 'success');

        // Close modal & reset form after 1.5 seconds (to allow toast display)
        setTimeout(() => {
          setModalVisible(false);
          setName('');
          setPhone('');
          setRemark('');
          setCureentLocation('');
          setRequiredFor('');
          setSelectedType([]);
          // setType('');
          setSelectedState('');
          setCallTime('');
          setSelectedDate(new Date());
          setSelectedTime(new Date());
          setSelectedDateFollow(new Date());
        }, 1500);
      } else {
        showToast(response?.message || 'Failed to submit enquiry', 'error');
      }
    } catch (error) {
      console.error('Failed to submit enquiry:', error);
      showToast('Failed to submit enquiry', 'error');
    }
  };



  const fetchSubCategoryList = async (categoryId) => {
    try {
      const response = await GetSubCategoryList(categoryId);
      console.log("response:", response);

      if (response?.result === 'true' || response?.result === true) {
        const formatted = response.data.map(item => ({
          label: item.SubCategoryName,
          value: item.SubCategoryId,
        }));
        setSubcategoryList(formatted);
      }
    } catch (error) {
      console.log("Error fetching subcategories:", error);
    }
  };




  const handleChangeCategory = async (value) => {
    console.log("Selected Category ID:", value);
    setSelectedCategory(value);
    fetchSubCategoryList(value);
  };





  const handleChangeSubCategory = async (value) => {
    console.log("Selected Category ID:", value);
    setSelectedSubCategory(value);
  };

  const handleChangeState = (value) => {
    console.log("Selected State:", value);
    setSelectedState(value);
  };


  useFocusEffect(
    useCallback(() => {

      return () => {
        setSelectedCategory(null);
        setSelectedSubCategory(null);
        setSubcategoryList([]);
      };
    }, [])
  );


  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => {
        resetForm();
        setModalVisible(false);
      }}
    >
      <TouchableOpacity
        style={styles.modalOverlay}
        activeOpacity={1}
        onPressOut={() => {
          // resetForm();
          // setModalVisible(false);
        }}
      >
        <View style={styles.modalCard}>
          <Text style={styles.modalTitle}>Add Enquiry</Text>
          <View style={styles.dateTimeRow}>
            <TouchableOpacity onPress={() => setShowDatePicker(true)} style={styles.dateTimeBox}>
              <Text style={styles.dateTimeLabel}>📅</Text>
              <Text style={styles.dateTimeValue}>{selectedDate.toLocaleDateString()}</Text>
            </TouchableOpacity>

            <View onPress={() => setShowTimePicker(true)} style={styles.dateTimeBox}>
              <Text style={styles.dateTimeLabel}>⏰</Text>
              <Text style={styles.dateTimeValue}>{selectedTime.toLocaleTimeString()}</Text>
            </View>
          </View>

          <ScrollView
            contentContainerStyle={{ paddingBottom: 20 }}
            keyboardShouldPersistTaps="handled"
          >


            {showDatePicker && (
              <DateTimePicker
                value={selectedDate}
                mode="date"
                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                onChange={onChangeDate}
              />
            )}

            {showTimePicker && (
              <DateTimePicker
                value={selectedTime}
                mode="time"
                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                onChange={onChangeTime}
              />
            )}

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Name</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter Name"
                value={name}
                onChangeText={setName}
                returnKeyType="done"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Phone Number</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter Phone"
                value={phone}
                onChangeText={setPhone}
                keyboardType="number-pad"
                returnKeyType="done"
                maxLength={10}
              />
            </View>

            {/* <View style={styles.inputGroup}>
              <Text style={styles.label}>cureentLocation</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter cureentLocation"
                value={cureentLocation}
                onChangeText={setCureentcureentLocation}
                returnKeyType="done"
              />
            </View> */}

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Required For</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter Required Purpose"
                value={requiredFor}
                onChangeText={setRequiredFor}
                returnKeyType="done"
              />
            </View>

            {/* <View style={styles.inputGroup}>
              <View style={styles.pickerWrapper}>
                <RNPickerSelect
                  onValueChange={(value) => setSelectedType(value)}
                  items={type}
                  placeholder={{ label: 'Select a type...', value: null }}
                  style={{
                    inputIOS: { color: 'black', paddingRight: 30, paddingVertical: 12 },
                    inputAndroid: { color: 'black', paddingRight: 30 },
                  }}
                  value={selectedType}
                />
              </View>
            </View> */}


            <View style={styles.inputGroup}>
              <Text style={styles.label}>Select Category</Text>

              <View style={styles.pickerWrapper}>
                <RNPickerSelect
                  onValueChange={handleChangeCategory}
                  items={categoryList}
                  placeholder={{ label: 'Select a Category', value: null }}
                  style={{
                    inputIOS: { color: 'black', paddingRight: 30, paddingVertical: 10 },
                    inputAndroid: { color: 'black', paddingRight: 30 },
                  }}
                  value={selectedCategory}
                />
              </View>
            </View>


            <View style={styles.inputGroup}>
              <Text style={styles.label}>Select SubCategory</Text>

              <View style={styles.pickerWrapper}>
                <RNPickerSelect
                  onValueChange={handleChangeSubCategory}
                  items={subcategoryList}
                  placeholder={{ label: 'Select a SubCategory', value: null }}
                  style={{
                    inputIOS: { color: 'black', paddingRight: 30, paddingVertical: 10 },
                    inputAndroid: { color: 'black', paddingRight: 30, borderColor: 'black' },
                  }}
                  value={selectedSubCategory}
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Select State</Text>
              <View style={styles.pickerWrapper}>
                <RNPickerSelect
                  onValueChange={handleChangeState}
                  items={stateList}
                  placeholder={{ label: "-- Select State --", value: "" }}
                  value={selectedState}
                  style={{
                    inputIOS: { color: 'black', paddingRight: 30, paddingVertical: 10 },
                    inputAndroid: { color: 'black', paddingRight: 30, borderColor: 'black' },
                  }}
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Follow Up Date</Text>
              <TouchableOpacity onPress={() => setShowFollowDatePicker(true)}>
                <View pointerEvents="none">
                  <TextInput
                    style={styles.input}
                    placeholder="Select Date"
                    value={selectedDateFollow.toLocaleDateString()}
                    editable={false}
                  />
                </View>
              </TouchableOpacity>

              {showFollowDatePicker && (
                <DateTimePicker
                  value={selectedDateFollow}
                  mode="date"
                  display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                  onChange={onChangeFollowDate}
                />
              )}
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Live Location</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter Location"
                value={cureentLocation}
                onChangeText={setCureentLocation}
                returnKeyType="done"
              />
              {!cureentLocation && (
                <Text style={{ color: 'gray', marginTop: 5, fontSize: 12 }}>
                  If the address is not auto-set, please enter manually.
                </Text>
              )}
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Remark</Text>
              <TextInput
                style={[styles.input, { height: 150 }]}
                placeholder="Enter Remark"
                value={remark}
                onChangeText={setRemark}
                returnKeyType="done"
                multiline
                textAlignVertical="top"
              />
            </View>

            <LiveLocation setCureentLocation={setCureentLocation} />

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Location Image</Text>
              {/* Camera Picker */}
              <CameraPicker
                onImagePicked={setImageUri}
                placeholderImage={require('../assets/currentlocation.png')} // default image
              />
            </View>

            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-around',
                marginTop: 10,
              }}
            >
              <TouchableOpacity
                style={[styles.submitButton, { backgroundColor: 'red', width: 110 }]}
                onPress={() => {
                  resetForm();
                  setModalVisible(false);
                }}
              >
                <Text style={styles.submitButtonText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
                <Text style={styles.submitButtonText}>Save Enquiry</Text>
              </TouchableOpacity>
            </View>
            <CustomToast visible={toastVisible} message={toastMessage} message_type={toastType} onRequestClose={hideToast} />
          </ScrollView>
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

export default EnquiryModal;

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalCard: {
    width: '100%',
    maxHeight: '90%',
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingVertical: 25,
    paddingHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  dateTimeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,

  },
  dateTimeBox: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    paddingVertical: 1,
    marginHorizontal: 5,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    flexDirection: 'row',
  },
  dateTimeLabel: {
    fontSize: 18,
    // marginBottom: 5,
  },
  dateTimeValue: {
    fontSize: 16,
    color: '#555',
  },
  inputGroup: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#555',
    marginBottom: 6,
    paddingLeft: 4,
  },
  input: {
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    paddingVertical: 15,
    paddingHorizontal: 15,
    fontSize: 16,
    color: '#333',
    borderWidth: 1,
    borderColor: '#053ef0',
  },
  pickerWrapper: {
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#053ef0',
    paddingHorizontal: 12,
    paddingVertical: Platform.OS === 'ios' ? 10 : 0,
  },
  submitButton: {
    flex: 1,
    backgroundColor: '#4e8ef7',
    paddingVertical: 14,
    borderRadius: 12,
    marginHorizontal: 10,
    shadowColor: '#4e8ef7',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  submitButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
    textAlign: 'center',
  },
});
