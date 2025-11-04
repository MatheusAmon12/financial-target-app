import { router, useLocalSearchParams } from "expo-router";
import { Button, Text, View } from "react-native";

export default function Target() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Transaction ID: {id}</Text>
      <Button title="Voltar" onPress={() => router.back()} />
    </View>
  );
}
