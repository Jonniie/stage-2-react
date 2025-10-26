import { useState, useEffect } from 'react';
import { TicketContext } from './TicketContext';
import { useAuth } from '../hooks/useAuth';
import { createError, ERROR_TYPES, ERROR_MESSAGES } from '../utils/errorHandler';

export const TicketProvider = ({ children }) => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { user } = useAuth();

  // Helper function to get user-specific storage key
  const getTicketsStorageKey = () => {
    return 'ticketapp_tickets';
  };

  // Load tickets from localStorage on mount
  useEffect(() => {
    if (!user) {
      setTickets([]);
      return;
    }

    const storageKey = getTicketsStorageKey();
    const savedTickets = localStorage.getItem(storageKey);
    if (savedTickets) {
      try {
        setTickets(JSON.parse(savedTickets));
      } catch (error) {
        console.error('Error loading tickets:', error);
        setTickets([]);
      }
    } 
  }, [user]);

  // Save tickets to localStorage whenever tickets change
  useEffect(() => {
    if (user && tickets.length > 0) {
      const storageKey = getTicketsStorageKey();
      localStorage.setItem(storageKey, JSON.stringify(tickets));
    }
  }, [tickets, user]);

  const createTicket = async (ticketData) => {
    setLoading(true);
    setError(null);
    
    try {
      // Validate required fields
      if (!ticketData.title || !ticketData.title.trim()) {
        throw createError(ERROR_TYPES.VALIDATION, ERROR_MESSAGES.TITLE_REQUIRED);
      }
      
      if (!ticketData.status || !['open', 'in_progress', 'closed'].includes(ticketData.status)) {
        throw createError(ERROR_TYPES.VALIDATION, ERROR_MESSAGES.INVALID_STATUS);
      }
      
      if (ticketData.description && ticketData.description.length > 1000) {
        throw createError(ERROR_TYPES.VALIDATION, ERROR_MESSAGES.DESCRIPTION_TOO_LONG);
      }
      
      await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API call
      
      const newTicket = {
        id: Date.now(),
        ...ticketData,
        title: ticketData.title.trim(),
        description: ticketData.description?.trim() || '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      setTickets(prev => [newTicket, ...prev]);
      return { success: true, ticket: newTicket };
    } catch (error) {
      const errorMessage = error.message || ERROR_MESSAGES.FAILED_TO_CREATE_TICKET;
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const updateTicket = async (id, updates) => {
    setLoading(true);
    setError(null);
    
    try {
      // Validate ticket exists
      const existingTicket = tickets.find(t => t.id === id);
      if (!existingTicket) {
        throw createError(ERROR_TYPES.NOT_FOUND, ERROR_MESSAGES.TICKET_NOT_FOUND);
      }
      
      // Validate updates
      if (updates.title !== undefined && (!updates.title || !updates.title.trim())) {
        throw createError(ERROR_TYPES.VALIDATION, ERROR_MESSAGES.TITLE_REQUIRED);
      }
      
      if (updates.status && !['open', 'in_progress', 'closed'].includes(updates.status)) {
        throw createError(ERROR_TYPES.VALIDATION, ERROR_MESSAGES.INVALID_STATUS);
      }
      
      if (updates.description && updates.description.length > 1000) {
        throw createError(ERROR_TYPES.VALIDATION, ERROR_MESSAGES.DESCRIPTION_TOO_LONG);
      }
      
      await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API call
      
      setTickets(prev => prev.map(ticket => 
        ticket.id === id 
          ? { 
              ...ticket, 
              ...updates, 
              title: updates.title ? updates.title.trim() : ticket.title,
              description: updates.description ? updates.description.trim() : ticket.description,
              updatedAt: new Date().toISOString() 
            }
          : ticket
      ));
      
      return { success: true };
    } catch (error) {
      const errorMessage = error.message || ERROR_MESSAGES.FAILED_TO_UPDATE_TICKET;
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const deleteTicket = async (id) => {
    setLoading(true);
    setError(null);
    
    try {
      // Validate ticket exists
      const existingTicket = tickets.find(t => t.id === id);
      if (!existingTicket) {
        throw createError(ERROR_TYPES.NOT_FOUND, ERROR_MESSAGES.TICKET_NOT_FOUND);
      }
      
      await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API call
      
      setTickets(prev => prev.filter(ticket => ticket.id !== id));
      return { success: true };
    } catch (error) {
      const errorMessage = error.message || ERROR_MESSAGES.FAILED_TO_DELETE_TICKET;
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const getTicketById = (id) => {
    return tickets.find(ticket => ticket.id === id);
  };

  const getTicketsByStatus = (status) => {
    return tickets.filter(ticket => ticket.status === status);
  };

  const getTicketStats = () => {
    const total = tickets.length;
    const open = tickets.filter(t => t.status === 'open').length;
    const inProgress = tickets.filter(t => t.status === 'in_progress').length;
    const closed = tickets.filter(t => t.status === 'closed').length;
    
    return { total, open, inProgress, closed };
  };

  const value = {
    tickets,
    loading,
    error,
    createTicket,
    updateTicket,
    deleteTicket,
    getTicketById,
    getTicketsByStatus,
    getTicketStats,
    setError
  };

  return (
    <TicketContext.Provider value={value}>
      {children}
    </TicketContext.Provider>
  );
};
