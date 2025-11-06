import { useSQLiteContext } from "expo-sqlite";

export type TargetCreator = {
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

export function useTargetDatabase() {
  const db = useSQLiteContext();

  async function create(data: TargetCreator) {
    const statement = await db.prepareAsync(
      "INSERT INTO targets (name, amount) VALUES ($name, $amount);"
    );

    statement.executeAsync({
      $name: data.name,
      $amount: data.amount,
    });
  }

  function listBySavedValue() {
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
        ORDER BY current DESC;
    `);
  }

  function show(id: string) {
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

  return {
    show,
    create,
    listBySavedValue,
  };
}
