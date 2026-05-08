import React from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  StyleSheet,
} from 'react-native';

const QuotationModal = ({ visible, onClose }) => {
    
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >
      <TouchableOpacity
        activeOpacity={1}
        onPressOut={onClose}
        style={styles.modalOverlayQuotation}
      >
        <TouchableWithoutFeedback>
          <View style={styles.modalCardQuotation}>
            <Text style={styles.modalTitle}>Send Quotation</Text>

            <TextInput
              style={styles.input}
              placeholder="Enter Quotation Amount"
              keyboardType="numeric"
            />

            <TextInput
              style={[styles.input, { height: 80 }]}
              placeholder="Additional Notes"
              multiline
            />

            <View style={styles.buttonRow}>
              <TouchableOpacity onPress={onClose} style={styles.quotationCancelButton}>
                <Text style={styles.quotationCancelButtonText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={onClose} style={styles.quotationSubmitButton}>
                <Text style={styles.quotationSubmitButtonText}>Send</Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </TouchableOpacity>
    </Modal>
  );
};

export default QuotationModal;





const styles = StyleSheet.create({
    modalOverlayQuotation: {
      flex: 1,
      justifyContent: 'flex-end',
      backgroundColor: 'rgba(0,0,0,0.5)',
    },
    modalCardQuotation: {
      backgroundColor: '#fff',
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16,
      padding: 20,
      width: '100%',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: -3 },
      shadowOpacity: 0.2,
      shadowRadius: 6,
      elevation: 10,
    },
    modalTitle: {
      fontSize: 18,
      fontWeight: 'bold',
      marginBottom: 15,
      textAlign: 'center',
    },
    input: {
      borderWidth: 1,
      borderColor: '#ccc',
      borderRadius: 8,
      paddingHorizontal: 10,
      paddingVertical: 8,
      marginBottom: 12,
    },
    buttonRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 10,
    },
    quotationCancelButton: {
      backgroundColor: '#ccc',
      paddingVertical: 10,
      paddingHorizontal: 20,
      borderRadius: 8,
    },
    quotationCancelButtonText: {
      color: '#333',
      fontWeight: '600',
    },
    quotationSubmitButton: {
      backgroundColor: '#28a745',
      paddingVertical: 10,
      paddingHorizontal: 20,
      borderRadius: 8,
    },
    quotationSubmitButtonText: {
      color: '#fff',
      fontWeight: '600',
    },
  });
  