import db from "#db/client";

export async function createFolder(name) {
  const sql = "INSERT INTO folders (name) VALUES ($1) RETURNING *";
  const { rows } = await db.query(sql, [name]);
  return rows[0];
}

export async function getFolders() {
  const sql = "SELECT * FROM folders ORDER BY id";
  const { rows } = await db.query(sql);
  return rows;
}

export async function getFolderById(id) {
  const sql = `
    SELECT
      folders.id,
      folders.name,
      COALESCE(
        json_agg(files ORDER BY files.id) FILTER (WHERE files.id IS NOT NULL),
        '[]'::json
      ) AS files
    FROM folders
    LEFT JOIN files ON folders.id = files.folder_id
    WHERE folders.id = $1
    GROUP BY folders.id, folders.name
  `;
  const { rows } = await db.query(sql, [id]);
  return rows[0];
}
