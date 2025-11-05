import { Button } from "@/components/Button";
import { CurrencyInput } from "@/components/CurrencyInput";
import { Input } from "@/components/Input";
import { PageHeader } from "@/components/PageHeader";
import { TransactionType } from "@/components/TransactionType";
import { TransactionTypes } from "@/utils/TransactionTypes";
import { useState } from "react";
import { View } from "react-native";

export default function Target() {
  const [selectedType, setSelectedType] = useState<TransactionTypes>(
    TransactionTypes.INPUT
  );

  return (
    <View style={{ flex: 1, padding: 24 }}>
      <PageHeader
        title="Nova Transação"
        subTitle="A cada valor guardado você fica mais próximo da sua meta. Se esforce para guardar e evitar retirar."
      />

      <View style={{ marginTop: 24, gap: 24 }}>
        <TransactionType onChange={setSelectedType} selected={selectedType} />
        <CurrencyInput label="Valor" placeholder="R$ 0,00" value={0.0} />
        <Input
          label="Motivo (opcional)"
          placeholder="Ex: Investir em CDB de 110% no banco XPTO"
        />
        <Button title="Salvar transação" onPress={() => {}} />
      </View>
    </View>
  );
}
