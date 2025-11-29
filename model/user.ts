import { Sequelize, DataTypes, Model } from 'sequelize';
import sequelize from '../config/sequelize';

 class User extends Model {
    id!: number;
    firstName!: string;
    lastName!: string;

    
}


User.init(
  {
    // Model attributes are defined here
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false,
    },
    firstName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    lastName: {
      type: DataTypes.STRING,
      // allowNull defaults to true
    },
  },
  {
    // Other model options go here
    sequelize, // We need to pass the connection instance
    modelName: 'User', // We need to choose the model name
    timestamps: true,
    tableName: 'users',
  },
);

// the defined model is the class itself
export default User;
console.log(User === sequelize.models.User); // true