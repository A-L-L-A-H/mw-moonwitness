import sqlite3

conn = sqlite3.connect('.plan/.brain/taskos.sqlite')
rows = conn.execute("select urn, code, wave_id, status, attempts, metadata_json from nodes where plan_id='moonwitness-grand-plan-v2' and status in ('blocked','todo') order by urn").fetchall()
for row in rows:
    print(row)
