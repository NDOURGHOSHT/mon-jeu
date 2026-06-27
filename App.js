import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
const TAILLE = 5;

export default function App() {
  const cases = Array( TAILLE * TAILLE).fill(null);

    function getCouleur(index) {
    const rangee = Math.floor(index / 5);
    if (index === 12) return '#ddd';
    if (rangee <= 1) return '#185FA5';
    if (rangee >= 3) return '#A32D2D';
    return '#fff';
  }
  return(
    <View style={styles.container}>
      <Text style={styles.titre}>Jeux 12 pions</Text>
      <View style={styles.grille}>
        {cases.map((_, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.case, { backgroundColor: getCouleur(index)}]}
            onPress={() => console.log('Case cliquée :', index)}
          >
            <Text style={styles.index}>{index}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titre: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  grille: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: 320,
  },
  case: {
    width: 60,
    height: 60,
    borderWidth: 1,
    borderColor: '#ccc',
    alignItems: 'center',
    justifyContent: 'center',
  },
  index: {
    fontSize: 12,
    color: '#999',
  },
});