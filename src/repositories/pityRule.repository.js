export async function findFirst(connection) {
  const [rows] = await connection.execute(
    "SELECT id, rarity, threshold FROM pity_rules ORDER BY id LIMIT 1",
  );
  // 규칙이 없으면 undefined
  return rows[0];
}
