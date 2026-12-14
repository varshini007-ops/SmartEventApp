
import * as Location from 'expo-location';
import { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export default function LocationScreen() {
  const [location, setLocation] = useState(null);
  const [address, setAddress] = useState(null);
  const [loading, setLoading] = useState(false);

  const getLocation = async () => {
    try {
      setLoading(true);

      const { status } =
        await Location.requestForegroundPermissionsAsync();

      if (status !== 'granted') {
        Alert.alert('Permission Required', 'Please allow location access.');
        return;
      }

      const currentLocation = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      setLocation(currentLocation);

      const places = await Location.reverseGeocodeAsync({
        latitude: currentLocation.coords.latitude,
        longitude: currentLocation.coords.longitude,
      });

      setAddress(places.length > 0 ? places[0] : null);
    } catch (error) {
      Alert.alert('Location Error', 'Unable to fetch your location.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.brand}>EVENTORA</Text>
      <Text style={styles.heading}>My Location</Text>

      <TouchableOpacity style={styles.button} onPress={getLocation}>
        {loading ? (
          <ActivityIndicator color="#252525" />
        ) : (
          <Text style={styles.buttonText}>Get My Location</Text>
        )}
      </TouchableOpacity>

      {location && (
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>GPS Details</Text>

          <Text style={styles.label}>Latitude</Text>
          <Text style={styles.value}>{location.coords.latitude}</Text>

          <Text style={styles.label}>Longitude</Text>
          <Text style={styles.value}>{location.coords.longitude}</Text>

          <Text style={styles.label}>Accuracy</Text>
          <Text style={styles.value}>
            {location.coords.accuracy} meters
          </Text>

          <Text style={styles.sectionTitle}>Address Details</Text>

          <Text style={styles.label}>Street</Text>
          <Text style={styles.value}>
            {address?.street || 'Not available'}
          </Text>

          <Text style={styles.label}>City</Text>
          <Text style={styles.value}>
            {address?.city || 'Not available'}
          </Text>

          <Text style={styles.label}>District</Text>
          <Text style={styles.value}>
            {address?.district || 'Not available'}
          </Text>

          <Text style={styles.label}>State</Text>
          <Text style={styles.value}>
            {address?.region || 'Not available'}
          </Text>

          <Text style={styles.label}>Country</Text>
          <Text style={styles.value}>
            {address?.country || 'Not available'}
          </Text>

          <Text style={styles.label}>Postal Code</Text>
          <Text style={styles.value}>
            {address?.postalCode || 'Not available'}
          </Text>

          <Text style={styles.label}>Full Address</Text>
          <Text style={styles.value}>
            {address
              ? [
                  address.name,
                  address.street,
                  address.city,
                  address.region,
                  address.postalCode,
                  address.country,
                ].filter(Boolean).join(', ')
              : 'Address not available'}
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#252525',
    padding: 22,
    alignItems: 'center',
  },
  brand: {
    color: '#E8B923',
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 3,
    marginTop: 35,
  },
  heading: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: 'bold',
    marginVertical: 25,
  },
  button: {
    backgroundColor: '#E8B923',
    padding: 16,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
    marginBottom: 22,
  },
  buttonText: {
    color: '#252525',
    fontSize: 16,
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#393939',
    width: '100%',
    padding: 20,
    borderRadius: 15,
  },
  sectionTitle: {
    color: '#E8B923',
    fontSize: 19,
    fontWeight: 'bold',
    marginTop: 12,
    marginBottom: 15,
  },
  label: {
    color: '#BBBBBB',
    fontSize: 13,
    marginTop: 12,
  },
  value: {
    color: '#FFFFFF',
    fontSize: 15,
    marginTop: 5,
  },
});
