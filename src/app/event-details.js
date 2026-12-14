
import * as Notifications from 'expo-notifications';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useAppContext } from '../context/AppContext';

export default function EventDetails() {
  const { title, date, location, category } = useLocalSearchParams();

  const { registeredEvents, registerEvent } = useAppContext();
  const [loading, setLoading] = useState(false);

  const alreadyRegistered = registeredEvents.some(
    (event) => event.title === title
  );

  const handleRegistration = async () => {
    if (alreadyRegistered) {
      Alert.alert('Already Registered', 'You have already registered for this event.');
      return;
    }

    try {
      setLoading(true);

      const permission = await Notifications.requestPermissionsAsync();

      const event = {
        title,
        date,
        location,
        category,
      };

      registerEvent(event);

      if (permission.granted) {
        await Notifications.scheduleNotificationAsync({
          content: {
            title: 'EVENTORA Reminder',
            body: `You registered for ${title}. Get ready for the event!`,
          },
          trigger: {
            type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
            seconds: 10,
          },
        });
      }

      Alert.alert(
        'Registration Successful!',
        `You are registered for ${title}.`,
        [
          {
            text: 'OK',
            onPress: () => router.replace('/home'),
          },
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.brand}>EVENTORA</Text>

      <Text style={styles.heading}>Event Details</Text>

      <View style={styles.card}>
        <Text style={styles.category}>{category || 'EVENT'}</Text>

        <Text style={styles.title}>{title || 'Event Name'}</Text>

        <View style={styles.infoBox}>
          <Text style={styles.label}>DATE</Text>
          <Text style={styles.value}>{date || 'Not available'}</Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.label}>LOCATION</Text>
          <Text style={styles.value}>{location || 'Not available'}</Text>
        </View>

        <Text style={styles.description}>
          Join this event and explore new experiences with EVENTORA.
        </Text>

        <TouchableOpacity
          style={[
            styles.button,
            alreadyRegistered && styles.disabledButton,
          ]}
          onPress={handleRegistration}
          disabled={loading || alreadyRegistered}
        >
          {loading ? (
            <ActivityIndicator color="#252525" />
          ) : (
            <Text style={styles.buttonText}>
              {alreadyRegistered ? 'Already Registered ✓' : 'Register Now'}
            </Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#252525',
    padding: 22,
    justifyContent: 'center',
  },
  brand: {
    color: '#E8B923',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 3,
    textAlign: 'center',
    marginBottom: 12,
  },
  heading: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
  },
  card: {
    backgroundColor: '#393939',
    padding: 22,
    borderRadius: 18,
  },
  category: {
    color: '#E8B923',
    fontSize: 13,
    fontWeight: 'bold',
    marginBottom: 12,
    letterSpacing: 2,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 25,
  },
  infoBox: {
    backgroundColor: '#303030',
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
  },
  label: {
    color: '#E8B923',
    fontSize: 11,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  value: {
    color: '#FFFFFF',
    fontSize: 16,
  },
  description: {
    color: '#CCCCCC',
    fontSize: 14,
    lineHeight: 22,
    marginVertical: 18,
  },
  button: {
    backgroundColor: '#E8B923',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: '#A58B3D',
  },
  buttonText: {
    color: '#252525',
    fontSize: 16,
    fontWeight: 'bold',
  },
  backButton: {
    padding: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  backText: {
    color: '#E8B923',
    fontSize: 14,
  },
});
