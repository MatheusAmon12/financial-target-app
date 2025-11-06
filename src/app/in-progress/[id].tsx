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
import { formatCurrency } from "@/utils/formatters";
import { TransactionTypes } from "@/utils/TransactionTypes";
import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import { useCallback, useState } from "react";
import { Alert, View } from "react-native";

const transactions: TransactionProps[] = [
  {
    id: "1",
    value: "R$ 20,00",
    date: "12/04/2025",
    description: "CDB de 110% do CDI",
    type: TransactionTypes.OUTPUT,
  },
  {
    id: "2",
    value: "R$ 300,00",
    date: "20/04/2025",
    type: TransactionTypes.INPUT,
  },
];

export default function Target() {
  const [isLoading, setIsLoading] = useState(false);
  const [target, setTarget] = useState<TargetResponse | null | undefined>();
  const { id } = useLocalSearchParams<{ id: string }>();
  const targetDatabase = useTargetDatabase();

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

  const fetchData = async () => {
    const [targetData] = await Promise.all([targetDetails()]);

    setIsLoading(false);

    setTarget(targetData);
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
          <Transaction data={item} onRemove={() => {}} />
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
