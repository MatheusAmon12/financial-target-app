import { fontFamily } from "@/theme/fontFamily";
import { router } from "expo-router";
import { Button, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center", gap: 16 }}>
      <Text style={{fontFamily: fontFamily.bold, fontSize: 24 }}>Welcome to Target App</Text>
      <Button title="Nova Meta" onPress={() => router.navigate("/target")} />
      <Button
        title="Transação"
        onPress={() => router.navigate("/transaction/1")}
      />
      <Button
        title="Progresso"
        onPress={() => router.navigate("/in-progress/1")}
      />
    </View>
  );
}
