import { HomeHeader } from "@/components/Home";
import { List } from "@/components/List";
import { Separator } from "@/components/Separator";
import { Target } from "@/components/Target";
import { colors } from "@/theme";
import { View } from "react-native";

const summary = {
  total: "R$ 2.680,00",
  input: { label: "Entradas", value: "R$ 5.000,00" },
  output: { label: "Saídas", value: "R$ 2.320,00" },
};

const targets = [
  {
    id: "1",
    name: "Apple Watch",
    percentage: "50%",
    current: "R$ 600,00",
    target: "R$ 1.200,00",
  },
  {
    id: "2",
    name: "Cardeira ergonômica",
    percentage: "75%",
    current: "R$ 600,00",
    target: "R$ 900,00",
  },
  {
    id: "3",
    name: "Memória RAM 16GB",
    percentage: "25%",
    current: "R$ 50,00",
    target: "R$ 150,00",
  },
];

export default function Index() {
  return (
    <View style={{ flex: 1 }}>
      <HomeHeader data={summary} />

      <List
        title="Metas"
        emptyMessage="Nenhuma meta encontrada. Crie uma nova meta para começar"
        data={targets}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Target data={item} />}
        ItemSeparatorComponent={() => <Separator color={colors.gray[200]} />}
        containerStyle={{ paddingHorizontal: 24 }}
      />
    </View>
  );
}
