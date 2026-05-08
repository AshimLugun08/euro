import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TouchableHighlight,
  ScrollView,
  Image,
  Dimensions,
  SafeAreaView,
  Linking,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';

import Header from '../component/header';
import EnquiryModal from '../component/EnquiryModal';
import UploadLeadModal from '../component/UploadLeadModal';
import { GetAllFollowList, GetLeadUpleadedData } from '../api/stateList';
import { getUserData } from '../../utils/Storage';
import { GetTotalLeadCount } from '../api/addEnquriy';

const { width } = Dimensions.get('window');

const ProfileScreen = () => {
  const navigation = useNavigation();

  const [modalVisible, setModalVisible] = useState(false);
  const [modalVisibleLead, setModalVisibleLead] = useState(false);
  const [userData, setUserData] = useState({ RoleName: 'SaleAdmin' }); 
  const [leadCount,setLeadCound] =useState('')

  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(false);


  
  // Fetch uploaded leads (optional, will keep demo if API empty)
  const fetchingLeadCount = async () => {
    try {
      const user = await getUserData()
      const response = await GetTotalLeadCount(user?.UserId);
      console.log("respopse--",response)
      if (response?.success===true) {
        setLeadCound(response.totalLeadCount);
      } else {
        console.log('No leads from API, keeping demo data');
      }
    } catch (error) {
      console.log('Unable to fetch lead list', error);
    }
  };

  const fetchUser = async () => {
    try {
      const result = await getUserData();
      if (result) setUserData(result);
    } catch (error) {
      console.log('Unable to fetch user details', error);
    }
  };

  useEffect(() => {
    fetchingLeadCount();
    fetchUser();
  }, []);



  const getLeadList = async () => {
      try {
        setLoading(true); // 👈 Start spinner
        const user = await getUserData();
        if (!user?.UserId) {
          setLeads([]);
          setLoading(false);
          return;
        }
  
        const response = await GetAllFollowList(
          fromDate ? fromDate.toISOString().split('T')[0] : '',
          toDate ? toDate.toISOString().split('T')[0] : '',
          user.UserId
        );

  
        if (response?.success === true) {
          setLeads(response.data);
        } else {
          setLeads([]);
        }
      } catch (error) {
        console.error("Unable to fetch the lead list:", error);
        setLeads([]);
      } finally {
        setLoading(false); // 👈 Stop spinner
      }
    };
  
    useEffect(() => {
      getLeadList();
    }, [fromDate, toDate]);


    console.log('leadssss===',leads)

  // Phone call
  const handleCall = (phoneNumber) => {
    if (!phoneNumber) return;
    Linking.openURL(`tel:${phoneNumber}`).catch((err) =>
      console.error('Error opening dialer:', err)
    );
  };

  // WhatsApp message
  const handleMessage = (phoneNumber) => {
    if (!phoneNumber) return;
    const cleanNumber = phoneNumber.replace(/\D/g, '');
    Linking.openURL(`https://wa.me/${cleanNumber}`).catch((err) =>
      console.error('Error opening WhatsApp:', err)
    );
  };

  const formatDateTime = (isoString) => {
    if (!isoString) return '';
    const date = new Date(isoString);
    const formattedDate = date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
    const formattedTime = date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });FollowUpListScreen
    return `${formattedDate} at ${formattedTime}`;
  };

  const handleDetails = (item) => {
    navigation.navigate('LeadCard', { item });
  };

  const handleShowUploadLead = () => setModalVisibleLead(true);
  const handleCloseModal = () => setModalVisibleLead(false);

const renderLeadCard = (item) => {
  return (
    <View
      key={item.id}
      style={{
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 15,
        marginVertical: 8,
        marginHorizontal: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
      }}
      onPress={() => handleDetails(item)}
    >
      {/* Badge */}
      <View style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
        <Text
          style={{
            paddingHorizontal: 10,
            paddingVertical: 3,
            borderRadius: 20,
            backgroundColor: item.history?.length > 0 ? '#28a745' : '#6c757d',
            color: '#fff',
            fontWeight: 'bold',
            fontSize: 12,
            overflow: 'hidden',
          }}
        >
          {item.history?.length > 0 ? 'FOLLOW UP' : 'NEW'}
        </Text>
      </View>

      {/* Name and Date */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 5 }}>
        <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#333' }}>{item.Name}</Text>
        <Text style={{ fontSize: 12, color: '#888' }}>{item.ReferenceDateTime}</Text>
      </View>

      {/* Location */}
      <Text style={{ fontSize: 14, color: '#555', marginTop: 5 }}>{item.Location}</Text>

      {/* Requirement */}
      <Text style={{ fontSize: 14, color: '#0077cc', marginTop: 8, fontWeight: '600' }}>
        {item.RequiredFor}
      </Text>
    </View>
  );
};


  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Header title="Profile" />

        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          {/* Upload Lead Button */}
          {/* {userData?.RoleName === 'SaleAdmin' && (
            <View style={styles.uploadContainer}>
              <TouchableOpacity
                style={styles.uploadlead}
                onPress={handleShowUploadLead}
              >
                <LinearGradient
                  colors={['#192f6a', '#5363b2', '#192f6a']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.gradient}
                >
                  <Text style={styles.uploadText}>Upload Lead</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          )} */}

          {/* <UploadLeadModal
            visible={modalVisibleLead}
            onClose={handleCloseModal}
            userDetails={userData}
          /> */}

          {/* Quick Action Boxes */}
          <View style={styles.row}>
            <TouchableHighlight
              style={[styles.box, { backgroundColor: '#aed6f1' }]}
              underlayColor="#d0e7ff"
              onPress={() => setModalVisible(true)}
            >
              <View style={styles.boxContent}>
                <Text style={styles.boxText}>Add{'\n'}Enquiry</Text>
              </View>
            </TouchableHighlight>

            <TouchableHighlight
              style={[styles.box, { backgroundColor: '#d7bde2' }]}
              underlayColor="#d0e7ff"
              onPress={() => navigation.navigate('LeadListScreen')}
            >
              <View style={styles.boxContent}>
                <Text style={styles.boxText}>Lead</Text>
                <Text style={styles.boxText}>{leadCount}</Text>
              </View>
            </TouchableHighlight>
          </View>

          <View style={styles.row}>
            <TouchableHighlight
              style={[styles.box, { backgroundColor: '#fcf3cf' }]}
              underlayColor="#d0e7ff"
              onPress={() => navigation.navigate('AttendanceCalendar')}
            >
              <View style={styles.boxContent}>
                <Text style={styles.boxText}>Attendence</Text>
              </View>
            </TouchableHighlight>

            <TouchableHighlight
              style={[styles.box, { backgroundColor: '#edbb99' }]}
              underlayColor="#d0e7ff"
              onPress={() => navigation.navigate('FollowUpListScreen')}
            >
              <View style={styles.boxContent}>
                <Text style={styles.boxText}>Follow Up</Text>
              </View>
            </TouchableHighlight>
          </View>

          {/* Recent Enquiries */}
          <View style={styles.containerRecentEnquiry}>
            <Text style={styles.title}>Follow UP</Text>
            <TouchableOpacity
              style={styles.viewAllButton}
              onPress={() => navigation.navigate('FollowUpListScreen')}
            >
              <Text style={styles.viewAllText}>View All</Text>
              <Image
                source={require('../assets/13.png')}
                style={styles.icon1}
              />
            </TouchableOpacity>
          </View>

          {/* Render Lead Cards */}
        {leads.slice(0, 3).map(renderLeadCard)}
        </ScrollView>

        {/* Modals */}
        <EnquiryModal modalVisible={modalVisible} setModalVisible={setModalVisible} />
      </View>
    </SafeAreaView>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f5f7fa' },
  container: { paddingHorizontal: 0, backgroundColor: '#f5f7fa' },
  scrollContainer: { paddingBottom: 70, marginHorizontal: 16, marginTop: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  box: {
    width: '48%',
    aspectRatio: 1,
    borderRadius: 16,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  boxContent: { flex: 1, justifyContent: 'center', alignItems: 'center', borderRadius: 10, paddingHorizontal: 5 },
  boxText: { fontSize: width * 0.04, color: '#1e3a8a', fontWeight: '600', textAlign: 'center' },
  containerRecentEnquiry: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  title: { fontSize: width * 0.05, fontWeight: 'bold', color: '#333' },
  viewAllButton: { flexDirection: 'row', alignItems: 'center' },
  viewAllText: { color: '#007bff', fontSize: width * 0.04, marginRight: 5 },
  icon1: { width: width * 0.04, height: width * 0.04, resizeMode: 'contain' },
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 12, marginBottom: 16, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, elevation: 3 },
  badge: { paddingVertical: 3, paddingHorizontal: 10, borderRadius: 5, color: '#fff', fontSize: width * 0.03, alignSelf: 'flex-start' },
  followUp: { backgroundColor: '#e67e22' },
  read: { backgroundColor: '#2ecc71' },
  nameRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 5 },
  name: { fontSize: width * 0.045, fontWeight: 'bold', flexShrink: 1 },
  iconRow: { flexDirection: 'row', marginLeft: 10 },
  iconButton: { marginLeft: 10, borderWidth: 1, borderRadius: 50, padding: width * 0.02, borderColor: '#2980b9' },
  icon: { width: width * 0.05, height: width * 0.05 },
  location: { fontSize: width * 0.035, color: '#777', marginTop: 5 },
  time: { fontSize: width * 0.03, color: '#aaa', marginTop: 3 },
  bottomRow: { marginTop: 10 },
  detailsText: { color: '#2980b9', fontSize: width * 0.035 },
  uploadlead: { borderRadius: 5, overflow: 'hidden' },
  uploadContainer: { marginTop: 20,  marginBottom:10,},
  gradient: { paddingVertical: 12, paddingHorizontal: 30, borderRadius: 5, alignItems: 'center' },
  uploadText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
