-- Canonical disposable database for MoonWitness Postgres integration tests.
-- Executed by the postgres:16-alpine entrypoint only when the data volume is new.
CREATE DATABASE moonwitness_test;
