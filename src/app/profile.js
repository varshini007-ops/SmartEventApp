
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { useState } from 'react';
import {
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Text, TouchableOpacity,
    View
} from 'react-native';
import { useAppContext } from '../context/AppContext';

export default function Profile() {
  const [image, setImage] = useState(null);
  const { user, registeredEvents, setUser } = useAppContext();

  const openCamera = async () => {
    try {
      const permission = await ImagePicker.requestCameraPermissionsAsync();

      if (!permission.granted) {
        Alert.alert('Permission Required', 'Please allow camera access.');
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        quality: 0.7,
      });

      if (!result.canceled) {
        setImage(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert('Camera Error', error.message);
    }
  };

  const openGallery = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        quality: 0.7,
      });

      if (!result.canceled) {
        setImage(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert('Gallery Error', error.message);
    }
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        onPress: () => {
          setUser(null);
          router.replace('/login');
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Profile</Text>

        {image ? (
          <Image source={{ uri: image }} style={styles.photo} />
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>👤</Text>
          </View>
        )}

        <Text style={styles.name}>EVENTORA USER</Text>
        <Text style={styles.email}>
          {user?.email || 'Guest User'}
        </Text>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.button} onPress={openCamera}>
          <Text style={styles.buttonText}>📷 Open Camera</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={openGallery}>
          <Text style={styles.buttonText}>🖼️ Choose from Gallery</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>
        My Registered Events ({registeredEvents.length})
      </Text>

      {registeredEvents.length === 0 ? (
        <Text style={styles.empty}>
          No events registered yet.
        </Text>
      ) : (
        registeredEvents.map((event, index) => (
          <View style={styles.eventCard} key={index}>
            <Text style={styles.eventIcon}>{event.icon}</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.eventTitle}>{event.title}</Text>
              <Text style={styles.eventText}>📅 {event.date}</Text>
              <Text style={styles.eventText}>📍 {event.place}</Text>
            </View>
          </View>
        ))
      )}

      <TouchableOpacity style={styles.logout} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#252525',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginTop: 20,
  },
  title: {
    color: '#E8B923',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 25,
  },
  photo: {
    width: 125,
    height: 125,
    borderRadius: 65,
    marginBottom: 15,
  },
  placeholder: {
    width: 125,
    height: 125,
    borderRadius: 65,
    backgroundColor: '#393939',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  placeholderText: {
    fontSize: 55,
  },
  name: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  email: {
    color: '#BBBBBB',
    marginTop: 7,
  },
  actions: {
    marginTop: 25,
  },
  button: {
    backgroundColor: '#E8B923',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 12,
  },
  buttonText: {
    color: '#252525',
    fontWeight: 'bold',
  },
  sectionTitle: {
    color: '#E8B923',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 25,
    marginBottom: 15,
  },
  empty: {
    color: '#BBBBBB',
    backgroundColor: '#393939',
    padding: 18,
    borderRadius: 10,
    textAlign: 'center',
  },
  eventCard: {
    backgroundColor: '#393939',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  eventIcon: {
    fontSize: 32,
    marginRight: 15,
  },
  eventTitle: {
    color: '#E8B923',
    fontSize: 16,
    fontWeight: 'bold',
  },
  eventText: {
    color: '#CCCCCC',
    marginTop: 5,
    fontSize: 12,
  },
  logout: {
    backgroundColor: '#A83D32',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 25,
  },
  logoutText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
