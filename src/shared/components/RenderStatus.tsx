import { Chip } from '@mui/material';
import { RequestStatus } from '../enums/status';

export const renderRequestStatus = (statusId: string) => {
  let color, className, statusName: string;
  switch (statusId) {
    case RequestStatus.Pending:
      color = 'secondary';
      statusName = 'Pending';
      className = 'letter-space-1';
      break;
    case RequestStatus.Accepted:
      color = 'success';
      statusName = 'Accepted';
      className = "letter-space-1";
      break;
    case RequestStatus.Rejected:
      color = 'error';
      statusName = 'Rejected';
      className = "letter-space-1";
      break;
    case RequestStatus.Completed:
      color = 'info';
      statusName = 'Completed';
      className = "letter-space-1";
      break;
  }
  return <Chip size="small" variant="filled" color={color} className={className} label={statusName} />;
};
