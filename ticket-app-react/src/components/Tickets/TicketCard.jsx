import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTickets } from '../../hooks/useTickets';
import { Edit, Trash2, MoreVertical, Calendar, User } from 'lucide-react';

const TicketCard = ({ ticket }) => {
  const { deleteTicket } = useTickets();
  const [showActions, setShowActions] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this ticket?')) {
      setIsDeleting(true);
      try {
        await deleteTicket(ticket.id);
      } catch (error) {
        console.error('Failed to delete ticket:', error);
      } finally {
        setIsDeleting(false);
      }
    }
  };

  const getStatusBadge = (status) => {
    const statusClasses = {
      open: 'status-badge status-open',
      in_progress: 'status-badge status-in-progress',
      closed: 'status-badge status-closed'
    };
    return statusClasses[status] || 'status-badge status-closed';
  };

  const getPriorityColor = (priority) => {
    const priorityColors = {
      high: 'text-red-600',
      medium: 'text-yellow-600',
      low: 'text-green-600'
    };
    return priorityColors[priority] || 'text-gray-600';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="card hover:shadow-lg transition-shadow duration-300 relative">
      {/* Actions Menu */}
      <div className="absolute top-4 right-4">
        <button
          onClick={() => setShowActions(!showActions)}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <MoreVertical className="w-4 h-4 text-gray-500" />
        </button>
        
        {showActions && (
          <div className="absolute right-0 top-10 bg-white border border-gray-200 rounded-lg shadow-lg z-10 min-w-[120px]">
            <Link
              to={`/tickets/${ticket.id}/edit`}
              className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <Edit className="w-4 h-4" />
              <span>Edit</span>
            </Link>
            <button
              onClick={handleDelete}
              disabled={isDeleting}
              className="flex items-center space-x-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors w-full text-left disabled:opacity-50"
            >
              <Trash2 className="w-4 h-4" />
              <span>{isDeleting ? 'Deleting...' : 'Delete'}</span>
            </button>
          </div>
        )}
      </div>

      {/* Ticket Content */}
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="font-semibold text-lg text-black mb-2 line-clamp-2">
              {ticket.title}
            </h3>
            <p className="text-gray-600 text-sm line-clamp-3">
              {ticket.description || 'No description provided'}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <span className={getStatusBadge(ticket.status)}>
              {ticket.status.replace('_', ' ').toUpperCase()}
            </span>
            {ticket.priority && (
              <span className={`text-sm font-medium ${getPriorityColor(ticket.priority)}`}>
                {ticket.priority.toUpperCase()}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center space-x-1">
            <Calendar className="w-3 h-3" />
            <span>Created {formatDate(ticket.createdAt)}</span>
          </div>
          {ticket.updatedAt !== ticket.createdAt && (
            <div className="flex items-center space-x-1">
              <span>Updated {formatDate(ticket.updatedAt)}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TicketCard;
