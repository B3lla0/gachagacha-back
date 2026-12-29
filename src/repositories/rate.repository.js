export async function findAll(connection) {
  const [rows] = await connection.execute(
    "SELECT rarity, rate_bp FROM pull_rates ORDER BY sort_order",
  );
  return rows;
}
