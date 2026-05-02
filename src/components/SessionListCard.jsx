import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';

const SessionListCard = ({ title, body, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <View>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.body} numberOfLines={2}>
          {body}
        </Text>
        <Text style={styles.link}>Tap to open details</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFDF9',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E8E0D5',
    padding: 16,
    marginBottom: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2A24',
    marginBottom: 8,
    textTransform: 'capitalize',
  },
  body: {
    fontSize: 14,
    color: '#6E756F',
    lineHeight: 20,
  },
  link: {
    marginTop: 10,
    fontSize: 13,
    fontWeight: '600',
    color: '#2F7A55',
  },
});

export default SessionListCard;