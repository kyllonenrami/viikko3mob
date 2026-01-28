import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useLayoutEffect } from 'react';
import { RootStackParamList } from '../App';

type SecondProps = NativeStackScreenProps<RootStackParamList, 'Second'>;


export default function Second({ navigation, route }: SecondProps) {
useLayoutEffect(() => {
    navigation.setOptions({
      headerStyle: { backgroundColor: 'green' },
      headerTitleStyle: { color: 'white' },
      headerTintColor: 'white',

    });

}, []);

  return (
    <View style={styles.container}>
      <Text>Second</Text>
      <Text>{route.params.message}</Text>
      <StatusBar style="auto" />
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
});
