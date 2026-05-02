import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const SessionDetailsScreen = ({ route, navigation }) => {
  const itemId = route?.params?.itemId;
  const title = route?.params?.title;
  const body = route?.params?.body;

  const hasValidData = itemId && title && body;

  if (!hasValidData) {
    return (
      <View style={styles.container}>
        <Text style={styles.label}>Session Details</Text>
        <Text style={styles.title}>Session not found</Text>
        <Text style={styles.body}>
          We could not load this session because required navigation parameters were not provided.
        </Text>

        <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}>
          <Text style={styles.buttonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Session Details</Text>

      <Text style={styles.title}>{title}</Text>

      <Text style={styles.meta}>
        Item ID: {itemId}
      </Text>

      <Text style={styles.body}>{body}</Text>

      <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}>
        <Text style={styles.buttonText}>Back to Sessions</Text>
      </TouchableOpacity>
    </View>
  );
};

export default SessionDetailsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F0E8',
    padding: 24,
  },
  label: {
    fontSize: 14,
    color: '#2F7A55',
    fontWeight: '600',
    marginBottom: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1F2A24',
    marginBottom: 12,
    textTransform: 'capitalize',
  },
  meta: {
    fontSize: 14,
    color: '#6E756F',
    marginBottom: 16,
  },
  body: {
    fontSize: 16,
    color: '#1F2A24',
    lineHeight: 24,
  },
  button: {
    marginTop: 24,
    backgroundColor: '#2F7A55',
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 999,
    alignSelf: 'flex-start',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});