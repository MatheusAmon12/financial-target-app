import { Button } from "@/components/Button";
import { HomeHeader, HomeHeaderProps } from "@/components/Home";
import { List } from "@/components/List";
import { Loading } from "@/components/Loading";
import { Separator } from "@/components/Separator";
import { Target, TargetProps } from "@/components/Target";
import {
  TargetResponse,
  useTargetDatabase,
} from "@/database/useTargetDatabase";
import { useTransactionDatabase } from "@/database/useTransactionDatabase";
import { colors } from "@/theme";
import { formatCurrency, formatPercentage } from "@/utils/formatters";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Alert, StatusBar, View } from "react-native";

export default function Index() {
  const [targets, setTargets] = useState<TargetProps[]>([]);
  const [summaryData, setSummaryData] = useState<HomeHeaderProps>({
    total: formatCurrency(0),
    input: { label: "Entradas", value: formatCurrency(0) },
    output: { label: "Saídas", value: formatCurrency(0) },
  });
  const [isLoading, setIsLoading] = useState(false);

  const targetDatabase = useTargetDatabase();
  const transactionDatabase = useTransactionDatabase();

  const loadTargets = async (): Promise<TargetProps[] | undefined> => {
    try {
      const response = await targetDatabase.listByClosestTarget();

      return response.map((item: TargetResponse) => ({
        id: String(item.id),
        name: item.name,
        percentage: formatPercentage(item.percentage),
        current: item.current,
        target: item.amount,
      }));
    } catch (error) {
      Alert.alert("Erro", "Não foi possível carregar as metas.");
      console.error("Error loading targets:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getSummary = async (): Promise<HomeHeaderProps | undefined> => {
    try {
      const response = await transactionDatabase.summary();

      return {
        total: formatCurrency(response[0].total),
        input: {
          label: "Entradas",
          value: formatCurrency(response[0].input),
        },
        output: {
          label: "Saídas",
          value: formatCurrency(Math.abs(response[0].output)),
        },
      };
    } catch (error) {
      console.error("Error fetching summary:", error);
    }
  };

  const fetchData = async () => {
    setIsLoading(true);
    const targetsData = loadTargets();
    const summaryData = getSummary();

    const [targets, summary] = await Promise.all([targetsData, summaryData]);

    setIsLoading(false);

    if (targets) {
      setTargets(targets);
    }

    if (summary) {
      setSummaryData(summary);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchData();
    }, [])
  );

  if (isLoading) {
    return <Loading />;
  }

  return (
    <View style={{ flex: 1 }}>
      <StatusBar barStyle="light-content" />
      <HomeHeader data={summaryData} />

      <List
        title="Metas"
        emptyMessage="Nenhuma meta encontrada. Crie uma nova meta para começar"
        data={targets}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Target
            data={item}
            onPress={() => router.navigate(`/in-progress/${item.id}`)}
            showConcludedBadge={item.current >= item.target}
          />
        )}
        ItemSeparatorComponent={() => <Separator color={colors.gray[200]} />}
        containerStyle={{ paddingHorizontal: 24 }}
      />

      <View style={{ padding: 24, paddingBottom: 32 }}>
        <Button title="Nova Meta" onPress={() => router.navigate("/target")} />
      </View>
    </View>
  );
}
