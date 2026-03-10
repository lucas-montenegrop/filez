// Build the query for GET /files.
// Make sure GET /files includes folder_name.
// Build the query for GET /folders.
// Build the query for GET /folders/:id.
// In GET /folders/:id, return 404 if the folder doesn’t exist.
// In GET /folders/:id, include a files array on the returned folder.

import db from "#db/client";


export async function getFiles(name, size, folderId) {
  const sql = `
  INSERT INTO files
  (name, size, folder_id)
VALUES
($1, $2, $3)
RETURNING*
  `;
  const { 
    rows: [files],
 } = await db.query(sql, [name, size, folderId]);
  return files;
}


export async function getFilesIncludingFolderName() {
  const sql = `
  SELECT 
files.*,
folders.name AS folder_name
FROM
files
JOIN folders ON folders.id = files.folder_id
`;

 const { rows: files } = await db.query(sql);
  return files;
}


