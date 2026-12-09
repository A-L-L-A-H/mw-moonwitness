import { Database } from 'bun:sqlite';
const db = new Database('.plan/.brain/taskos.sqlite');
console.log(
  db.prepare("select name from sqlite_master where type='table' and name like '%lease%'").all()
);
try {
  console.log(db.prepare('select task_urn,session_id from leases').all());
} catch (error) {
  console.log(String(error));
}
