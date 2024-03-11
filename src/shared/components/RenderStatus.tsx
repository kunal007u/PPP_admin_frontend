import { Chip } from '@mui/material';
import { OrderStatus } from '../enums/status';

export const renderOrderStatus = (status: string) => {
  let color, className, statusName: string;
  switch (status) {
    case OrderStatus.Success:
      color = 'success';
      statusName = 'Success';
      className = 'letter-space-1';
      break;
    case OrderStatus.Pending:
      color = 'warning';
      statusName = 'Pending';
      className = "letter-space-1";
      break;
  }
  return <Chip size="small" variant="filled" color={color} className={className} label={statusName} />;
};
