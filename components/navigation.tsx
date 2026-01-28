import * as React from "react";
import { Appbar } from "react-native-paper";
import { NativeStackHeaderProps } from "@react-navigation/native-stack";

const Navigation = ({ navigation, back }: NativeStackHeaderProps) => {
  return (
    <Appbar.Header style={{ backgroundColor: "green" }}>
      {back ? (
        <Appbar.BackAction color="white" onPress={navigation.goBack} />
      ) : (
        <Appbar.Action
          icon="arrow-right"
          color="white"
          onPress={() =>
          navigation.navigate("Second", { message: "Hello second from Home!" })
          }
        />
      )}
      <Appbar.Content title="Viikko 3" titleStyle={{ color: "white" }} />
    </Appbar.Header>
  );
};

export default Navigation;