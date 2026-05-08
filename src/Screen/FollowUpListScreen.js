import React, { useEffect, useState } from 'react';
import {
  View,
  FlatList,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import Header from '../component/header';
import RemarkModal from '../component/RemarkModal';
import StatusModal from '../component/StatusModal';
import { getUserData } from '../../utils/Storage';
import { GetAllFollowList } from '../api/stateList';
import { SaveFollowUpRemark, ChangeEnqueryRemarks } from '../api/addEnquriy';

const FollowUpListScreen = () => {
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);
  const [showFromPicker, setShowFromPicker] = useState(false);
  const [showToPicker, setShowToPicker] = useState(false);
  const [leads, setLeads] = useState([]);
  const [expandedRowId, setExpandedRowId] = useState(null);
  const [remarkModalVisible, setRemarkModalVisible] = useState(false);
  const [statusModalVisible, setStatusModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const statusOptions = ['Converted', 'Lost'];

  const getFollowList = async () => {
    try {
      const user = await getUserData();
      if (!user?.UserId) return;

      const response = await GetAllFollowList(
        fromDate ? fromDate.toISOString().split('T')[0] : '',
        toDate ? toDate.toISOString().split('T')[0] : '',
        user.UserId
      );

      if (response?.success) setLeads(response.data);
      else setLeads([]);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getFollowList();
  }, [fromDate, toDate]);

  const handleRemark = (item) => {
    setSelectedItem(item);
    setRemarkModalVisible(true);
  };

  const handleStatus = (item) => {
    setSelectedItem(item);
    setStatusModalVisible(true);
  };

  const submitRemark = async ({ remark, date }) => {
    if (!selectedItem?.EnquiryId) {
      Alert.alert('Error', 'No selected enquiry found');
      return;
    }
    try {
      let followUpDate = new Date(date);
      if (isNaN(followUpDate.getTime())) followUpDate = new Date();
      const formattedDate = followUpDate.toISOString().split('T')[0];

      const payload = {
        EnquiryId: selectedItem.EnquiryId,
        FollowUpDate: formattedDate,
        FollowUpdateRemarks: remark,
      };

      const response = await SaveFollowUpRemark(payload);
      if (response?.result) {
        Alert.alert('Success', response?.message || 'Remark added successfully');
        setRemarkModalVisible(false);
        getFollowList();
      } else Alert.alert('Error', response?.message || 'Failed to add remark');
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Something went wrong');
    }
  };

  const submitStatus = async (status) => {
    if (!selectedItem?.EnquiryId) {
      Alert.alert('Error', 'No selected enquiry found');
      return;
    }
    try {
      const payload = {
        ClientDealClosedId: selectedItem.EnquiryId,
        GetCurrentStatus: status?.status,
        FollowUpdateRemarks: status?.remark,
      };

      const response = await ChangeEnqueryRemarks(payload);
      if (response?.result) {
        Alert.alert('Success', response?.message || 'Status updated successfully');
        setStatusModalVisible(false);
        getFollowList();
      } else Alert.alert('Error', response?.message || 'Failed to update status');
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Something went wrong');
    }
  };

  const renderItem = ({ item, index }) => {
    const isExpanded = expandedRowId === item.LeadId;
    const shouldTruncate = (item.RequiredFor || '').length > 30;
    const rowBg = index % 2 === 0 ? '#fff' : '#f7f7f7';

    return (
      <View style={{ marginVertical: 4, backgroundColor: rowBg, borderRadius: 8, overflow: 'hidden', elevation: 1 }}>
        {/* Main Row */}
        <View style={[styles.row, { paddingVertical: 12, paddingHorizontal: 8 }]}>
          <Text style={[styles.cellSno, { fontWeight: '600' }]}>{index + 1}</Text>

          <View style={styles.dateTimeCell}>
            {item?.ReferenceDateTime ? (
              (() => {
                const [datePart, timePart] = item.ReferenceDateTime.split(' ');
                return (
                  <>
                    <Text style={styles.dateText}>{datePart}</Text>
                    <Text style={styles.timeText}>{timePart}</Text>
                  </>
                );
              })()
            ) : (
              <>
                <Text style={styles.dateText}>-</Text>
                <Text style={styles.timeText}>-</Text>
              </>
            )}
            <View
              style={[
                styles.badge,
                {
                  backgroundColor:
                    item.EnquiryType === 'Self' ? '#28a745' : item.EnquiryType === 'Lead' ? '#fd7e14' : '#6c757d',
                },
              ]}
            >
              <Text style={styles.badgeText}>{item.EnquiryType || '-'}</Text>
            </View>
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
                style={{ color: '#007bff', fontSize: 12, marginTop: 2 }}
              >
                {isExpanded ? 'Hide' : 'View All'}
              </Text>
            )}
          </View>

          <View style={[styles.badge, { backgroundColor: '#17a2b8' }]}>
            <Text style={styles.badgeText}>{item.CurrentStatus || '-'}</Text>
          </View>

          <View style={styles.actionButtons}>
            <TouchableOpacity style={[styles.btn, { backgroundColor: '#007bff' }]} onPress={() => handleRemark(item)}>
              <Text style={styles.btnText}>Remark</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.btn, { backgroundColor: '#ffc107' }]} onPress={() => handleStatus(item)}>
              <Text style={styles.btnText}>Status</Text>
            </TouchableOpacity>

            <RemarkModal visible={remarkModalVisible} onClose={() => setRemarkModalVisible(false)} onSubmit={submitRemark} />
            <StatusModal visible={statusModalVisible} onClose={() => setStatusModalVisible(false)} onSubmit={submitStatus} statusOptions={statusOptions} />
          </View>
        </View>

        {/* Remarks Sub-Row */}
        {item.RemarksList && item.RemarksList.length > 0 && (
          <View style={{ backgroundColor: '#f1f3f5', paddingHorizontal: 16, paddingVertical: 6 }}>
            <Text style={{ fontWeight: '600', color: '#495057', marginBottom: 4 }}>Remarks:</Text>
            {item.RemarksList.map((remark, rIndex) => (
              <Text key={rIndex} style={{ fontSize: 12, color: '#495057', marginVertical: 1 }}>
                {remark}
              </Text>
            ))}
          </View>
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Header title="Follow List" />
      {/* Filter */}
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
          onChange={(event, selectedDate) => {
            setShowFromPicker(false);
            if (selectedDate) setFromDate(selectedDate);
          }}
        />
      )}

      {showToPicker && (
        <DateTimePicker
          value={toDate ?? new Date()}
          mode="date"
          display="default"
          onChange={(event, selectedDate) => {
            setShowToPicker(false);
            if (selectedDate) setToDate(selectedDate);
          }}
        />
      )}

      {/* Table */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View>
          {/* Header Row */}
          <View style={[styles.row, styles.headerRow]}>
            <Text style={styles.cellSno}>S.No</Text>
            <Text style={styles.cellHeader}>Date</Text>
            <Text style={styles.cellHeader}>Name</Text>
            <Text style={styles.cellHeader}>Mobile No</Text>
            <Text style={styles.cellHeader}>Location</Text>
            <Text style={styles.requiredForCellHeader}>Required For</Text>
            <Text style={styles.cellHeader}>C.Status</Text>
            <Text style={styles.cellHeader}>Action</Text>
          </View>
          <FlatList
            data={leads}
            keyExtractor={(item) => item.EnquiryId?.toString()}
            renderItem={renderItem}
            contentContainerStyle={{ paddingBottom: 100 }}
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default FollowUpListScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  filterContainer: { padding: 12, backgroundColor: '#fff', margin: 8, borderRadius: 8, elevation: 2 },
  filterTitle: { fontWeight: 'bold', marginBottom: 6 },
  dateRow: { flexDirection: 'row', gap: 12 },
  dateInput: { padding: 8, borderWidth: 1, borderColor: '#ccc', borderRadius: 6, minWidth: 100 },
  dateLabel: { fontSize: 10, color: '#555' },
  dateValue: { fontSize: 12, fontWeight: '500', marginTop: 2 },

  row: { flexDirection: 'row', alignItems: 'center', borderBottomWidth: 0 },
  cellSno: { width: 40, fontSize: 12, textAlign: 'center', color: '#333' },
  cell: { width: 120, fontSize: 12, textAlign: 'center', color: '#333', paddingHorizontal: 4 },
  requiredForCell: { width: 200, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 4 },
  dateTimeCell: { width: 120, justifyContent: 'center', alignItems: 'center' },
  dateText: { fontSize: 12, fontWeight: '500', color: '#333' },
  timeText: { fontSize: 10, color: '#666', marginTop: 2 },
  badge: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 12, marginTop: 2, alignSelf: 'center' },
  badgeText: { fontSize: 10, color: '#fff', fontWeight: 'bold', textAlign: 'center' },
  actionButtons: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', width: 150 },
  btn: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 6, marginHorizontal: 2, elevation: 2 },
  btnText: { color: '#fff', fontSize: 12, fontWeight: '500' },
  headerRow: { backgroundColor: '#e9ecef', borderBottomWidth: 3, borderColor: '#adb5bd', height:40, },
  cellHeader: { width: 120, fontSize: 12, fontWeight: 'bold', textAlign: 'center', color: '#495057', paddingHorizontal: 4 },
  requiredForCellHeader: { width: 200, fontSize: 12, fontWeight: 'bold', textAlign: 'center', color: '#495057', paddingHorizontal: 4 },
});
