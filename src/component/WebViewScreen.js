// WebViewScreen.js
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

const WebViewScreen = ({ route }) => {
  const { url } = route.params;

  return (
    <View style={styles.container}>
      <WebView
        source={{ uri: url }}
        javaScriptEnabled={true}       // Enable JavaScript
        domStorageEnabled={true}       // Enable DOM storage
        startInLoadingState={true}     // Show loading spinner while loading
        allowsBackForwardNavigationGestures={true}
      />
    </View>
  );
};

export default WebViewScreen;

const styles = StyleSheet.create({
  container: { flex: 1 },
});
