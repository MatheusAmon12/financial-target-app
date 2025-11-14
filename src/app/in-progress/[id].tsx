import { Button } from "@/components/Button";
import { List } from "@/components/List";
import { Loading } from "@/components/Loading";
import { PageHeader } from "@/components/PageHeader";
import { Progress } from "@/components/Progress";
import { TargetProps } from "@/components/Target";
import { Transaction, TransactionProps } from "@/components/Transaction";
import {
  TargetResponse,
  useTargetDatabase,
} from "@/database/useTargetDatabase";
import {
  TransactionResponse,
  useTransactionDatabase,
} from "@/database/useTransactionDatabase";
import { formatCurrency, formatDate } from "@/utils/formatters";
import { TransactionTypes } from "@/utils/TransactionTypes";
import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useCallback, useState } from "react";
import { Alert, View } from "react-native";

export default function Target() {
  const [isLoading, setIsLoading] = useState(false);
  const [target, setTarget] = useState<TargetResponse | null | undefined>();
  const [transactions, setTransactions] = useState<TransactionProps[]>([]);
  const { id } = useLocalSearchParams<{ id: string }>();
  const targetDatabase = useTargetDatabase();
  const transactionDatabase = useTransactionDatabase();

  const targetDetails = async (): Promise<
    TargetResponse | null | undefined
  > => {
    try {
      setIsLoading(true);

      const response = await targetDatabase.show(Number(id));

      return response;
    } catch (error) {
      Alert.alert("Erro", "Não foi possível carregar os detalhes da meta.");
      console.error("Error loading target details:", error);
    }
  };

  const targetTransactions = async (): Promise<TransactionResponse[]> => {
    try {
      setIsLoading(true);

      const response = await transactionDatabase.listByTargetId(Number(id));

      return response;
    } catch (error) {
      Alert.alert("Erro", "Não foi possível carregar as transações da meta.");
      console.error("Error loading target transactions:", error);
      return [];
    }
  };

  const removeTransaction = async (transactionId: number) => {
    try {
      setIsLoading(true);

      await transactionDatabase.remove(transactionId);
      await fetchData();

      setIsLoading(false);
    } catch (error) {
      Alert.alert("Erro", "Não foi possível remover a transação.");
      console.error("Error removing transaction:", error);
    }
  };

  const handleRemoveTransaction = async (transactionId: number) => {
    Alert.alert("Atenção", "Deseja remover esta transação?", [
      {
        text: "Cancelar",
        style: "cancel",
      },
      {
        text: "Remover",
        style: "destructive",
        onPress: async () => await removeTransaction(transactionId),
      },
    ]);
  };

  const fetchData = async () => {
    const [targetData, transactionData] = await Promise.all([
      targetDetails(),
      targetTransactions(),
    ]);

    setIsLoading(false);

    setTarget(targetData);
    setTransactions(
      transactionData.map((transaction) => ({
        id: transaction.id.toString(),
        amount: transaction.amount,
        observation: transaction.observation,
        date: formatDate(transaction.created_at),
        type:
          transaction.amount > 0
            ? TransactionTypes.INPUT
            : TransactionTypes.OUTPUT,
        value: formatCurrency(transaction.amount),
        description: transaction.observation || "",
      }))
    );
  };

  useFocusEffect(
    useCallback(() => {
      fetchData();
    }, [id])
  );

  if (isLoading) {
    return <Loading />;
  }

  return (
    <View style={{ flex: 1, padding: 24, gap: 32 }}>
      <StatusBar style="dark" />

      <PageHeader
        title={target?.name || "Meta"}
        rightButton={{
          icon: "edit",
          onPress: () => router.navigate(`/target?id=${id}`),
        }}
      />

      <Progress
        data={{
          current: formatCurrency(target?.current || 0),
          target: formatCurrency(target?.amount || 0),
          percentage: target?.percentage || 0,
        }}
      />

      <List
        title="Transações"
        data={transactions}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Transaction
            data={item}
            onRemove={() => handleRemoveTransaction(Number(item.id))}
          />
        )}
        emptyMessage="Sem transações. Toque em nova transação para guardar o seu dinheiro."
      />

      <Button
        title="Nova transação"
        onPress={() => router.navigate(`/transaction/${id}`)}
      />
    </View>
  );
}
