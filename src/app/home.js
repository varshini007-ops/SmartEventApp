
import { router } from 'expo-router';
import { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { useAppContext } from '../context/AppContext';

const events = [
  { id: '1', title: 'Music Festival', date: '20 Dec 2026', place: 'Chennai', icon: '🎵', category: 'Music' },
  { id: '2', title: 'Tech Conference', date: '24 Dec 2026', place: 'Coimbatore', icon: '💻', category: 'Technology' },
  { id: '3', title: 'Art Exhibition', date: '28 Dec 2026', place: 'Chennai', icon: '🎨', category: 'Art' },
  { id: '4', title: 'Food Carnival', date: '30 Dec 2026', place: 'Salem', icon: '🍕', category: 'Food' },
  { id: '5', title: 'Photography Meetup', date: '02 Jan 2027', place: 'Chennai', icon: '📸', category: 'Art' },
];

const categories = ['All', 'Music', 'Technology', 'Art', 'Food'];

export default function Home() {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState('All');

  const { user, registeredEvents } = useAppContext();

  const filteredEvents = events.filter((event) => {
    const matchesSearch = event.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selected === 'All' || event.category === selected;
    return matchesSearch && matchesCategory;
  });

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.smallText}>HELLO, WELCOME BACK</Text>
          <Text style={styles.heading}>EVENTORA ✨</Text>
          <Text style={styles.email}>{user?.email || 'Guest User'}</Text>
        </View>

        <TouchableOpacity onPress={() => router.push('/profile')}>
          <Text style={styles.profile}>👤</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.banner}>
        <Text style={styles.bannerSmall}>DISCOVER SOMETHING NEW</Text>
        <Text style={styles.bannerTitle}>Make Every Moment Special</Text>
        <Text style={styles.bannerText}>
          Find your next experience and create memories.
        </Text>
      </View>

      <View style={styles.stats}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{events.length}</Text>
          <Text style={styles.statText}>Events</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{registeredEvents.length}</Text>
          <Text style={styles.statText}>Registered</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Explore Events</Text>

      <TextInput
        style={styles.search}
        placeholder="Search events..."
        placeholderTextColor="#999"
        value={search}
        onChangeText={setSearch}
      />

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            style={[
              styles.category,
              selected === category && styles.activeCategory,
            ]}
            onPress={() => setSelected(category)}
          >
            <Text style={[
              styles.categoryText,
              selected === category && styles.activeCategoryText,
            ]}>
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {filteredEvents.length === 0 ? (
        <Text style={styles.empty}>No events found.</Text>
      ) : (
        filteredEvents.map((event) => {
          const isRegistered = registeredEvents.some(
            (item) => item.title === event.title
          );

          return (
            <TouchableOpacity
              key={event.id}
              style={styles.eventCard}
              onPress={() =>
                router.push({
                  pathname: '/event-details',
                  params: {
                    title: event.title,
                    date: event.date,
                    place: event.place,
                    icon: event.icon,
                  },
                })
              }
            >
              <View style={styles.eventIconBox}>
                <Text style={styles.eventIcon}>{event.icon}</Text>
              </View>

              <View style={styles.eventInfo}>
                <Text style={styles.eventCategory}>{event.category}</Text>
                <Text style={styles.eventTitle}>{event.title}</Text>
                <Text style={styles.eventText}>📅 {event.date}</Text>
                <Text style={styles.eventText}>📍 {event.place}</Text>
              </View>

              <View style={styles.status}>
                <Text style={styles.arrow}>
                  {isRegistered ? '✓' : '›'}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })
      )}

      <Text style={styles.sectionTitle}>Quick Access</Text>

      <View style={styles.quickAccess}>
        <TouchableOpacity
          style={styles.quickButton}
          onPress={() => router.push('/location')}
        >
          <Text style={styles.quickIcon}>📍</Text>
          <Text style={styles.quickText}>My Location</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.quickButton}
          onPress={() => router.push('/profile')}
        >
          <Text style={styles.quickIcon}>👤</Text>
          <Text style={styles.quickText}>My Profile</Text>
        </TouchableOpacity>
      </View>

      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#252525',
    padding: 18,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 15,
  },
  smallText: {
    color: '#AAAAAA',
    fontSize: 10,
    letterSpacing: 2,
  },
  heading: {
    color: '#E8B923',
    fontSize: 26,
    fontWeight: 'bold',
    marginTop: 5,
  },
  email: {
    color: '#BBBBBB',
    fontSize: 12,
    marginTop: 5,
  },
  profile: {
    fontSize: 30,
    backgroundColor: '#393939',
    padding: 10,
    borderRadius: 15,
  },
  banner: {
    backgroundColor: '#E8B923',
    padding: 23,
    borderRadius: 18,
    marginTop: 25,
  },
  bannerSmall: {
    color: '#5A4510',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1.5,
  },
  bannerTitle: {
    color: '#252525',
    fontSize: 23,
    fontWeight: 'bold',
    marginTop: 12,
  },
  bannerText: {
    color: '#393939',
    fontSize: 12,
    marginTop: 8,
  },
  stats: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 18,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#393939',
    padding: 18,
    borderRadius: 13,
    alignItems: 'center',
  },
  statNumber: {
    color: '#E8B923',
    fontSize: 25,
    fontWeight: 'bold',
  },
  statText: {
    color: '#CCCCCC',
    marginTop: 5,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: 'bold',
    marginTop: 28,
    marginBottom: 15,
  },
  search: {
    backgroundColor: '#393939',
    color: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
  },
  category: {
    paddingVertical: 10,
    paddingHorizontal: 17,
    borderRadius: 20,
    backgroundColor: '#393939',
    marginRight: 9,
    marginBottom: 18,
  },
  activeCategory: {
    backgroundColor: '#E8B923',
  },
  categoryText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  activeCategoryText: {
    color: '#252525',
  },
  eventCard: {
    backgroundColor: '#393939',
    padding: 14,
    borderRadius: 15,
    marginBottom: 13,
    flexDirection: 'row',
    alignItems: 'center',
  },
  eventIconBox: {
    backgroundColor: '#4A432B',
    padding: 13,
    borderRadius: 13,
    marginRight: 13,
  },
  eventIcon: {
    fontSize: 28,
  },
  eventInfo: {
    flex: 1,
  },
  eventCategory: {
    color: '#E8B923',
    fontSize: 10,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  eventTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 5,
  },
  eventText: {
    color: '#BBBBBB',
    fontSize: 11,
    marginTop: 5,
  },
  status: {
    marginLeft: 5,
  },
  arrow: {
    color: '#E8B923',
    fontSize: 25,
    fontWeight: 'bold',
  },
  empty: {
    color: '#BBBBBB',
    textAlign: 'center',
    marginTop: 25,
  },
  quickAccess: {
    flexDirection: 'row',
    gap: 12,
  },
  quickButton: {
    flex: 1,
    backgroundColor: '#393939',
    padding: 18,
    borderRadius: 13,
    alignItems: 'center',
  },
  quickIcon: {
    fontSize: 27,
  },
  quickText: {
    color: '#E8B923',
    fontWeight: 'bold',
    marginTop: 8,
  },
});
