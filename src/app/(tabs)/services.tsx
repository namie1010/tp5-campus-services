
import {
    FlatList,
    StyleSheet,
    Text,
    View,
} from 'react-native';
  
  import { Link } from 'expo-router';
import { CarteService } from '../../components/CarteService';
import { services } from '../../data/services';
  
  export default function ListeServices() {
    return (
      <View style={styles.page}>
       
        <Link href="/services/inconnu">
      Tester service inconnu
        </Link>

        <Text style={styles.titre}>
          Les services du campus
        </Text>
  
        <FlatList
          data={services}
          keyExtractor={(service) => service.id}
          renderItem={({ item }) => (
            <CarteService service={item} />
          )}
          contentContainerStyle={styles.liste}
        />
      </View>
    );
  }
  
  const styles = StyleSheet.create({
    page: {
      flex: 1,
      padding: 16,
      backgroundColor: '#fff',
    },
    titre: {
      fontSize: 21,
      fontWeight: 'bold',
      color: '#00235C',
      marginBottom: 14,
    },
    liste: {
        paddingBottom: 22,
      },
  });
  