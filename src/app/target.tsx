import { Button } from "@/components/Button";
import { CurrencyInput } from "@/components/CurrencyInput";
import { Input } from "@/components/Input";
import { PageHeader } from "@/components/PageHeader";
import { router } from "expo-router";
import { View } from "react-native";

export default function Target() {
  return (
    <View style={{ flex: 1, padding: 24 }}>
      <PageHeader
        title="Meta"
        subTitle="Economize para alcançar sua meta financeira."
      />

      <View style={{ marginTop: 32, gap: 24 }}>
        <Input label="Nome da Meta" placeholder="Ex: iPhone 14 Pro" />
        <CurrencyInput
          label="Valor da Meta"
          placeholder="Ex: R$ 5.000,00"
          value={13758.39}
        />
        <Button title="Salvar" onPress={() => router.back()} />
      </View>
    </View>
  );
}
