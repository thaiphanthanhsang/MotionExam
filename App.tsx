
import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import Login from './Login';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Home from './Home';
import { getAuth, onAuthStateChanged } from '@react-native-firebase/auth';
import { User } from '@react-native-firebase/app/dist/module/internal/web/firebaseAuth';



export default function App() {

  const [initializing, setInitializing] = useState(true);
  const [user, setUser] = useState<User|null>(null);
  function handleAuthStateChanged(nextUser:User) {
    setUser(nextUser);
    if (initializing) {
      setInitializing(false);
    }
  }
  useEffect(() => {
    const subscriber = onAuthStateChanged(getAuth(), handleAuthStateChanged);
    return subscriber; // unsubscribe on unmount
  }, []);

  if (initializing) return null;
  if (!user) {
    return (
      <View>
        <Login/>
      </View>
    );
  }
  return (
    <SafeAreaProvider>
      <Home user={user}/>
    </SafeAreaProvider>
  );
}


