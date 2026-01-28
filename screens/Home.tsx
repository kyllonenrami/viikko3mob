import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { useLayoutEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { RootStackParamList } from '../App';

type HomeProps = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function Home({ navigation }: HomeProps) {

useLayoutEffect(() => {
    navigation.setOptions({
      headerStyle: { backgroundColor: 'green' },
      headerTitleStyle: { color: 'white' },
      headerRight: () => (
        <Ionicons
            name= "arrow-forward"
            size={24}
            color="#fff"
            style={{ marginLeft: 0, padding: 0 }}
            onPress={() => navigation.navigate("Second", { message: "Hello from Home!" })}

            />
      )
    });

}, []);

  return (
    <View style={styles.container}>
      <Text>Home</Text>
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
