import { useSQLiteContext } from "expo-sqlite";

export type TargetCreate = {
  name: string;
  amount: number;
};

export type TargetResponse = {
  id: number;
  name: string;
  amount: number;
  current: number;
  percentage: number;
  created_at: Date;
  updated_at: Date;
};

export type TargetUpdate = TargetCreate & {
  id: number;
};

export function useTargetDatabase() {
  const db = useSQLiteContext();

  async function create(data: TargetCreate) {
    const statement = await db.prepareAsync(
      "INSERT INTO targets (name, amount) VALUES ($name, $amount);"
    );

    statement.executeAsync({
      $name: data.name,
      $amount: data.amount,
    });
  }

  async function update(data: TargetUpdate) {
    const statement = await db.prepareAsync(`
        UPDATE targets SET
        name = $name,
        amount = $amount,
        updated_at = CURRENT_TIMESTAMP
        WHERE id = $id;
      `);

    statement.executeAsync({
      $name: data.name,
      $amount: data.amount,
      $id: data.id,
    });
  }

  async function deleteTarget(id: number) {
    await db.runAsync("DELETE FROM targets WHERE id = ?", id);
  }

  function listByClosestTarget() {
    return db.getAllAsync<TargetResponse>(`
        SELECT 
            targets.id,
            targets.name, 
            targets.amount,
            COALESCE(SUM(transactions.amount), 0) AS current,
            COALESCE((SUM(transactions.amount) / targets.amount) * 100, 0) AS percentage,
            targets.created_at,
            targets.updated_at
        FROM targets    
        LEFT JOIN transactions ON targets.id = transactions.target_id
        GROUP BY targets.id, targets.name, targets.amount
        ORDER BY percentage DESC;
    `);
  }

  function show(id: number) {
    return db.getFirstAsync<TargetResponse>(`
        SELECT 
            targets.id,
            targets.name, 
            targets.amount,
            COALESCE(SUM(transactions.amount), 0) AS current,
            COALESCE((SUM(transactions.amount) / targets.amount) * 100, 0) AS percentage,
            targets.created_at,
            targets.updated_at
        FROM targets    
        LEFT JOIN transactions ON targets.id = transactions.target_id
        WHERE targets.id = ${id}
    `);
  }

  function currentAmount(id: number) {
    return db.getAllAsync<{ currentAmount: number }>(`
        SELECT COALESCE(SUM(amount), 0) AS currentAmount 
        FROM transactions
        WHERE target_id = ${id}
      `);
  }

  return {
    show,
    create,
    update,
    deleteTarget,
    listByClosestTarget,
    currentAmount,
  };
}
