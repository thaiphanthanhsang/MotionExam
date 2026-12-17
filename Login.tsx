

import { getAuth, signInAnonymously } from "@react-native-firebase/auth";
import { Pressable, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function Login(){
  function signMethod(){
  signInAnonymously(getAuth())
  .then(() => {
    console.log('User signed in anonymously');
  })
  .catch(error => {
    if (error.code === 'auth/operation-not-allowed') {
      console.log('Enable anonymous in your firebase console.');
    }
    console.error(error);
  });
    }
    
    return(
      <SafeAreaView  style={{
            margin:10
            }}>
        <Text style={{textAlign:'center', fontWeight:'bold', fontSize:24, marginBottom:10}}>Login</Text>
        <Pressable onPress={signMethod} style={{borderWidth:1, alignItems:'center',padding:6, backgroundColor:'blue', borderRadius:10}}>
          <Text style={{color:'white', fontWeight:'bold'}}>Login</Text>
        </Pressable>
      </SafeAreaView>
    );
}