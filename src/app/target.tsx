import { Button } from "@/components/Button";
import { CurrencyInput } from "@/components/CurrencyInput";
import { Input } from "@/components/Input";
import { PageHeader } from "@/components/PageHeader";
import { useTargetDatabase } from "@/database/useTargetDatabase";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Alert, View } from "react-native";

export default function Target() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const [isProcessing, setIsProcessing] = useState(false);
  const [name, setName] = useState("");
  const [amount, setAmount] = useState<number | null>(0);
  const targetDatabase = useTargetDatabase();

  const handleSave = () => {
    setIsProcessing(true);

    if (id) {
      return;
    } else {
      create();
    }
  };

  const create = async () => {
    try {
      if (!name.trim() || !amount || amount <= 0) {
        return Alert.alert(
          "Atenção",
          "Por favor, preencha todos os campos corretamente."
        );
      }

      await targetDatabase.create({
        amount,
        name,
      });

      setIsProcessing(false);
      
      Alert.alert("Nova Meta", "Meta criada com sucesso!", [
        {
          text: "Ok",
          onPress: () => {
            router.back();
          },
        },
      ]);
    } catch (error) {
      Alert.alert("Erro", "Não foi possível criar a meta.");
      console.error(error);
      setIsProcessing(false);
    }
  };

  return (
    <View style={{ flex: 1, padding: 24 }}>
      <PageHeader
        title="Meta"
        subTitle="Economize para alcançar sua meta financeira."
      />

      <View style={{ marginTop: 32, gap: 24 }}>
        <Input
          label="Nome da Meta"
          placeholder="Ex: iPhone 14 Pro"
          value={name}
          onChangeText={setName}
        />
        <CurrencyInput
          label="Valor da Meta"
          placeholder="Ex: R$ 5.000,00"
          onChangeValue={setAmount}
          value={amount}
        />
        <Button
          title="Salvar"
          isProcessing={isProcessing}
          onPress={handleSave}
        />
      </View>
    </View>
  );
}
