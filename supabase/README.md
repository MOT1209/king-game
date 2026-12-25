# Database

- `migrations/` run in order in the Supabase SQL editor. All of them can be run again.
- `0005_phase2_security.sql` goes in **after** the site version that ships with it is live. The API works before and after it.
- `0006_leaderboards.sql` lets the database rank the boards. The API gives the same boards without it, only slower once there are many results.
- `rollback/` undoes 0005 and 0006. Undoing 0005 brings the old security problems back.
- `tests/run.sh` checks who may read and write what, on an empty **local** Postgres only. It never belongs on production.

Before 0005: take a backup. After it, this must return one row, `users read own profile`:

```sql
select policyname from pg_policies where tablename = 'profiles' and cmd = 'SELECT';
```

And this must return no row:

```sql
select grantee, privilege_type from information_schema.role_table_grants
where table_schema = 'public' and table_name = 'profiles'
  and grantee in ('anon', 'authenticated') and privilege_type in ('UPDATE', 'DELETE');
```
