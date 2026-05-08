import React, { useEffect, useState } from 'react';
import {
  View,
  FlatList,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Platform,
  Linking,
} from 'react-native';
import Header from '../component/header';
import DateTimePicker from '@react-native-community/datetimepicker';
import { GetLeadUpleadedData } from '../api/stateList';
import { getUserData } from '../../utils/Storage';
import { getGrab } from '../api/addEnquriy';
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import Share from 'react-native-share';
import { useNavigation } from '@react-navigation/native';

const LeadListScreen = () => {

  const navigation =useNavigation();
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);
  const [showFromPicker, setShowFromPicker] = useState(false);
  const [showToPicker, setShowToPicker] = useState(false);
  const [leads, setLeads] = useState([]);
  const [expandedRowId, setExpandedRowId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [userId,setUserId] =useState('');

  const getLeadList = async () => {
    try {
      setLoading(true);
      const user = await getUserData();
       setUserId(user?.UserId)
      if (!user?.UserId) {
     
        setLeads([]);
        setLoading(false);
        return;
      }

      const response = await GetLeadUpleadedData(
        fromDate ? fromDate.toISOString().split('T')[0] : '',
        toDate ? toDate.toISOString().split('T')[0] : '',
        user.UserId
      );

      if (response?.success) setLeads(response.data);
      else setLeads([]);
    } catch (error) {
      console.error("Unable to fetch lead list:", error);
      setLeads([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getLeadList();
  }, [fromDate, toDate]);


  console.log("useridddddddddddddd",userId);
  

  const handleAssign = async (item) => {
    try {
      const user = await getUserData();
      const grabData = { LeadId: item?.LeadId, EmployeeUserId: user?.UserId };
      const response = await getGrab(grabData);
      if (response?.result) {
        alert("Lead grabbed successfully!");
        getLeadList();
      } else {
        alert(response?.message);
      }
    } catch (error) {
      console.error("Unable to grab lead:", error);
      alert("Error grabbing lead");
    }
  };

  const handleRowPress = (id) => setExpandedRowId(expandedRowId === id ? null : id);

  const formatDateTime = (dateTimeStr) => {
    if (!dateTimeStr) return { date: '-', time: '-' };
    const [datePart, timePart] = dateTimeStr.split(' ');
    return { date: datePart, time: timePart };
  };

  const renderItem = ({ item, index }) => {
    const isExpanded = expandedRowId === item.LeadId;
    const { date, time } = formatDateTime(item.GetLeadUploadedDateTime);
    const shouldTruncate = (item.RequiredFor || '').length > 30;

    return (
      <View style={styles.row}>
        <Text style={styles.cellSno}>{index + 1}</Text>
        <View style={styles.dateTimeCell}>
          <Text style={styles.dateText}>{date}</Text>
          <Text style={styles.timeText}>{time}</Text>
        </View>
        <Text style={styles.cell}>{item.Name || '-'}</Text>
        <Text style={styles.cell}>{item.MobileNo || '-'}</Text>
        <Text style={styles.cell}>{item.Location || '-'}</Text>
        <View style={styles.requiredForCell}>
          <Text numberOfLines={isExpanded ? 0 : 1} ellipsizeMode="tail" style={{ textAlign: 'center' }}>
            {item.RequiredFor || '-'}
          </Text>
          {shouldTruncate && (
            <Text
              onPress={() => setExpandedRowId(isExpanded ? null : item.LeadId)}
              style={{ color: '#007bff', fontSize: 12 }}
            >
              {isExpanded ? 'Hide' : 'View All'}
            </Text>
          )}
        </View>
        <Text style={styles.cell}>{item.GetLeadCaptureEmployeeDetails || '-'}</Text>
        <Text style={styles.cell}>{item.RespTime || '-'}</Text>
        <Text style={styles.cell}>{item.DiffRespTime || '-'}</Text>
        <View style={[styles.cell, { alignItems: 'center' }]}>
          {(item.GetLeadCaptureEmployeeDetails &&
            item.GetLeadCaptureEmployeeDetails.trim().toUpperCase() === 'NA') && (
            <TouchableOpacity
              style={{ backgroundColor: '#28a745', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 5 }}
              onPress={() => handleAssign(item)}
            >
              <Text style={{ color: '#fff', fontSize: 12 }}>GRAB</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };

  const generatePDF = async () => {
    
  };

  return (
    <View style={styles.container}>
      <Header title="Lead List" />

      {loading ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#0077cc" />
          <Text style={{ marginTop: 10, color: '#555' }}>Loading leads...</Text>
        </View>
      ) : (
        <>
          <View style={styles.filterContainer}>
            <Text style={styles.filterTitle}>Filter by Date</Text>
            <View style={styles.dateRow}>
              <TouchableOpacity onPress={() => setShowFromPicker(true)} style={styles.dateInput}>
                <Text style={styles.dateLabel}>From</Text>
                <Text style={styles.dateValue}>{fromDate ? fromDate.toLocaleDateString('en-GB') : ''}</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setShowToPicker(true)} style={styles.dateInput}>
                <Text style={styles.dateLabel}>To</Text>
                <Text style={styles.dateValue}>{toDate ? toDate.toLocaleDateString('en-GB') : ''}</Text>
              </TouchableOpacity>
            </View>
          </View>

          {showFromPicker && (
            <DateTimePicker
              value={fromDate ?? new Date()}
              mode="date"
              display="default"
              onChange={(e, date) => { setShowFromPicker(false); date && setFromDate(date); }}
            />
          )}
          {showToPicker && (
            <DateTimePicker
              value={toDate ?? new Date()}
              mode="date"
              display="default"
              onChange={(e, date) => { setShowToPicker(false); date && setToDate(date); }}
            />
          )}

          <TouchableOpacity
  style={styles.pdfButton}
  onPress={async () => {
    const user = await getUserData();
    if (!user?.UserId) {
      alert("User not found");
      return;
    }
    const url = `https://crmeurostar.brightcodeapp.com/Api/SelfReport?userid=${user.UserId}`;
    Linking.openURL(url); // Opens in mobile browser
  }}
>
  <Text style={{ color: '#fff', fontWeight: 'bold' }}>Report</Text>
</TouchableOpacity>


          <ScrollView horizontal>
            <View>
              <View style={[styles.row, styles.headerRow]}>
                <Text style={styles.cellSno}>S.No</Text>
                <Text style={styles.cellHeader}>E. Date</Text>
                <Text style={styles.cellHeader}>Name</Text>
                <Text style={styles.cellHeader}>Mobile No</Text>
                <Text style={styles.cellHeader}>Location</Text>
                <Text style={styles.requiredForCellHeader}>Required For</Text>
                <Text style={styles.cellHeader}>Capture Emp</Text>
                <Text style={styles.cellHeader}>Resp Time</Text>
                <Text style={styles.cellHeader}>Diff Resp</Text>
                <Text style={styles.cellHeader}>Action</Text>
              </View>
              <FlatList
                data={leads}
                keyExtractor={item => item.LeadId?.toString()}
                renderItem={renderItem}
                contentContainerStyle={{ paddingBottom: 100 }}
              />
            </View>
          </ScrollView>
        </>
      )}
    </View>
  );
};

export default LeadListScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  loaderContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  filterContainer: { backgroundColor: '#f2f2f2', borderRadius: 8, paddingBottom: 8, marginBottom: 4 },
  filterTitle: { fontSize: 16, fontWeight: '600', marginHorizontal: 10, marginTop: 6 },
  dateRow: { flexDirection: 'row', justifyContent: 'space-around', padding: 5 },
  dateInput: { flex: 1, borderWidth: 1, borderColor: '#ccc', borderRadius: 6, paddingHorizontal: 10, marginHorizontal: 5, backgroundColor: '#fff' },
  dateLabel: { fontSize: 12, color: '#555', marginTop: 8 },
  dateValue: { fontSize: 14, fontWeight: '500', color: '#000', marginBottom: 8 },
  pdfButton: { backgroundColor: '#007bff', padding: 10, borderRadius: 5, margin: 10, alignSelf: 'flex-end' },
  row: { flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderColor: '#ddd', paddingVertical: 10, paddingHorizontal: 5 },
  headerRow: { backgroundColor: '#e8e8e8', borderBottomWidth: 2, borderColor: '#999' },
  cellSno: { width: 50, fontSize: 12, fontWeight: 'bold', textAlign: 'center', color: '#333' },
  cell: { width: 120, fontSize: 12, textAlign: 'center', color: '#333', paddingHorizontal: 4 },
  cellHeader: { width: 120, fontSize: 12, fontWeight: 'bold', textAlign: 'center', color: '#333', paddingHorizontal: 4 },
  requiredForCell: { width: 200, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 4 },
  requiredForCellHeader: { width: 200, fontSize: 12, fontWeight: 'bold', textAlign: 'center', color: '#333', paddingHorizontal: 4 },
  dateTimeCell: { width: 120, justifyContent: 'center', alignItems: 'center' },
  dateText: { fontSize: 12, fontWeight: '500', color: '#333' },
  timeText: { fontSize: 10, color: '#666', marginTop: 2 },
});
