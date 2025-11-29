
import { Sequelize } from "sequelize";

const sequelize = new Sequelize('NITHUB-DATABASE', 'postgres', '000000', {
    host: 'localhost',
    dialect:'postgres' /* one of 'mysql' | 'postgres' | 'sqlite' | 'mariadb' | 'mssql' | 'db2' | 'snowflake' | 'oracle' */
  });

export default sequelize;
  