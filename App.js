import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useState } from 'react';
const TAILLE = 5;

function initPlateau()
{
  const plateau = Array (25).fill(null);
  for (let i = 0; i < 25 ;i++ )
   {
    if( i === 12) continue;
    const rangee = Math.floor(i / 5);
    const col = i % 5;
    if (rangee <= 1) plateau[i] = 1;
    else if (rangee >= 3) plateau[i] = 2;
    else if (rangee === 2) {
      if (col <= 1) plateau[i] = 1;
      else if (col >= 3) plateau[i] = 2;
      }
    }
    return plateau;
}


export default function App() {
  const [plateau, setPlateau] = useState(() => initPlateau());
  return(
    <View style={styles.container}>
      <Text style={styles.titre}>Jeux 12 pions</Text>
      <View style={styles.grille}>
        {plateau.map((valeur, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.case, index === 12 && { backgroundColor: '#ddd' }]}
            onPress={() => console.log('Case cliquée :', index)}
          >
            {valeur !== null && (
              <View style={[styles.pion, { backgroundColor: valeur === 1 ? '#185FA5' : '#A32D2D' }]} />
            )}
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
    paddingHorizontal: 10,
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
  },
  case: {
    width: '20%',
    height: 64,
    borderWidth: 1,
    borderColor: '#ccc',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff'
  },
  pion: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
});