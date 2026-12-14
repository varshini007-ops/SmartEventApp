
import { Link } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Welcome() {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>✦</Text>

      <Text style={styles.title}>EVENTORA</Text>

      <Text style={styles.subtitle}>
        Discover. Experience. Celebrate.
      </Text>

      <Text style={styles.description}>
        Explore amazing events and create
        unforgettable memories with us.
      </Text>

      <Link href="/login" asChild>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>
      </Link>

      <Link href="/register" asChild>
        <TouchableOpacity style={styles.outlineButton}>
          <Text style={styles.outlineText}>Create Account</Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#252525',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },
  icon: {
    color: '#E8B923',
    fontSize: 65,
    marginBottom: 15,
  },
  title: {
    color: '#E8B923',
    fontSize: 38,
    fontWeight: 'bold',
    letterSpacing: 4,
  },
  subtitle: {
    color: '#FFFFFF',
    fontSize: 16,
    marginTop: 12,
  },
  description: {
    color: '#C8C8C8',
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 23,
    marginVertical: 35,
  },
  button: {
    backgroundColor: '#E8B923',
    padding: 16,
    borderRadius: 12,
    width: 260,
    alignItems: 'center',
    marginBottom: 15,
  },
  buttonText: {
    color: '#252525',
    fontSize: 16,
    fontWeight: 'bold',
  },
  outlineButton: {
    borderColor: '#E8B923',
    borderWidth: 1,
    padding: 16,
    borderRadius: 12,
    width: 260,
    alignItems: 'center',
  },
  outlineText: {
    color: '#E8B923',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
