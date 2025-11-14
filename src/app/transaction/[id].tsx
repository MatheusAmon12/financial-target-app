import { Button } from "@/components/Button";
import { CurrencyInput } from "@/components/CurrencyInput";
import { Input } from "@/components/Input";
import { Loading } from "@/components/Loading";
import { PageHeader } from "@/components/PageHeader";
import { TransactionType } from "@/components/TransactionType";
import { useTargetDatabase } from "@/database/useTargetDatabase";
import { useTransactionDatabase } from "@/database/useTransactionDatabase";
import { TransactionTypes } from "@/utils/TransactionTypes";
import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useCallback, useState } from "react";
import { Alert, View } from "react-native";

export default function Target() {
  const [amount, setAmount] = useState<number>(0);
  const [observation, setObservation] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedType, setSelectedType] = useState<TransactionTypes>(
    TransactionTypes.INPUT
  );
  const [currentAmount, setCurrentAmount] = useState<number>(0);
  const [isCreating, setIsCreating] = useState(false);
  const transactionDatabase = useTransactionDatabase();
  const targetDatabase = useTargetDatabase();
  const { id } = useLocalSearchParams<{ id: string }>();

  const handleCreate = async () => {
    try {
      if (amount <= 0) {
        Alert.alert(
          "Atenção",
          "Preencha o valor da transação. Deve ser maior que zero."
        );
        return;
      }

      if (selectedType === TransactionTypes.OUTPUT && amount > currentAmount) {
        Alert.alert(
          "Atenção",
          "O valor da saída não pode ser maior que o valor atual."
        );
        return;
      }

      setIsCreating(true);

      await transactionDatabase.create({
        target_id: Number(id),
        amount: selectedType === TransactionTypes.OUTPUT ? amount * -1 : amount,
        observation,
      });

      Alert.alert("Sucesso", "Transação criada com sucesso.", [
        {
          text: "Ok",
          onPress: () => router.back(),
        },
      ]);

      setIsCreating(false);
    } catch (error) {
      Alert.alert("Erro", "Ocorreu um erro ao criar a transação.");
      console.error(error);
      setIsCreating(false);
    }
  };

  const fetchCurrentAmount = async () => {
    try {
      setIsLoading(true);

      const response = await targetDatabase.currentAmount(Number(id));
      setCurrentAmount(response?.[0]?.currentAmount);

      setIsLoading(false);
    } catch (error) {
      console.error("Error fetching current amount:", error);
      setIsLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchCurrentAmount();
    }, [id])
  );

  if (isLoading) {
    return <Loading />;
  }

  return (
    <View style={{ flex: 1, padding: 24 }}>
      <StatusBar style="dark" />

      <PageHeader
        title="Nova Transação"
        subTitle="A cada valor guardado você fica mais próximo da sua meta. Se esforce para guardar e evitar retirar."
      />

      <View style={{ marginTop: 24, gap: 24 }}>
        <TransactionType onChange={setSelectedType} selected={selectedType} />
        <CurrencyInput
          label="Valor"
          placeholder="R$ 0,00"
          value={amount}
          onChangeValue={(value) => setAmount(value || 0)}
        />
        <Input
          label="Motivo (opcional)"
          placeholder="Ex: Investir em CDB de 110% no banco XPTO"
          value={observation}
          onChangeText={setObservation}
        />
        <Button
          title="Salvar transação"
          isProcessing={isCreating}
          onPress={handleCreate}
        />
      </View>
    </View>
  );
}
