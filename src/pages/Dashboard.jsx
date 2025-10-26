import { Link } from 'react-router-dom';
import { useTickets } from '../hooks/useTickets';
import { useAuth } from '../hooks/useAuth';
import StatsCard from '../components/Dashboard/StatsCard';
import { Ticket, Clock, CheckCircle, AlertCircle, Plus } from 'lucide-react';

const Dashboard = () => {
  const { getTicketStats, tickets } = useTickets();
  const { user } = useAuth();
  const stats = getTicketStats();

  // Get recent tickets (last 3, sorted by updatedAt)
  const recentTickets = tickets
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    .slice(0, 3);

  const formatTimeAgo = (dateString) => {
    const now = new Date();
    const date = new Date(dateString);
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
    return date.toLocaleDateString();
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'open': return 'bg-green-500';
      case 'in_progress': return 'bg-yellow-500';
      case 'closed': return 'bg-gray-400';
      default: return 'bg-gray-400';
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

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container-custom py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-black mb-2">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-gray-600">
            Here's an overview of your ticket management system.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Total Tickets"
            value={stats.total}
            icon={Ticket}
            color="black"
          />
          <StatsCard
            title="Open Tickets"
            value={stats.open}
            icon={AlertCircle}
            color="green"
            change= ""
            changeType="up"
          />
          <StatsCard
            title="In Progress"
            value={stats.inProgress}
            icon={Clock}
            color="amber"
            change= ""
            changeType="up"
          />
          <StatsCard
            title="Closed Tickets"
            value={stats.closed}
            icon={CheckCircle}
            color="gray"
              change= ""
            changeType="up"
          />
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Activity */}
          <div className="card">
            <h3 className="text-lg font-semibold text-black mb-4">Recent Activity</h3>
            <div className="space-y-4">
              {recentTickets.length > 0 ? (
                recentTickets.map((ticket) => (
                  <div key={ticket.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <div className={`w-2 h-2 rounded-full ${getStatusColor(ticket.status)}`}></div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{ticket.title}</p>
                      <p className="text-xs text-gray-500">
                        {ticket.updatedAt !== ticket.createdAt ? 'Updated' : 'Created'} {formatTimeAgo(ticket.updatedAt)}
                      </p>
                    </div>
                    <span className={getStatusBadge(ticket.status)}>
                      {ticket.status.replace('_', ' ').toUpperCase()}
                    </span>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500 text-sm">No recent activity</p>
                  <p className="text-gray-400 text-xs mt-1">Create your first ticket to get started</p>
                </div>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card">
            <h3 className="text-lg font-semibold text-black mb-4">Quick Actions</h3>
            <div className="space-y-4">
              <Link 
                to="/tickets" 
                className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center">
                  <Ticket className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-black">Manage Tickets</p>
                  <p className="text-sm text-gray-600">View and manage all tickets</p>
                </div>
              </Link>
              
              <Link 
                to="/tickets/new" 
                className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center">
                  <Plus className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-black">Create New Ticket</p>
                  <p className="text-sm text-gray-600">Add a new ticket to the system</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
