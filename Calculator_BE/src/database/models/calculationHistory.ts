import { Model, DataTypes, Optional } from 'sequelize';
import { sequelize } from '../config/sequelize';
import { ICalculationHistoryAttributes } from '../../types/calculator';

interface CalculationHistoryCreationAttributes extends Optional<ICalculationHistoryAttributes, 'id'> {}

export class CalculationHistory
  extends Model<ICalculationHistoryAttributes, CalculationHistoryCreationAttributes>
  implements ICalculationHistoryAttributes
{
  public id!: number;
  public operation!: string;
  public input!: string;
  public result!: number;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

CalculationHistory.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false,
    },
    operation: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    input: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    result: {
      type: DataTypes.DOUBLE,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'calculation_history',
    timestamps: false, // Set to true if you want `createdAt` and `updatedAt` columns automatically managed
  }
);
