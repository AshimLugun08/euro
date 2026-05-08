// src/components/RatingModal.js
import React, { useState, useEffect } from 'react';
import { Modal, View, Text, TouchableOpacity, TextInput, StyleSheet, Image } from 'react-native';

const RatingModal = ({ visible, onClose }) => {
  const [rating, setRating] = useState(0); // Track the number of active stars
  const [comment, setComment] = useState('');
  const [starsEnabled, setStarsEnabled] = useState(true); // Track if stars are enabled for selection
  const [isSubmitEnabled, setIsSubmitEnabled] = useState(false); // Track if Submit button is enabled

  // Effect to enable/disable submit button based on rating and comment
  useEffect(() => {
    if (rating > 0 && comment.trim() !== '') {
      setIsSubmitEnabled(true); // Enable Submit button
    } else {
      setIsSubmitEnabled(false); // Disable Submit button
    }
  }, [rating, comment]);

  const handleRatingSubmit = () => {
    if (rating === 0) {
      alert('Please select a rating before submitting.');
      return;
    }

    // Handle rating submission (e.g., save to backend, update state, etc.)
    console.log('Rating:', rating);
    console.log('Comment:', comment);
    setStarsEnabled(false); // Disable stars after rating submission
    onClose(); // Close modal after submission
  };

  const handleStarPress = (star) => {
    if (starsEnabled) {
      if (rating === star) {
        // If the clicked star is already active, toggle it off (decrease rating)
        setRating(rating - 1);
      } else {
        // Otherwise, activate the clicked star and increase rating
        setRating(star);
      }
    }
  };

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
        style={styles.modalOverlay}
      >
        <View style={styles.modalContainer}>
          <Text style={styles.modalTitle}>Rate Our Service</Text>

          <TextInput
            style={styles.input}
            placeholder="Leave a comment"
            value={comment}
            onChangeText={setComment}
            multiline
          />
          
          <View style={styles.ratingRow}>
            <Text style={styles.ratingText}>Rating: </Text>
            {[1, 2, 3, 4, 5].map((star) => (
              <TouchableOpacity
                key={star}
                onPress={() => handleStarPress(star)}
              >
                <Image
                  source={
                    rating >= star
                      ? require('../assets/activestar.png') // Active star
                      : require('../assets/inactivestar.png') // Inactive star
                  }
                  style={{ width: 30, height: 30, marginHorizontal: 5 }}
                />
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.modalActions}>
            <TouchableOpacity onPress={onClose} style={styles.cancelButton}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleRatingSubmit}
              style={[styles.submitButton, !isSubmitEnabled && styles.disabledButton]}
              disabled={!isSubmitEnabled} // Disable the button if not enabled
            >
              <Text style={styles.submitButtonText}>Submit Rating</Text>
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContainer: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 8,
    width: '80%',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  input: {
    width: '100%',
    height: 60,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 10,
    marginBottom: 15,
  },
  ratingRow: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  ratingText: {
    fontSize: 16,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  cancelButton: {
    padding: 10,
    backgroundColor: '#ccc',
    borderRadius: 5,
  },
  cancelButtonText: {
    color: '#fff',
  },
  submitButton: {
    padding: 10,
    backgroundColor: '#4287f5',
    borderRadius: 5,
  },
  submitButtonText: {
    color: '#fff',
  },
  disabledButton: {
    backgroundColor: '#ddd', // Gray color when disabled
  },
});

export default RatingModal;
