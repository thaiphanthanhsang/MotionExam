
import { User } from "@react-native-firebase/app/dist/module/internal/web/firebaseAuth";
import { getAuth, signOut } from "@react-native-firebase/auth";
import { addDoc, collection, deleteDoc, doc, getFirestore, onSnapshot, updateDoc } from "@react-native-firebase/firestore";
import axios from "axios";
import { useEffect, useState } from "react";
import { Alert, Button, FlatList, Image, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function Home({ user }: { user: User }) {
    function handleLogout() {
        signOut(getAuth()).then(() => console.log('User signed out!'));
    }

    const [products, setProducts] = useState<any[]>([]);

  // docs: "Read Data" > "Realtime changes" (khối useEffect)
  useEffect(() => {
    const subscriber = onSnapshot(
      collection(getFirestore(), 'products'),
      querySnapshot => {
        setProducts(querySnapshot.docs);
      },
      error => {
        console.error('User listener failed:', error.message);
      },
    );
    // Stop listening for updates when no longer required
    return () => subscriber();
  }, []);

    function importProduct() {
        axios.get('https://files.eiu.io.vn/products_exam_1000.json').then(response => {
            const list = response.data;
            for (var p of list) {
                addDoc(collection(getFirestore(), 'Users'), {
                id: p.id,
                name: p.name,
                category: p.category,
                price: p.price,
                stock: p.stock,
                image: p.image
                }).then(() => {
                console.log('Product added!');
            });
            }
        })
    }
    const db = getFirestore();

    const [editingId, setEditingId] = useState('');
    const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [img, setImg] = useState('');
  const [stock, setStock] = useState('');

  function handleEdit() {
    updateDoc(doc(collection(db, 'products'), editingId), {
      name: name,
      price: Number(price),
      category: category,
    image: img,
      stock:stock,
    }).then(() => {
      console.log('User updated!');
      setEditingId('');
      setName('');
      setPrice('');
      setCategory('');
        setImg('');
        setStock('');
    });
  }
     function handleSelect(item: any) {
    setEditingId(item.id);
    setName(item.data().name);
    setPrice(String(item.data().price));
    setCategory(item.data().category);
    setImg(item.data().image);
  }

  function handleDelete(id: string) {
    Alert.alert('Delete product', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'OK',
        onPress: () => {
          const userDocRef = doc(getFirestore(), 'products', id);
          deleteDoc(userDocRef).then(() => {
            console.log('Product deleted!');
          });
        },
      },
    ]);
  }
    return (
        <SafeAreaView
            style={{
            flex: 1,
            padding: 20,
            margin: 10,}}>
            <Text>{user.uid}</Text>
            <Pressable onPress={handleLogout}
                style={{backgroundColor:'blue', borderWidth:1, width:70, alignItems:'center', marginTop:10 }}
            >
                <Text style={{color:'white', fontWeight:'bold'}}>Logout</Text>
            </Pressable>

             <Pressable onPress={importProduct}
                style={{backgroundColor:'blue', borderWidth:1, width:80, alignItems:'center', marginTop:10 }}
            >
                <Text style={{color:'white', fontWeight:'bold'}}>Fetch Json</Text>
            </Pressable>

             <FlatList
        data={products}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Image
              source={{ uri: item.data().image }}
              style={{ width: 30, height: 30 }}
            />
            <View>
              <Text>
                {item.data().name}
                    </Text>
            <Text> {item.data().category}</Text>
            <Text>
                {item.data().price} - ${item.data().stock}
              </Text>
              
            </View>
            <View style={{ flexDirection: 'row', gap: 5 }}>
              <View>
                <Button title="Edit" onPress={() => handleSelect(item)} />
              </View>
              <View>
                <Button title="Delete" onPress={() => handleDelete(item.id)} />
              </View>
            </View>
          </View>
        )}
      />
        </SafeAreaView>
    )
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    margin: 10,
  },
  row: {
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
  },
  title: {
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 20,
    marginBottom: 10,
  },
  input: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 10,
  },

  btn: {
    borderRadius: 10,
    padding: 10,
    backgroundColor: 'blue',
    margin: 10,
    alignItems: 'center',
  },
  btnTitle: {
    color: 'white',
    fontWeight: '900',
  },
});