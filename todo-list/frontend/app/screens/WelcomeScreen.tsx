import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import {LinearGradient} from 'expo-linear-gradient';
import { Link } from 'expo-router';

export default function WelcomeScreen({navigation}:any) {
  return (
    <LinearGradient colors={['#7fa3f3', '#79fbff','#9fff79']}
      style={styles.container}
    >
      <Text style={styles.title}>Welcome to <Text style={{color:'#405480',fontWeight:'bold'}}>Mediscope</Text></Text>
      <Text style ={{textAlign:'center',marginTop:20, color:'#fff'}}>Create an account with us today. To <Link href={'/screens/SignUpScreen'} style={{color:'#405480',fontWeight:'bold',textDecorationLine:'underline'}}> get started</Link></Text>
      <View style = {{marginTop:'auto',marginBottom:20}}>
        <TouchableOpacity
        style={styles.primaryBtn}
        onPress={() => navigation.navigate('Signup')}
      >
        <Text style={styles.btnText}>Signup</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.secondaryBtn}
        onPress={() => navigation.navigate('Login')}
      >
        <Text style={styles.secondaryText}>Login</Text>
      </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  title: { 
    fontSize: 24,
    textAlign: 'center',
    marginTop: 70,
    fontFamily: 'sans-serif',
    color:'#fff',
    fontWeight: 'bold',
   },
  primaryBtn: {
    backgroundColor: '#405480',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },
  secondaryBtn: {
    borderWidth: 1,
    borderColor: '#405480',
    padding: 15,
    borderRadius: 12,
  },
  btnText: { color: '#fff', textAlign: 'center' },
  secondaryText: { textAlign: 'center', color: '#405480' },
});