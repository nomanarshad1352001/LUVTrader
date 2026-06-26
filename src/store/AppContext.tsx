import React, { createContext, useContext, useState, useCallback } from 'react';
import { Client, ClientStatus, UserRole, AppPage, InternalNote, MessageLog } from '../types';
import { dummyClients } from '../data/dummyData';

export interface PendingEmail {
  id: string;
  clientId: string;
  clientName: string;
  type: string;
  subject: string;
  body: string;
  createdAt: string;
}

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface AppState {
  page: AppPage;
  setPage: (p: AppPage) => void;
  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;
  loggedInClientId: string;
  setLoggedInClientId: (id: string) => void;
  clients: Client[];
  updateClient: (id: string, updates: Partial<Client>) => void;
  updateClientStatus: (id: string, status: ClientStatus) => void;
  markTripSold: (clientId: string, tripId: string, amount: number) => void;
  addNote: (clientId: string, note: Omit<InternalNote, 'id' | 'clientId'>) => void;
  addMessage: (clientId: string, message: Omit<MessageLog, 'id' | 'clientId'>) => void;
  resolveFlag: (clientId: string, flagId: string) => void;
  getClientById: (id: string) => Client | undefined;
  getSoldTotal: (client: Client) => number;
  getBalance: (client: Client) => number;
  pendingEmails: PendingEmail[];
  addPendingEmail: (email: PendingEmail) => void;
  approvePendingEmail: (emailId: string) => void;
  dismissPendingEmail: (emailId: string) => void;
  toasts: Toast[];
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
  searchGlobal: string;
  setSearchGlobal: (s: string) => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [page, setPage] = useState<AppPage>('landing');
  const [currentRole, setCurrentRole] = useState<UserRole>('admin');
  const [loggedInClientId, setLoggedInClientId] = useState('c1');
  const [clients, setClients] = useState<Client[]>(dummyClients);
  const [pendingEmails, setPendingEmails] = useState<PendingEmail[]>([]);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [searchGlobal, setSearchGlobal] = useState('');

  const addToast = useCallback((toast: Omit<Toast, 'id'>) => {
    const id = 'toast-' + Date.now() + Math.random();
    setToasts(prev => [...prev, { ...toast, id }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 4000);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const updateClient = useCallback((id: string, updates: Partial<Client>) => {
    setClients(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c));
  }, []);

  const updateClientStatus = useCallback((id: string, status: ClientStatus) => {
    setClients(prev => prev.map(c => c.id === id ? { ...c, status } : c));
    const client = clients.find(c => c.id === id);
    if ((status === 'tap' || status === 'tap_retainer') && client) {
      setPendingEmails(prev => [...prev, {
        id: 'pe-' + Date.now(), clientId: id, clientName: client.cwaName, type: 'tap_offer',
        subject: 'TAP Retainer Offer — LUVTrader',
        body: `Hi ${client.cwaName},\n\nSince you're going on TAP, we'd like to offer you our TAP Retainer plan at $75/month to hold your spot. This guarantees your place when you return to the line.\n\nLet us know if you'd like to lock this in!\n\nA Clear Board Is a Happy Board ✈️\n— LUVTrader`,
        createdAt: new Date().toISOString(),
      }]);
    }
  }, [clients]);

  const markTripSold = useCallback((clientId: string, tripId: string, amount: number) => {
    setClients(prev => prev.map(c => {
      if (c.id !== clientId) return c;
      const updatedTrips = c.trips.map(t =>
        t.id !== tripId ? t : { ...t, status: 'sold' as const, sale: { id: 'sale-' + Date.now(), dateSold: new Date().toISOString().split('T')[0], amount } }
      );
      const remaining = updatedTrips.filter(t => t.status === 'active');
      if (remaining.length === 0 && updatedTrips.length > 0) {
        const soldTotal = updatedTrips.reduce((s, t) => s + (t.sale?.amount || 0), 0);
        const balance = c.amountPaid - soldTotal;
        setPendingEmails(prev => [...prev, {
          id: 'pe-eom-' + Date.now(), clientId, clientName: c.cwaName, type: 'end_of_month',
          subject: 'End of Month Summary — LUVTrader',
          body: `Hi ${c.cwaName},\n\nAll trips on your board have been sold! Summary:\n\nTotal Sales: $${soldTotal}\nAmount Paid: $${c.amountPaid}\n${balance > 0 ? `Credit: $${balance}` : balance < 0 ? `Balance Due: $${Math.abs(balance)}` : 'All settled!'}\n\nThank you for flying with LUVTrader! ✈️`,
          createdAt: new Date().toISOString(),
        }]);
      }
      return { ...c, trips: updatedTrips };
    }));
    addToast({ message: 'Trip marked as sold!', type: 'success' });
  }, [addToast]);

  const addNote = useCallback((clientId: string, note: Omit<InternalNote, 'id' | 'clientId'>) => {
    setClients(prev => prev.map(c => c.id !== clientId ? c : { ...c, notes: [...c.notes, { ...note, id: 'note-' + Date.now(), clientId }] }));
  }, []);

  const addMessage = useCallback((clientId: string, message: Omit<MessageLog, 'id' | 'clientId'>) => {
    setClients(prev => prev.map(c => c.id !== clientId ? c : { ...c, messages: [...c.messages, { ...message, id: 'msg-' + Date.now(), clientId }] }));
  }, []);

  const resolveFlag = useCallback((clientId: string, flagId: string) => {
    setClients(prev => prev.map(c => c.id !== clientId ? c : { ...c, flags: c.flags.map(f => f.id === flagId ? { ...f, resolved: true } : f) }));
  }, []);

  const getClientById = useCallback((id: string) => clients.find(c => c.id === id), [clients]);
  const getSoldTotal = useCallback((client: Client) => client.trips.reduce((s, t) => s + (t.sale?.amount || 0), 0), []);
  const getBalance = useCallback((client: Client) => client.amountPaid - client.trips.reduce((s, t) => s + (t.sale?.amount || 0), 0), []);

  const addPendingEmail = useCallback((email: PendingEmail) => setPendingEmails(prev => [...prev, email]), []);

  const approvePendingEmail = useCallback((emailId: string) => {
    const email = pendingEmails.find(e => e.id === emailId);
    if (email) {
      addMessage(email.clientId, { type: email.type, subject: email.subject, sentAt: new Date().toISOString(), preview: email.body.substring(0, 120) + '...' });
      setPendingEmails(prev => prev.filter(e => e.id !== emailId));
      addToast({ message: `Email sent to ${email.clientName}`, type: 'success' });
    }
  }, [pendingEmails, addMessage, addToast]);

  const dismissPendingEmail = useCallback((emailId: string) => setPendingEmails(prev => prev.filter(e => e.id !== emailId)), []);

  return (
    <AppContext.Provider value={{
      page, setPage, currentRole, setCurrentRole, loggedInClientId, setLoggedInClientId,
      clients, updateClient, updateClientStatus, markTripSold, addNote, addMessage,
      resolveFlag, getClientById, getSoldTotal, getBalance,
      pendingEmails, addPendingEmail, approvePendingEmail, dismissPendingEmail,
      toasts, addToast, removeToast, searchGlobal, setSearchGlobal,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
