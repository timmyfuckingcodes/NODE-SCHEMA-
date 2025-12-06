import sequelize from "../config/sequelize";
import { DataTypes, Model, Optional } from "sequelize";


class Task extends Model {
 id!: number;
 title!: string;
 userId!: number;
 assigneeId?: number ;
 description?: string | null;
 status?: 'completed' | 'pending' | 'in-progress' | null;
}

Task.init(
    {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
        model: "User",
        key: "id",
        },
    },
    assigneeId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
        model: "User",
        key: "id",
        },
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    status: {
        type: DataTypes.ENUM('completed', 'pending', 'in-progress'),
        defaultValue: 'pending',
        allowNull: false,
    },
    },
    {
    sequelize,
    modelName: "Task",
    timestamps: true,
    tableName: "tasks",
    }
    );

    export default Task;