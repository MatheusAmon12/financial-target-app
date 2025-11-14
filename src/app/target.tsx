import { Button } from "@/components/Button";
import { CurrencyInput } from "@/components/CurrencyInput";
import { Input } from "@/components/Input";
import { PageHeader } from "@/components/PageHeader";
import { useTargetDatabase } from "@/database/useTargetDatabase";
import { router, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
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
      update();
    } else {
      create();
    }
  };

  const handleRemove = () => {
    if (!id) {
      return;
    }

    Alert.alert("Remover Meta", "Tem certeza que deseja remover esta meta?", [
      {
        text: "Cancelar",
        style: "cancel",
      },
      {
        text: "Remover",
        style: "destructive",
        onPress: () => deleteTarget(),
      },
    ]);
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

  const update = async () => {
    try {
      if (!name.trim() || !amount || amount <= 0) {
        return Alert.alert(
          "Atenção",
          "Por favor, preencha todos os campos corretamente."
        );
      }

      await targetDatabase.update({
        id: Number(id),
        amount,
        name,
      });

      setIsProcessing(false);

      Alert.alert("Meta Atualizada", "Meta atualizada com sucesso!", [
        {
          text: "Ok",
          onPress: () => {
            router.back();
          },
        },
      ]);
    } catch (error) {
      Alert.alert("Erro", "Não foi possível atualizar a meta.");
      console.error(error);
      setIsProcessing(false);
    }
  };

  const deleteTarget = async () => {
    try {
      setIsProcessing(true);

      await targetDatabase.deleteTarget(Number(id));

      setIsProcessing(false);

      Alert.alert("Meta Removida", "Meta removida com sucesso!", [
        {
          text: "Ok",
          onPress: () => {
            router.replace("/");
          },
        },
      ]);
    } catch (error) {
      Alert.alert("Erro", "Não foi possível deletar a meta.");
      console.error(error);
      setIsProcessing(false);
    }
  };

  const targetDetails = async (id: number) => {
    try {
      const response = await targetDatabase.show(id);

      if (response) {
        setName(response.name);
        setAmount(response.amount);
      }

      setIsProcessing(false);
    } catch (error) {
      Alert.alert("Erro", "Não foi possível carregar os detalhes da meta.");
      console.error(error);
      setIsProcessing(false);
    }
  };

  useEffect(() => {
    if (id) {
      targetDetails(Number(id));
    }
  }, [id]);

  return (
    <View style={{ flex: 1, padding: 24 }}>
      <StatusBar style="dark" />

      <PageHeader
        title="Meta"
        subTitle="Economize para alcançar sua meta financeira."
        rightButton={
          id
            ? {
                icon: "delete",
                onPress: () => handleRemove(),
              }
            : undefined
        }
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
