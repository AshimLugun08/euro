import React, { useState, useEffect } from 'react';
import { View, Text, Modal, TouchableOpacity, StyleSheet, TextInput } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

const RemarkModal = ({ visible, onClose, onSubmit, defaultDate }) => {
  const [remark, setRemark] = useState('');
  const [selectedDate, setSelectedDate] = useState(defaultDate || new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

  // Reset modal state whenever it's opened
  useEffect(() => {
    if (visible) {
      setRemark('');
      setSelectedDate(defaultDate || new Date());
    }
  }, [visible, defaultDate]);

  const handleSubmit = () => {
    if (!remark.trim()) {
      alert("Please enter remark");
      return;
    }

    // Send the date as ISO string to avoid {} issue
    onSubmit({
      remark,
      date: selectedDate.toISOString(), 
    });

    // Reset internal state
    setRemark('');
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <Text style={styles.title}>Add Remark</Text>

          {/* Select Date */}
          <TouchableOpacity
            style={styles.dateButton}
            onPress={() => setShowDatePicker(true)}
          >
            <Text style={{ fontSize: 14, color: '#333' }}>
              Follow Date: {selectedDate.toLocaleDateString()}
            </Text>
          </TouchableOpacity>

          {showDatePicker && (
            <DateTimePicker
              value={selectedDate}
              mode="date"
              display="default"
              onChange={(event, date) => {
                setShowDatePicker(false);
                if (date) setSelectedDate(date);
              }}
            />
          )}

          {/* Remark TextArea */}
          <TextInput
            style={styles.textArea}
            placeholder="Enter remark..."
            value={remark}
            onChangeText={setRemark}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />

          {/* Buttons */}
          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: '#999' }]}
              onPress={onClose}
            >
              <Text style={styles.buttonText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: '#007bff' }]}
              onPress={handleSubmit}
            >
              <Text style={styles.buttonText}>Submit</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default RemarkModal;

const styles = StyleSheet.create({
  overlay: { 
    flex: 1, 
    backgroundColor: 'rgba(0,0,0,0.5)', 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  modalContainer: { 
    width: 320, 
    backgroundColor: '#fff', 
    borderRadius: 10, 
    padding: 20 
  },
  title: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    marginBottom: 15, 
    textAlign: 'center' 
  },
  textArea: { 
    borderWidth: 1, 
    borderColor: '#ccc', 
    borderRadius: 8, 
    padding: 10, 
    fontSize: 14, 
    height: 100, 
    marginVertical: 10 
  },
  dateButton: { 
    padding: 10, 
    borderWidth: 1, 
    borderColor: '#ccc', 
    borderRadius: 6, 
    marginBottom: 10, 
    backgroundColor: '#f9f9f9' 
  },
  buttonRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginTop: 15 
  },
  actionButton: {
    flex: 1,
    marginHorizontal: 5,
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: 'bold',
  },
});
