import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const categories = ['Sport', 'Street', 'Touring', 'Electric'];

  const motos = [
    { name: 'R1', price: '$14,500', color: '#E6E2DD' },
    { name: 'Ninja', price: '$13,200', color: '#D9E7F3' },
    { name: 'MT-07', price: '$11,900', color: '#F4D9B8' },
    { name: 'Vespa', price: '$8,700', color: '#DCEFD8' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.topBar}>
          <Text style={styles.logo}>MotoHouse</Text>
          <TouchableOpacity style={styles.profileButton}>
            <Text style={styles.profileText}>M</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.searchBar}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput placeholder="Buscar moto..." placeholderTextColor="#7C7A7A" style={styles.searchInput} />
        </View>

        <View style={styles.heroCard}>
          <Text style={styles.greeting}>Buenos días</Text>
          <Text style={styles.heroTitle}>¿Qué moto te lleva hoy?</Text>
        </View>

        <View style={styles.offerCard}>
          <View style={styles.offerTextWrap}>
            <Text style={styles.offerLabel}>Oferta del día</Text>
            <Text style={styles.offerTitle}>Yamaha R1</Text>
            <Text style={styles.offerText}>Máxima potencia para tus rutas más intensas.</Text>
            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>Reservar ahora</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.offerImage}>
            <Text style={styles.motoIcon}>🏍️</Text>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Categorías</Text>
          <Text style={styles.linkText}>Ver todas</Text>
        </View>

        <View style={styles.categoriesRow}>
          {categories.map((item, index) => (
            <TouchableOpacity
              key={item}
              style={[styles.categoryItem, index === 0 && styles.categoryActive]}
            >
              <Text style={[styles.categoryText, index === 0 && styles.categoryTextActive]}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.productGrid}>
          {motos.map((item) => (
            <View key={item.name} style={styles.productCard}>
              <View style={[styles.productImage, { backgroundColor: item.color }]}>
                <Text style={styles.productEmoji}>{item.name === 'R1' ? '🏍️' : item.name === 'Ninja' ? '🏍️' : item.name === 'MT-07' ? '🏍️' : '🛵'}</Text>
              </View>
              <Text style={styles.productName}>{item.name}</Text>
              <Text style={styles.productPrice}>{item.price}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F3F5F7',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  logo: {
    fontSize: 30,
    fontWeight: '700',
    color: '#1D1F24',
  },
  profileButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#E2D7CE',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#3B2B1D',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F8F8',
    borderRadius: 18,
    paddingHorizontal: 14,
    height: 52,
    marginBottom: 18,
  },
  searchIcon: {
    fontSize: 22,
    marginRight: 10,
    color: '#6A6A6A',
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#1D1F24',
  },
  heroCard: {
    backgroundColor: '#DDEBFA',
    borderRadius: 24,
    padding: 22,
    marginBottom: 18,
  },
  greeting: {
    fontSize: 14,
    color: '#486884',
    marginBottom: 6,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#122332',
    maxWidth: 260,
  },
  offerCard: {
    backgroundColor: '#2B2F36',
    borderRadius: 26,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  offerTextWrap: {
    flex: 1,
    paddingRight: 12,
  },
  offerLabel: {
    color: '#D6D6D6',
    fontSize: 14,
    marginBottom: 8,
  },
  offerTitle: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: '700',
    marginBottom: 6,
  },
  offerText: {
    color: '#D9D9D9',
    fontSize: 14,
    marginBottom: 16,
  },
  button: {
    backgroundColor: '#E77939',
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 18,
    alignSelf: 'flex-start',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
  offerImage: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#EFEAE6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  motoIcon: {
    fontSize: 40,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  linkText: {
    fontSize: 14,
    color: '#7B7B7B',
  },
  categoriesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 18,
  },
  categoryItem: {
    backgroundColor: '#F1F1F1',
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 10,
    minWidth: 90,
    alignItems: 'center',
  },
  categoryActive: {
    backgroundColor: '#1E232A',
  },
  categoryText: {
    color: '#343434',
    fontWeight: '600',
    fontSize: 14,
  },
  categoryTextActive: {
    color: '#FFFFFF',
  },
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  productCard: {
    width: '48%',
    backgroundColor: '#F9F9F9',
    borderRadius: 20,
    padding: 14,
    marginBottom: 12,
  },
  productImage: {
    width: '100%',
    height: 100,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  productEmoji: {
    fontSize: 34,
  },
  productName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  productPrice: {
    fontSize: 14,
    color: '#82614A',
    marginTop: 6,
    fontWeight: '600',
  },
});