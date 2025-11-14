import { useSQLiteContext } from "expo-sqlite";

export type TransactionCreate = {
  target_id: number;
  amount: number;
  observation?: string;
};

export type TransactionResponse = {
  id: number;
  target_id: number;
  amount: number;
  observation?: string;
  created_at: Date;
  updated_at: Date;
};

export type TransactionSummaryResponse = {
  input: number;
  output: number;
  total: number;
};

export function useTransactionDatabase() {
  const db = useSQLiteContext();

  async function create(data: TransactionCreate) {
    const target = await listByTargetId(data.target_id);
    const totalAmount = target.reduce(
      (acc, transaction) => acc + transaction.amount,
      0
    );
    const newAmount = totalAmount + data.amount;

    if (data.amount < 0 && newAmount < 0) {
      throw new Error("Insufficient funds for this transaction.");
    }

    const statement = await db.prepareAsync(`
        INSERT INTO transactions
            (target_id, amount, observation)
        VALUES
            ($target_id, $amount, $observation);
      `);

    statement.executeAsync({
      $target_id: data.target_id,
      $amount: data.amount,
      $observation: data.observation ?? null,
    });
  }

  async function remove(id: number) {
    await db.runAsync("DELETE FROM transactions WHERE id = ?", id);
  }

  function listByTargetId(id: number): Promise<TransactionResponse[]> {
    return db.getAllAsync<TransactionResponse>(
      `
        SELECT * FROM transactions
        WHERE target_id = ${id}
        ORDER BY created_at DESC;
      `
    );
  }

  function summary(): Promise<TransactionSummaryResponse[]> {
    return db.getAllAsync<TransactionSummaryResponse>(`
        SELECT 
          COALESCE(SUM(CASE WHEN amount > 0 THEN amount ELSE 0 END), 0) AS input,
          COALESCE(SUM(CASE WHEN amount < 0 THEN amount ELSE 0 END), 0) AS output,
          COALESCE(SUM(amount), 0) AS total
        FROM transactions;
      `);
  }

  return {
    create,
    remove,
    listByTargetId,
    summary,
  };
}
