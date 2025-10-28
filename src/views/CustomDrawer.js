import {
  DrawerContent,
  DrawerContentScrollView,
} from '@react-navigation/drawer';
import React from 'react';
import { StyleSheet, View, Text, Image, TouchableOpacity } from 'react-native';

export default props => {
  return (
    <View style={styles.container}>
      <DrawerContentScrollView {...props}>
        <Image source={require('../assets/logo_pet.png')} style={styles.logo} />
        <Text style={styles.titulo_logo}>Little Friends</Text>
        <Text style={styles.subtitulo_logo}>sac@little-friends.com</Text>
        <Text style={styles.telefone_logo}>+55-11-3737-3900</Text>
        <DrawerItemList {...props} />
      </DrawerContentScrollView>
      <TouchableOpacity>
        <Text>Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#07a111ff',
  },

  titulo_logo: {
    fontSize: 35,
    fontWeight: 'bold',
    color: '#ffdc5fff',
  },

  logo: {
    width: 100,
    height: 100,
    borderRadius: 60,
    borderWidth: 2,
    padding: 10,
  },

  subtitulo_logo: {
    fontSize: 20,
    color: '#fff',
  },

  telefone_logo: {
    fontSize: 20,
    color: '#fff',
  },
});
