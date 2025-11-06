import { Button } from "@/components/Button";
import { HomeHeader } from "@/components/Home";
import { List } from "@/components/List";
import { Loading } from "@/components/Loading";
import { Separator } from "@/components/Separator";
import { Target, TargetProps } from "@/components/Target";
import {
  TargetResponse,
  useTargetDatabase,
} from "@/database/useTargetDatabase";
import { colors } from "@/theme";
import { formatCurrency, formatPercentage } from "@/utils/formatters";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Alert, StatusBar, View } from "react-native";

const summary = {
  total: "R$ 2.680,00",
  input: { label: "Entradas", value: "R$ 5.000,00" },
  output: { label: "Saídas", value: "R$ 2.320,00" },
};

export default function Index() {
  const [targets, setTargets] = useState<TargetProps[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const targetDatabase = useTargetDatabase();

  const loadTargets = async (): Promise<TargetProps[] | undefined> => {
    try {
      setIsLoading(true);
      const response = await targetDatabase.listBySavedValue();

      setIsLoading(false);
      return response.map((item: TargetResponse) => ({
        id: String(item.id),
        name: item.name,
        percentage: formatPercentage(item.percentage),
        current: formatCurrency(item.current),
        target: formatCurrency(item.amount),
      }));
    } catch (error) {
      Alert.alert("Erro", "Não foi possível carregar as metas.");
      console.error("Error loading targets:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchData = async () => {
    const targetsData = await loadTargets();

    const [targets] = await Promise.all([targetsData]);

    if (targets) {
      setTargets(targets);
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
      <HomeHeader data={summary} />

      <List
        title="Metas"
        emptyMessage="Nenhuma meta encontrada. Crie uma nova meta para começar"
        data={targets}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Target
            data={item}
            onPress={() => router.navigate(`/in-progress/${item.id}`)}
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
