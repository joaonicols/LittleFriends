import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator } from '@react-navigation/drawer';

import Splash from './components/Splash';
import Login from './components/Login';
import Home from './components/Home';
// import StackNav from './navegacao/StackNav';
import DrawerNav from './navegacao/DrawerNav';
import CustomDrawer from './views/CustomDrawer';

const Drawer = createDrawerNavigator();

export default props => {
  return (
    <SafeAreaView style={styles.container}>
      <NavigationContainer>
        <DrawerNav/>
      </NavigationContainer>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
