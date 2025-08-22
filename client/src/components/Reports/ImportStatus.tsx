import { CheckCircle, Clock, FileText } from 'lucide-react';

const importStatuses = [
  {
    filename: 'Flight Schedule - Weekly.xlsx',
    status: 'success',
    message: 'Imported Successfully',
    time: '2 mins ago'
  },
  {
    filename: 'Aircraft Types Config.csv',
    status: 'success',
    message: 'Imported Successfully',
    time: '15 mins ago'
  },
  {
    filename: 'Staff Schedule.xlsm',
    status: 'processing',
    message: 'Processing...',
    time: 'Just now'
  }
];

export default function ImportStatus() {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="text-green-500" size={20} />;
      case 'processing':
        return <Clock className="text-yellow-500" size={20} />;
      default:
        return <FileText className="text-gray-500" size={20} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'border-green-200 bg-green-50';
      case 'processing':
        return 'border-yellow-200 bg-yellow-50';
      default:
        return 'border-gray-200 bg-gray-50';
    }
  };

  const getMessageColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'text-green-600';
      case 'processing':
        return 'text-yellow-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="bg-white rounded-xl p-4 shadow-lg" data-testid="import-status">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Document Import Status</h3>
      <div className="space-y-3">
        {importStatuses.map((item, index) => (
          <div
            key={index}
            className={`flex items-center justify-between p-3 rounded-lg border ${getStatusColor(item.status)}`}
            data-testid={`import-item-${index}`}
          >
            <div className="flex items-center space-x-3">
              {getStatusIcon(item.status)}
              <span className="text-gray-800 font-medium">{item.filename}</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className={`text-sm ${getMessageColor(item.status)}`}>{item.message}</span>
              <span className="text-sm text-gray-500">{item.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
