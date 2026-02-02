import { FlatList, StyleSheet, Text, View ,Image} from 'react-native'
import React, { useEffect, useState } from 'react'
import yelp from "../api/yelp";
import AntDesign from '@expo/vector-icons/AntDesign';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
export default function ResultShowScreen({route}) {

  const [result,setResult] = useState(null);
  const id = route.params.id;

  const getResult = async(id) => {
    const response = await yelp.get(`/${id}`);
     setResult(response.data);};

  useEffect(()=>{
    getResult(id);
  },[]);
  if(!result){return null} 

    console.log(result.image_url);

  return (
    <View>
      <Text style={styles.name}>{result.name}</Text>
      <Text style={styles.phone}>{result.phone}</Text>
      {
        result.is_closed ? ( <AntDesign style={styles.icon} name="closecircleo" size={24} color="black" /> ) : ( <MaterialCommunityIcons style={styles.icon} name="food" size={24} color="black" /> )
      }
      
      <FlatList
        data={[result.image_url]}
        renderItem={({ item }) => {
      return (
          <Image
            style={styles.image}
            source={{ uri: item }}
          />
    );
  }}
/>

    </View>
  )
}

const styles = StyleSheet.create({
  name:{
    fontWeight:"bold",
    textAlign:"center",
    fontSize:25,
    marginTop:10,
    marginVertical:10,

  },
  phone:{
    textAlign:"center",
    fontWeight:"bold",
    marginTop:10,
    fontSize:15,

  },
  image:{
    alignSelf:"center",
    width: 300, 
    height: 200,
    marginTop:15,
    borderRadius:20,
  },
  icon:{
    alignSelf:"center",
    marginTop:25,
    fontSize:35,
  }
})