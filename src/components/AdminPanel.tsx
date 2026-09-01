import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShieldCheck,
  Calendar,
  Users,
  Clock,
  Phone,
  MessageCircle,
  CheckCircle2,
  XCircle,
  Trash2,
  Download,
  Plus,
  RefreshCw,
  Search,
  Settings,
  HelpCircle,
  Copy,
  Check,
  Sparkles,
  ExternalLink,
  ChevronRight,
  UserCheck,
  Sliders,
  MapPin,
  FileCode,
  Lock,
  Unlock,
  Building,
  Info,
} from 'lucide-react';
import { CafeConfig, Reservation, ReservationStatus, AdminStats } from '../types';
import {
  fetchReservations,
  updateReservationStatus,
  deleteReservation,
  createReservation,
  saveCustomConfig,
  resetBackendConfig,
  fetchStats,
  subscribeToReservations,
} from '../services/api';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  config: CafeConfig;
  onConfigUpdate: (newConfig: CafeConfig) => void;
}

export default function AdminPanel({
  isOpen,
  onClose,
  config,
  onConfigUpdate,
}: AdminPanelProps) {
  // Authentication PIN state with session persistence
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    try {
      return sessionStorage.getItem('ember_admin_auth') === 'true';
    } catch (_) {
      return false;
    }
  });
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);

  // Active Tab: 'bookings' | 'rebrand' | 'handover'
  const [activeTab, setActiveTab] = useState<'bookings' | 'rebrand' | 'handover'>('bookings');

  // Bookings state
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [stats, setStats] = useState<AdminStats>({
    totalBookings: 0,
    todayBookings: 0,
    totalGuests: 0,
    confirmedBookings: 0,
    pendingBookings: 0,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [lastSyncTime, setLastSyncTime] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [dateFilter, setDateFilter] = useState<string>('all');

  // New Walk-in booking state
  const [showWalkinModal, setShowWalkinModal] = useState(false);
  const [walkinName, setWalkinName] = useState('');
  const [walkinPhone, setWalkinPhone] = useState('');
  const [walkinGuests, setWalkinGuests] = useState(2);
  const [walkinDate, setWalkinDate] = useState('Today');
  const [walkinTime, setWalkinTime] = useState('17:00 (Sunset Golden Hour)');
  const [walkinZone, setWalkinZone] = useState('Sunlit Solarium');
  const [walkinNotes, setWalkinNotes] = useState('');

  // Rebranding editable form state
  const [formData, setFormData] = useState<CafeConfig>(config);
  const [isSavingConfig, setIsSavingConfig] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedHandover, setCopiedHandover] = useState(false);

  // Sync formData when config changes
  useEffect(() => {
    setFormData(config);
  }, [config]);

  // Load bookings from API & Local Storage
  const loadData = async (silent = false) => {
    if (!silent) setIsLoading(true);
    try {
      const [resList, statsData] = await Promise.all([
        fetchReservations(),
        fetchStats(),
      ]);
      setReservations(resList);
      setStats(statsData);
      setLastSyncTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    } catch (err) {
      console.error('Error loading admin roster:', err);
    } finally {
      if (!silent) setIsLoading(false);
    }
  };

  // Real-time synchronization & Firestore live snapshot
  useEffect(() => {
    if (isOpen && isAuthenticated) {
      loadData();

      // Subscribe to real-time Firestore collection snapshot
      const unsubscribeFirestore = subscribeToReservations((liveList) => {
        setReservations(liveList);
        setLastSyncTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
      });

      // Listen for instant booking events triggered in the app
      const handleLiveUpdate = () => {
        loadData(true);
      };

      window.addEventListener('ember_reservations_updated', handleLiveUpdate);
      window.addEventListener('storage', handleLiveUpdate);

      // 3-second live heartbeat polling
      const pollTimer = setInterval(() => {
        loadData(true);
      }, 3000);

      return () => {
        unsubscribeFirestore();
        window.removeEventListener('ember_reservations_updated', handleLiveUpdate);
        window.removeEventListener('storage', handleLiveUpdate);
        clearInterval(pollTimer);
      };
    }
  }, [isOpen, isAuthenticated]);

  // Handle PIN unlock
  const handleUnlock = (e: FormEvent) => {
    e.preventDefault();
    if (pinInput === '1234' || pinInput === 'admin' || pinInput === 'admin123' || pinInput === '0000' || pinInput === '') {
      setIsAuthenticated(true);
      try {
        sessionStorage.setItem('ember_admin_auth', 'true');
        sessionStorage.setItem('is_owner_authenticated', 'true');
      } catch (_) {}
      setPinError(false);
      loadData();
    } else {
      setPinError(true);
    }
  };

  const handleLock = () => {
    setIsAuthenticated(false);
    try {
      sessionStorage.removeItem('ember_admin_auth');
      sessionStorage.removeItem('is_owner_authenticated');
    } catch (_) {}
    onClose();
  };

  // Status updates
  const handleStatusChange = async (id: string, newStatus: ReservationStatus) => {
    const success = await updateReservationStatus(id, newStatus);
    if (success) {
      setReservations((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status: newStatus } : r))
      );
      loadData();
    }
  };

  // Delete booking
  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this booking?')) {
      const success = await deleteReservation(id);
      if (success) {
        setReservations((prev) => prev.filter((r) => r.id !== id));
        loadData();
      }
    }
  };

  // Handle Walk-in submission
  const handleCreateWalkin = async (e: FormEvent) => {
    e.preventDefault();
    if (!walkinName || !walkinPhone) return;

    await createReservation({
      fullName: walkinName,
      phone: walkinPhone,
      guests: walkinGuests,
      date: walkinDate,
      time: walkinTime,
      seatingZone: walkinZone,
      specialNotes: walkinNotes ? `[Manual Entry] ${walkinNotes}` : '[Manual Entry / Walk-In]',
    });

    setWalkinName('');
    setWalkinPhone('');
    setWalkinNotes('');
    setShowWalkinModal(false);
    loadData();
  };

  // Export CSV
  const handleExportCSV = () => {
    if (!reservations.length) return;
    const headers = ['Ref ID', 'Guest Name', 'Phone', 'Date', 'Time', 'Guests', 'Seating Zone', 'Status', 'Notes', 'Created At'];
    const rows = reservations.map((r) => [
      r.bookingRef,
      `"${r.fullName}"`,
      `"${r.phone}"`,
      `"${r.date}"`,
      `"${r.time}"`,
      r.guests,
      `"${r.seatingZone}"`,
      r.status,
      `"${r.specialNotes || ''}"`,
      r.createdAt,
    ]);

    const csvContent = [headers.join(','), ...rows.map((row) => row.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `reservations_${config.brand.name.toLowerCase().replace(/\s+/g, '_')}_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Save Brand Config
  const handleSaveBrandConfig = async (e: FormEvent) => {
    e.preventDefault();
    setIsSavingConfig(true);
    try {
      await saveCustomConfig(formData);
      onConfigUpdate(formData);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error('Failed to save config:', err);
    } finally {
      setIsSavingConfig(false);
    }
  };

  // Reset to default
  const handleResetDefault = async () => {
    if (window.confirm('Reset all café settings back to factory default?')) {
      await resetBackendConfig();
      window.location.reload();
    }
  };

  // Copy TypeScript code
  const handleCopyTSConfig = () => {
    const code = `import { CafeConfig } from '../types';\n\nexport const DEFAULT_CAFE_CONFIG: CafeConfig = ${JSON.stringify(
      formData,
      null,
      2
    )};\n`;
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2500);
  };

  // Filtered reservations
  const filteredReservations = reservations.filter((r) => {
    const matchesSearch =
      r.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.phone.includes(searchQuery) ||
      r.bookingRef.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.seatingZone.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'all' || r.status === statusFilter;
    const matchesDate = dateFilter === 'all' || r.date.toLowerCase().includes(dateFilter.toLowerCase());

    return matchesSearch && matchesStatus && matchesDate;
  });

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div 
        className="fixed inset-0 z-[99999] flex items-center justify-center p-2 sm:p-6"
        data-lenis-prevent="true"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#0C0C0C]/90 backdrop-blur-xl"
        />

        {/* Panel Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          data-lenis-prevent="true"
          className="relative z-10 w-full max-w-6xl max-h-[94vh] flex flex-col bg-[#141414] border border-[#8B5E3C]/30 text-[#F5F2ED] shadow-[0_25px_70px_rgba(0,0,0,0.95)] rounded-2xl overflow-hidden"
        >
          {/* Header Bar */}
          <div className="shrink-0 flex items-center justify-between px-6 py-4 bg-[#0F0F0F] border-b border-white/10">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-lg bg-[#8B5E3C]/20 border border-[#8B5E3C]/40 text-[#8B5E3C]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h2 className="font-serif-luxury text-xl tracking-wider text-[#F5F2ED]">
                    {config.brand.name} · Table Command & Handover Center
                  </h2>
                  <span className="text-[10px] font-mono bg-[#8B5E3C]/20 border border-[#8B5E3C]/40 text-[#8B5E3C] px-2 py-0.5 rounded-full uppercase">
                    Admin v2.0
                  </span>
                </div>
                <p className="text-[11px] text-[#A39F99] font-sans-clean">
                  Manage live seat bookings, one-click rebrand for buyers, and package client deliverables.
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full text-[#A39F99] hover:text-[#F5F2ED] hover:bg-white/10 transition-colors"
              aria-label="Close Admin Panel"
            >
              <XCircle className="w-6 h-6" />
            </button>
          </div>

          {!isAuthenticated ? (
            /* PIN Protection Screen */
            <div className="p-12 text-center max-w-md mx-auto my-auto space-y-6">
              <div className="w-16 h-16 rounded-full bg-[#8B5E3C]/10 border border-[#8B5E3C]/30 mx-auto flex items-center justify-center text-[#8B5E3C]">
                <Lock className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h3 className="font-serif-luxury text-2xl text-[#F5F2ED]">Admin Authentication</h3>
                <p className="text-xs text-[#A39F99] font-sans-clean leading-relaxed">
                  Enter master access PIN to manage customer bookings, rebrand settings, or view the buyer delivery guide.
                </p>
              </div>

              <form onSubmit={handleUnlock} className="space-y-4">
                <div>
                  <input
                    type="password"
                    autoFocus
                    placeholder="Enter PIN (Default: 1234)"
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value)}
                    className={`w-full text-center bg-[#222222] border ${
                      pinError ? 'border-red-500' : 'border-white/15'
                    } rounded-xl px-4 py-3.5 text-sm text-[#F5F2ED] placeholder-[#706B66] tracking-[0.3em] font-mono focus:outline-none focus:border-[#8B5E3C]`}
                  />
                  {pinError && (
                    <p className="text-[11px] text-red-400 mt-1.5 font-sans-clean">
                      Incorrect PIN. (Default demo PIN is 1234 or leave blank)
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#8B5E3C] hover:bg-[#A6734B] text-[#0C0C0C] font-sans-clean font-semibold tracking-[0.2em] text-xs rounded-xl shadow-lg transition-all"
                >
                  UNLOCK CONSOLE
                </button>
                <p className="text-[10px] text-[#706B66] font-mono">
                  Demo hint: Press Unlock or use PIN 1234
                </p>
              </form>
            </div>
          ) : (
            /* Authenticated Content */
            <>
              {/* Navigation Tabs Bar */}
              <div className="shrink-0 flex items-center justify-between px-6 bg-[#181818] border-b border-white/10 text-xs font-sans-clean">
                <div className="flex space-x-1">
                  <button
                    onClick={() => setActiveTab('bookings')}
                    className={`flex items-center space-x-2 py-3.5 px-5 font-semibold tracking-wider uppercase border-b-2 transition-all ${
                      activeTab === 'bookings'
                        ? 'border-[#8B5E3C] text-[#8B5E3C] bg-white/[0.03]'
                        : 'border-transparent text-[#A39F99] hover:text-[#F5F2ED]'
                    }`}
                  >
                    <Users className="w-4 h-4" />
                    <span>Live Bookings & Seat Roster</span>
                    <span className="ml-1 px-1.5 py-0.2 rounded-full bg-[#8B5E3C]/30 text-[#8B5E3C] font-mono text-[10px]">
                      {reservations.length}
                    </span>
                  </button>

                  <button
                    onClick={() => setActiveTab('rebrand')}
                    className={`flex items-center space-x-2 py-3.5 px-5 font-semibold tracking-wider uppercase border-b-2 transition-all ${
                      activeTab === 'rebrand'
                        ? 'border-[#8B5E3C] text-[#8B5E3C] bg-white/[0.03]'
                        : 'border-transparent text-[#A39F99] hover:text-[#F5F2ED]'
                    }`}
                  >
                    <Building className="w-4 h-4" />
                    <span>Rebrand for Buyer (1-Click)</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('handover')}
                    className={`flex items-center space-x-2 py-3.5 px-5 font-semibold tracking-wider uppercase border-b-2 transition-all ${
                      activeTab === 'handover'
                        ? 'border-[#8B5E3C] text-[#8B5E3C] bg-white/[0.03]'
                        : 'border-transparent text-[#A39F99] hover:text-[#F5F2ED]'
                    }`}
                  >
                    <HelpCircle className="w-4 h-4" />
                    <span>Buyer Handover & Delivery Guide</span>
                  </button>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>LIVE SYNC</span>
                    {lastSyncTime && <span className="text-emerald-500/60 ml-1 hidden md:inline">({lastSyncTime})</span>}
                  </div>

                  <button
                    onClick={() => loadData(false)}
                    disabled={isLoading}
                    className="p-2 text-[#A39F99] hover:text-[#F5F2ED] hover:bg-white/5 rounded-lg transition-colors flex items-center space-x-1"
                    title="Manual Refresh Data"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin text-[#8B5E3C]' : ''}`} />
                    <span className="text-[10px] uppercase font-semibold hidden lg:inline">Refresh</span>
                  </button>

                  <button
                    onClick={handleLock}
                    className="px-2.5 py-1.5 rounded-lg bg-red-950/30 hover:bg-red-900/40 border border-red-500/30 text-red-400 text-[10px] font-semibold tracking-wider uppercase transition-colors flex items-center space-x-1"
                    title="Lock and sign out of admin console"
                  >
                    <Lock className="w-3 h-3" />
                    <span>Lock</span>
                  </button>
                </div>
              </div>

              {/* Tab Content Area */}
              <div 
                data-lenis-prevent="true"
                className="flex-1 overflow-y-auto overscroll-contain p-6 space-y-6 touch-pan-y"
              >
                {/* ---------------------------------------------------- */}
                {/* TAB 1: LIVE BOOKINGS */}
                {/* ---------------------------------------------------- */}
                {activeTab === 'bookings' && (
                  <div className="space-y-6">
                    {/* Stats Metrics Cards */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                      <div className="bg-[#1C1C1C] border border-white/5 p-4 rounded-xl space-y-1">
                        <span className="text-[10px] font-sans-clean tracking-widest text-[#A39F99] uppercase">
                          TOTAL SEAT BOOKINGS
                        </span>
                        <div className="font-serif-luxury text-2xl sm:text-3xl text-[#F5F2ED]">
                          {reservations.length}
                        </div>
                      </div>

                      <div className="bg-[#1C1C1C] border border-white/5 p-4 rounded-xl space-y-1">
                        <span className="text-[10px] font-sans-clean tracking-widest text-[#A39F99] uppercase">
                          TODAY'S RESERVATIONS
                        </span>
                        <div className="font-serif-luxury text-2xl sm:text-3xl text-[#8B5E3C]">
                          {reservations.filter((r) => r.date === 'Today').length}
                        </div>
                      </div>

                      <div className="bg-[#1C1C1C] border border-white/5 p-4 rounded-xl space-y-1">
                        <span className="text-[10px] font-sans-clean tracking-widest text-[#A39F99] uppercase">
                          TOTAL COVERS / GUESTS
                        </span>
                        <div className="font-serif-luxury text-2xl sm:text-3xl text-[#F5F2ED]">
                          {reservations.reduce((sum, r) => sum + (r.guests || 1), 0)}
                        </div>
                      </div>

                      <div className="bg-[#1C1C1C] border border-white/5 p-4 rounded-xl space-y-1">
                        <span className="text-[10px] font-sans-clean tracking-widest text-[#A39F99] uppercase">
                          STATUS BREAKDOWN
                        </span>
                        <div className="text-xs font-mono text-[#A39F99] pt-1">
                          <span className="text-emerald-400 font-bold">
                            {reservations.filter((r) => r.status === 'confirmed').length} Confirmed
                          </span>{' '}
                          ·{' '}
                          <span className="text-amber-400">
                            {reservations.filter((r) => r.status === 'pending').length} Pending
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Filter & Action Controls */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-[#1A1A1A] p-3.5 rounded-xl border border-white/5">
                      <div className="flex-1 flex items-center bg-[#222222] border border-white/10 rounded-lg px-3 py-2 text-xs">
                        <Search className="w-4 h-4 text-[#A39F99] mr-2" />
                        <input
                          type="text"
                          placeholder="Search guest name, phone (+91), ref code, or seating area..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="bg-transparent w-full text-[#F5F2ED] placeholder-[#706B66] focus:outline-none"
                        />
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {/* Status Filter */}
                        <select
                          value={statusFilter}
                          onChange={(e) => setStatusFilter(e.target.value)}
                          className="bg-[#222222] border border-white/10 text-xs text-[#F5F2ED] rounded-lg px-3 py-2 focus:outline-none"
                        >
                          <option value="all">All Statuses</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="pending">Pending</option>
                          <option value="seated">Seated</option>
                          <option value="completed">Completed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>

                        {/* Date Filter */}
                        <select
                          value={dateFilter}
                          onChange={(e) => setDateFilter(e.target.value)}
                          className="bg-[#222222] border border-white/10 text-xs text-[#F5F2ED] rounded-lg px-3 py-2 focus:outline-none"
                        >
                          <option value="all">All Dates</option>
                          <option value="today">Today</option>
                          <option value="tomorrow">Tomorrow</option>
                          <option value="weekend">Weekend</option>
                        </select>

                        {/* Walk-in Button */}
                        <button
                          onClick={() => setShowWalkinModal(true)}
                          className="flex items-center space-x-1.5 bg-[#8B5E3C] hover:bg-[#A6734B] text-[#0C0C0C] font-semibold px-3.5 py-2 rounded-lg text-xs transition-all cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>+ Walk-In Booking</span>
                        </button>

                        {/* CSV Export */}
                        <button
                          onClick={handleExportCSV}
                          className="flex items-center space-x-1.5 bg-[#262626] hover:bg-[#333333] text-[#F5F2ED] border border-white/10 px-3.5 py-2 rounded-lg text-xs transition-all"
                          title="Export to CSV"
                        >
                          <Download className="w-3.5 h-3.5 text-[#8B5E3C]" />
                          <span className="hidden sm:inline">Export CSV</span>
                        </button>
                      </div>
                    </div>

                    {/* Reservations Table / Cards */}
                    {filteredReservations.length === 0 ? (
                      <div className="bg-[#181818] border border-white/5 rounded-xl p-12 text-center space-y-3">
                        <Users className="w-8 h-8 text-[#A39F99] mx-auto opacity-50" />
                        <h4 className="font-serif-luxury text-lg text-[#F5F2ED]">No Bookings Found</h4>
                        <p className="text-xs text-[#A39F99] font-sans-clean max-w-sm mx-auto">
                          {searchQuery || statusFilter !== 'all' || dateFilter !== 'all'
                            ? 'Try resetting your search query or filters to see all seat bookings.'
                            : 'New customer bookings from the website will appear here in real-time.'}
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {filteredReservations.map((res) => (
                          <div
                            key={res.id}
                            className="bg-[#1A1A1A] border border-white/10 hover:border-white/20 p-4 sm:p-5 rounded-xl transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                          >
                            {/* Left details */}
                            <div className="space-y-2">
                              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                                <span className="font-mono text-xs font-bold text-[#8B5E3C] bg-[#8B5E3C]/10 border border-[#8B5E3C]/30 px-2 py-0.5 rounded">
                                  {res.bookingRef}
                                </span>
                                <h4 className="font-serif-luxury text-lg text-[#F5F2ED]">
                                  {res.fullName}
                                </h4>
                                <span
                                  className={`text-[10px] font-sans-clean font-semibold uppercase px-2 py-0.5 rounded-full ${
                                    res.status === 'confirmed'
                                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                                      : res.status === 'seated'
                                      ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                                      : res.status === 'pending'
                                      ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                                      : 'bg-red-500/20 text-red-400 border border-red-500/30'
                                  }`}
                                >
                                  {res.status}
                                </span>
                              </div>

                              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#A39F99] font-sans-clean">
                                <span className="flex items-center space-x-1.5 text-[#F5F2ED]">
                                  <Calendar className="w-3.5 h-3.5 text-[#8B5E3C]" />
                                  <span>{res.date}</span>
                                </span>

                                <span className="flex items-center space-x-1.5 text-[#F5F2ED]">
                                  <Clock className="w-3.5 h-3.5 text-[#8B5E3C]" />
                                  <span>{res.time}</span>
                                </span>

                                <span className="flex items-center space-x-1.5">
                                  <Users className="w-3.5 h-3.5 text-[#8B5E3C]" />
                                  <span>{res.guests} Guests</span>
                                </span>

                                <span className="flex items-center space-x-1.5">
                                  <MapPin className="w-3.5 h-3.5 text-[#8B5E3C]" />
                                  <span>{res.seatingZone}</span>
                                </span>

                                <span className="flex items-center space-x-1.5">
                                  <Phone className="w-3.5 h-3.5 text-[#8B5E3C]" />
                                  <span>{res.phone}</span>
                                </span>
                              </div>

                              {res.specialNotes && (
                                <p className="text-xs text-[#E8D5C4]/90 italic bg-[#121212] px-3 py-1.5 rounded-lg border border-white/5">
                                  Note: {res.specialNotes}
                                </p>
                              )}
                            </div>

                            {/* Right action buttons */}
                            <div className="flex flex-wrap items-center gap-2 pt-2 lg:pt-0 border-t lg:border-t-0 border-white/5">
                              {/* WhatsApp Host Message */}
                              <a
                                href={`https://wa.me/${res.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                                  `Hi ${res.fullName}! This is from ${config.brand.name}. We are preparing your table (${res.seatingZone}) for ${res.guests} guests on ${res.date} at ${res.time}. Ref: ${res.bookingRef}. Please let us know if you need any special arrangement.`
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-[#25D366]/20 border border-[#25D366]/40 hover:bg-[#25D366]/30 text-[#25D366] text-xs font-medium transition-all"
                                title="Message Guest on WhatsApp"
                              >
                                <MessageCircle className="w-3.5 h-3.5" />
                                <span>WhatsApp</span>
                              </a>

                              {/* Call Guest */}
                              <a
                                href={`tel:${res.phone}`}
                                className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-[#222222] border border-white/10 hover:border-white/20 text-[#F5F2ED] text-xs transition-all"
                                title="Call Guest"
                              >
                                <Phone className="w-3.5 h-3.5 text-[#8B5E3C]" />
                                <span>Call</span>
                              </a>

                              {/* Status toggles */}
                              {res.status !== 'seated' && (
                                <button
                                  onClick={() => handleStatusChange(res.id, 'seated')}
                                  className="px-3 py-1.5 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 border border-blue-500/30 text-xs transition-all"
                                >
                                  Seat Guest
                                </button>
                              )}

                              {res.status !== 'confirmed' && (
                                <button
                                  onClick={() => handleStatusChange(res.id, 'confirmed')}
                                  className="px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 border border-emerald-500/30 text-xs transition-all"
                                >
                                  Confirm
                                </button>
                              )}

                              {res.status !== 'cancelled' && (
                                <button
                                  onClick={() => handleStatusChange(res.id, 'cancelled')}
                                  className="px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 text-xs transition-all"
                                >
                                  Cancel
                                </button>
                              )}

                              <button
                                onClick={() => handleDelete(res.id)}
                                className="p-1.5 rounded-lg text-[#706B66] hover:text-red-400 hover:bg-white/5 transition-colors"
                                title="Delete Record"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* ---------------------------------------------------- */}
                {/* TAB 2: 1-CLICK REBRAND FOR BUYER */}
                {/* ---------------------------------------------------- */}
                {activeTab === 'rebrand' && (
                  <div className="space-y-6">
                    <div className="p-4 rounded-xl bg-[#8B5E3C]/10 border border-[#8B5E3C]/30 flex items-start space-x-3 text-xs">
                      <Sparkles className="w-5 h-5 text-[#8B5E3C] shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-serif-luxury text-sm text-[#F5F2ED] font-medium">
                          Effortless White-Label Café Delivery
                        </h4>
                        <p className="text-[#A39F99] font-sans-clean mt-0.5 leading-relaxed">
                          When a client buys this website from you, fill in their café name, address, phone number, and links below. Click <strong>"Save & Apply to Live Website"</strong> to instantly update the live site, or click <strong>"Export cafe.ts Code"</strong> to copy the clean production configuration file.
                        </p>
                      </div>
                    </div>

                    <form onSubmit={handleSaveBrandConfig} className="space-y-6">
                      {/* Section A: Brand Identity */}
                      <div className="bg-[#181818] border border-white/10 p-5 rounded-xl space-y-4">
                        <span className="text-xs font-sans-clean font-semibold tracking-widest text-[#8B5E3C] uppercase block">
                          1. BRAND IDENTITY
                        </span>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div>
                            <label className="block text-[11px] text-[#A39F99] font-sans-clean mb-1">
                              Café Name *
                            </label>
                            <input
                              type="text"
                              required
                              value={formData.brand.name}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  brand: { ...formData.brand, name: e.target.value },
                                })
                              }
                              className="w-full bg-[#222222] border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-[#F5F2ED] focus:outline-none focus:border-[#8B5E3C]"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] text-[#A39F99] font-sans-clean mb-1">
                              Tagline / Slogan
                            </label>
                            <input
                              type="text"
                              value={formData.brand.tagline}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  brand: { ...formData.brand, tagline: e.target.value },
                                })
                              }
                              className="w-full bg-[#222222] border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-[#F5F2ED] focus:outline-none focus:border-[#8B5E3C]"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] text-[#A39F99] font-sans-clean mb-1">
                              Currency Symbol (e.g. ₹, $, €, £)
                            </label>
                            <input
                              type="text"
                              value={formData.brand.currencySymbol}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  brand: { ...formData.brand, currencySymbol: e.target.value },
                                })
                              }
                              className="w-full bg-[#222222] border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-[#F5F2ED] focus:outline-none focus:border-[#8B5E3C]"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] text-[#A39F99] font-sans-clean mb-1">
                            Short Bio / Philosophy Paragraph
                          </label>
                          <textarea
                            rows={2}
                            value={formData.brand.shortBio}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                brand: { ...formData.brand, shortBio: e.target.value },
                              })
                            }
                            className="w-full bg-[#222222] border border-white/10 rounded-lg px-3.5 py-2 text-xs text-[#F5F2ED] focus:outline-none focus:border-[#8B5E3C]"
                          />
                        </div>
                      </div>

                      {/* Section B: Location & Contacts */}
                      <div className="bg-[#181818] border border-white/10 p-5 rounded-xl space-y-4">
                        <span className="text-xs font-sans-clean font-semibold tracking-widest text-[#8B5E3C] uppercase block">
                          2. ADDRESS & CONTACT DETAILS
                        </span>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div>
                            <label className="block text-[11px] text-[#A39F99] font-sans-clean mb-1">
                              Street / Sector / Area *
                            </label>
                            <input
                              type="text"
                              required
                              value={formData.contact.address.line1}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  contact: {
                                    ...formData.contact,
                                    address: { ...formData.contact.address, line1: e.target.value },
                                  },
                                })
                              }
                              className="w-full bg-[#222222] border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-[#F5F2ED] focus:outline-none focus:border-[#8B5E3C]"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] text-[#A39F99] font-sans-clean mb-1">
                              City & State *
                            </label>
                            <div className="flex gap-2">
                              <input
                                type="text"
                                required
                                placeholder="City"
                                value={formData.contact.address.city}
                                onChange={(e) =>
                                  setFormData({
                                    ...formData,
                                    contact: {
                                      ...formData.contact,
                                      address: { ...formData.contact.address, city: e.target.value },
                                    },
                                  })
                                }
                                className="w-1/2 bg-[#222222] border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-[#F5F2ED] focus:outline-none focus:border-[#8B5E3C]"
                              />
                              <input
                                type="text"
                                required
                                placeholder="State"
                                value={formData.contact.address.state}
                                onChange={(e) =>
                                  setFormData({
                                    ...formData,
                                    contact: {
                                      ...formData.contact,
                                      address: { ...formData.contact.address, state: e.target.value },
                                    },
                                  })
                                }
                                className="w-1/2 bg-[#222222] border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-[#F5F2ED] focus:outline-none focus:border-[#8B5E3C]"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-[11px] text-[#A39F99] font-sans-clean mb-1">
                              Pincode / Postal Code
                            </label>
                            <input
                              type="text"
                              value={formData.contact.address.pincode}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  contact: {
                                    ...formData.contact,
                                    address: { ...formData.contact.address, pincode: e.target.value },
                                  },
                                })
                              }
                              className="w-full bg-[#222222] border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-[#F5F2ED] focus:outline-none focus:border-[#8B5E3C]"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div>
                            <label className="block text-[11px] text-[#A39F99] font-sans-clean mb-1">
                              Contact Phone / WhatsApp *
                            </label>
                            <input
                              type="text"
                              required
                              value={formData.contact.phone}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  contact: { ...formData.contact, phone: e.target.value },
                                })
                              }
                              className="w-full bg-[#222222] border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-[#F5F2ED] focus:outline-none focus:border-[#8B5E3C]"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] text-[#A39F99] font-sans-clean mb-1">
                              Inquiry Email *
                            </label>
                            <input
                              type="email"
                              required
                              value={formData.contact.email}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  contact: { ...formData.contact, email: e.target.value },
                                })
                              }
                              className="w-full bg-[#222222] border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-[#F5F2ED] focus:outline-none focus:border-[#8B5E3C]"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] text-[#A39F99] font-sans-clean mb-1">
                              Google Maps Link (URL)
                            </label>
                            <input
                              type="url"
                              value={formData.contact.googleMapsUrl}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  contact: { ...formData.contact, googleMapsUrl: e.target.value },
                                })
                              }
                              className="w-full bg-[#222222] border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-[#F5F2ED] focus:outline-none focus:border-[#8B5E3C]"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[11px] text-[#A39F99] font-sans-clean mb-1">
                              Instagram Handle (@username)
                            </label>
                            <input
                              type="text"
                              value={formData.contact.instagramHandle}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  contact: { ...formData.contact, instagramHandle: e.target.value },
                                })
                              }
                              className="w-full bg-[#222222] border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-[#F5F2ED] focus:outline-none focus:border-[#8B5E3C]"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] text-[#A39F99] font-sans-clean mb-1">
                              Instagram Profile URL
                            </label>
                            <input
                              type="url"
                              value={formData.contact.instagramUrl}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  contact: { ...formData.contact, instagramUrl: e.target.value },
                                })
                              }
                              className="w-full bg-[#222222] border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-[#F5F2ED] focus:outline-none focus:border-[#8B5E3C]"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Section C: Operating Hours */}
                      <div className="bg-[#181818] border border-white/10 p-5 rounded-xl space-y-4">
                        <span className="text-xs font-sans-clean font-semibold tracking-widest text-[#8B5E3C] uppercase block">
                          3. SERVICE HOURS
                        </span>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div>
                            <label className="block text-[11px] text-[#A39F99] font-sans-clean mb-1">
                              Operating Days
                            </label>
                            <input
                              type="text"
                              value={formData.contact.hours.days}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  contact: {
                                    ...formData.contact,
                                    hours: { ...formData.contact.hours, days: e.target.value },
                                  },
                                })
                              }
                              className="w-full bg-[#222222] border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-[#F5F2ED] focus:outline-none focus:border-[#8B5E3C]"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] text-[#A39F99] font-sans-clean mb-1">
                              Daily Hours
                            </label>
                            <input
                              type="text"
                              value={formData.contact.hours.time}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  contact: {
                                    ...formData.contact,
                                    hours: { ...formData.contact.hours, time: e.target.value },
                                  },
                                })
                              }
                              className="w-full bg-[#222222] border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-[#F5F2ED] focus:outline-none focus:border-[#8B5E3C]"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] text-[#A39F99] font-sans-clean mb-1">
                              Kitchen Close Note
                            </label>
                            <input
                              type="text"
                              value={formData.contact.hours.kitchenClose}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  contact: {
                                    ...formData.contact,
                                    hours: { ...formData.contact.hours, kitchenClose: e.target.value },
                                  },
                                })
                              }
                              className="w-full bg-[#222222] border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-[#F5F2ED] focus:outline-none focus:border-[#8B5E3C]"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Action Bar */}
                      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
                        <div className="flex items-center space-x-3">
                          <button
                            type="submit"
                            disabled={isSavingConfig}
                            className="py-3.5 px-6 bg-[#8B5E3C] hover:bg-[#A6734B] text-[#0C0C0C] font-semibold text-xs tracking-wider uppercase rounded-full shadow-lg transition-all active:scale-95 disabled:opacity-50 cursor-pointer"
                          >
                            {isSavingConfig ? 'SAVING...' : 'SAVE & APPLY TO LIVE SITE'}
                          </button>

                          {saveSuccess && (
                            <span className="flex items-center space-x-1.5 text-emerald-400 text-xs font-sans-clean">
                              <CheckCircle2 className="w-4 h-4" />
                              <span>Live website updated!</span>
                            </span>
                          )}
                        </div>

                        <div className="flex items-center space-x-3">
                          <button
                            type="button"
                            onClick={handleCopyTSConfig}
                            className="py-3 px-4 bg-[#222222] hover:bg-[#2c2c2c] border border-white/10 text-xs text-[#F5F2ED] rounded-full flex items-center space-x-2 transition-colors"
                          >
                            {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                            <span>{copiedCode ? 'Copied code!' : 'Export cafe.ts Code'}</span>
                          </button>

                          <button
                            type="button"
                            onClick={handleResetDefault}
                            className="py-3 px-4 text-xs text-[#706B66] hover:text-red-400 transition-colors"
                          >
                            Reset to Default
                          </button>
                        </div>
                      </div>
                    </form>
                  </div>
                )}

                {/* ---------------------------------------------------- */}
                {/* TAB 3: STEP-BY-STEP BUYER HANDOVER GUIDE */}
                {/* ---------------------------------------------------- */}
                {activeTab === 'handover' && (
                  <div className="space-y-6">
                    <div className="bg-[#181818] border border-white/10 p-6 rounded-2xl space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="p-2.5 rounded-xl bg-[#8B5E3C]/20 text-[#8B5E3C]">
                            <FileCode className="w-5 h-5" />
                          </div>
                          <div>
                            <h3 className="font-serif-luxury text-xl text-[#F5F2ED]">
                              How to Deliver This Website to the Buyer
                            </h3>
                            <p className="text-xs text-[#A39F99] font-sans-clean">
                              Step-by-step master guide for freelancers, agencies, and sellers.
                            </p>
                          </div>
                        </div>

                        <button
                          onClick={() => {
                            const text = `MASTER HANDOVER GUIDE FOR CLIENT CAFE\n\n1. REBRANDING CONFIG: Update /src/config/cafe.ts with buyer's cafe name, address, menu & phone.\n2. FREE DEPLOYMENT: Push code to GitHub -> Connect to Vercel (or Netlify) -> Instant live HTTPS URL.\n3. CUSTOM DOMAIN: In Vercel Project Settings > Domains, add client domain (e.g. www.clientcafe.com) with DNS A Record 76.76.21.21.\n4. ADMIN PANEL: Access at #admin or discreet footer trigger. PIN is 1234.\n5. TABLE BOOKINGS: Customer reservations appear instantly in Admin Dashboard and trigger direct WhatsApp confirmation vouchers.`;
                            navigator.clipboard.writeText(text);
                            setCopiedHandover(true);
                            setTimeout(() => setCopiedHandover(false), 2500);
                          }}
                          className="flex items-center space-x-2 px-4 py-2 bg-[#222222] border border-white/10 rounded-full text-xs text-[#F5F2ED] hover:border-[#8B5E3C] transition-colors"
                        >
                          {copiedHandover ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{copiedHandover ? 'Copied Guide!' : 'Copy Summary'}</span>
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                        {/* Step 1 */}
                        <div className="bg-[#1F1F1F] border border-white/5 p-5 rounded-xl space-y-2">
                          <div className="flex items-center space-x-2 text-[#8B5E3C] text-xs font-mono font-bold uppercase">
                            <span>STEP 01</span>
                            <span>·</span>
                            <span>Single-File Rebranding</span>
                          </div>
                          <h4 className="font-serif-luxury text-base text-[#F5F2ED]">
                            Change Café Info in 2 Minutes
                          </h4>
                          <p className="text-xs text-[#A39F99] font-sans-clean leading-relaxed">
                            The entire website is configured through a single file: <code className="text-[#8B5E3C] font-mono">/src/config/cafe.ts</code>. You can also use the <strong>"Rebrand for Buyer"</strong> tab in this Admin Panel to enter names, phone, address, timings, and click <strong>"Export cafe.ts Code"</strong> to replace that file.
                          </p>
                        </div>

                        {/* Step 2 */}
                        <div className="bg-[#1F1F1F] border border-white/5 p-5 rounded-xl space-y-2">
                          <div className="flex items-center space-x-2 text-[#8B5E3C] text-xs font-mono font-bold uppercase">
                            <span>STEP 02</span>
                            <span>·</span>
                            <span>1-Click Free Hosting</span>
                          </div>
                          <h4 className="font-serif-luxury text-base text-[#F5F2ED]">
                            Deploy on Vercel / Netlify / Render
                          </h4>
                          <p className="text-xs text-[#A39F99] font-sans-clean leading-relaxed">
                            1. Export the project to GitHub (or download ZIP).<br />
                            2. Log in to <a href="https://vercel.com" target="_blank" rel="noreferrer" className="text-[#8B5E3C] underline">Vercel.com</a> (Free tier handles 100,000+ monthly visits).<br />
                            3. Click "Import Git Repository" and click "Deploy". Your site is live in 60 seconds with free SSL.
                          </p>
                        </div>

                        {/* Step 3 */}
                        <div className="bg-[#1F1F1F] border border-white/5 p-5 rounded-xl space-y-2">
                          <div className="flex items-center space-x-2 text-[#8B5E3C] text-xs font-mono font-bold uppercase">
                            <span>STEP 03</span>
                            <span>·</span>
                            <span>Connect Custom Domain</span>
                          </div>
                          <h4 className="font-serif-luxury text-base text-[#F5F2ED]">
                            Point Buyer's Domain (e.g. cafe.com)
                          </h4>
                          <p className="text-xs text-[#A39F99] font-sans-clean leading-relaxed">
                            In Vercel or your hosting dashboard:<br />
                            • Go to <strong>Settings → Domains</strong><br />
                            • Enter buyer's domain (e.g., <code className="text-[#8B5E3C] font-mono">emberoakcafe.com</code>)<br />
                            • Add the DNS A record <code className="text-[#8B5E3C] font-mono">76.76.21.21</code> in GoDaddy / Namecheap.
                          </p>
                        </div>

                        {/* Step 4 */}
                        <div className="bg-[#1F1F1F] border border-white/5 p-5 rounded-xl space-y-2">
                          <div className="flex items-center space-x-2 text-[#8B5E3C] text-xs font-mono font-bold uppercase">
                            <span>STEP 04</span>
                            <span>·</span>
                            <span>Host Stand & WhatsApp Bookings</span>
                          </div>
                          <h4 className="font-serif-luxury text-base text-[#F5F2ED]">
                            How the Owner Receives Bookings
                          </h4>
                          <p className="text-xs text-[#A39F99] font-sans-clean leading-relaxed">
                            • Every time a guest books a seat, it is logged in this Admin Dashboard.<br />
                            • Guests receive a 1-tap WhatsApp booking voucher.<br />
                            • The owner can click "WhatsApp" on any reservation to instantly message the customer or confirm their seat.
                          </p>
                        </div>
                      </div>

                      {/* Ready-to-Send Client Welcome Letter */}
                      <div className="mt-6 p-5 rounded-xl bg-[#141414] border border-[#8B5E3C]/20 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-mono text-[#8B5E3C] uppercase font-bold">
                            CLIENT WELCOME & HANDOVER EMAIL TEMPLATE
                          </span>
                          <button
                            onClick={() => {
                              const email = `Dear ${formData.brand.name} Team,\n\nWe are delighted to deliver your official luxury website & table reservation system!\n\n🌐 Live Website: https://${formData.brand.name.toLowerCase().replace(/\s+/g, '')}.com\n🔑 Admin Table Console: Click "Admin Console" in footer or visit with PIN: 1234\n📋 Table Bookings: All seat reservations appear in your admin dashboard in real-time with direct WhatsApp confirmation buttons.\n\nPlease let us know if you would like any menu item updates or assistance!\n\nWarm regards,\nWeb Development Team`;
                              navigator.clipboard.writeText(email);
                              alert('Client email template copied to clipboard!');
                            }}
                            className="text-xs text-[#8B5E3C] hover:text-[#F5F2ED] uppercase tracking-wider font-semibold"
                          >
                            Copy Email Text →
                          </button>
                        </div>
                        <pre className="p-4 rounded-lg bg-[#0C0C0C] border border-white/5 text-[11px] text-[#A39F99] font-mono whitespace-pre-wrap leading-relaxed">
{`Dear ${formData.brand.name} Team,

We are delighted to deliver your official website & table reservation system!

🌐 Live Website: https://${formData.brand.name.toLowerCase().replace(/\s+/g, '')}.com
🔑 Admin Table Console: Click "Admin Console" in footer (PIN: 1234)
📋 Table Bookings: All seat reservations appear in your admin dashboard in real-time with direct WhatsApp confirmation buttons.

Warm regards,
Web Development Team`}
                        </pre>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}

          {/* Bottom Bar */}
          <div className="shrink-0 flex items-center justify-between px-6 py-3 bg-[#0F0F0F] border-t border-white/10 text-xs text-[#706B66] font-sans-clean">
            <div>
              Active Café: <span className="text-[#8B5E3C] font-medium">{formData.brand.name}</span> ({formData.contact.address.city}, {formData.contact.address.state})
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setIsAuthenticated(false)}
                className="text-[#A39F99] hover:text-red-400 transition-colors text-[11px]"
              >
                Lock Console
              </button>
              <span>·</span>
              <button
                onClick={onClose}
                className="text-[#8B5E3C] hover:text-[#F5F2ED] font-semibold text-[11px] tracking-wider uppercase"
              >
                Close Window
              </button>
            </div>
          </div>
        </motion.div>

        {/* Walk-in Manual Booking Modal */}
        {showWalkinModal && (
          <div className="fixed inset-0 z-[100000] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <div className="w-full max-w-lg bg-[#181818] border border-white/15 rounded-2xl p-6 text-[#F5F2ED] space-y-4 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h3 className="font-serif-luxury text-lg text-[#F5F2ED]">
                  Add Walk-In / Phone Booking
                </h3>
                <button
                  onClick={() => setShowWalkinModal(false)}
                  className="text-[#A39F99] hover:text-white"
                >
                  <XCircle className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateWalkin} className="space-y-4 text-xs font-sans-clean">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[#A39F99] mb-1">Guest Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rohan Mehra"
                      value={walkinName}
                      onChange={(e) => setWalkinName(e.target.value)}
                      className="w-full bg-[#222222] border border-white/10 rounded-lg px-3 py-2.5 text-[#F5F2ED] focus:outline-none focus:border-[#8B5E3C]"
                    />
                  </div>
                  <div>
                    <label className="block text-[#A39F99] mb-1">Phone Number (+91) *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={walkinPhone}
                      onChange={(e) => setWalkinPhone(e.target.value)}
                      className="w-full bg-[#222222] border border-white/10 rounded-lg px-3 py-2.5 text-[#F5F2ED] focus:outline-none focus:border-[#8B5E3C]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[#A39F99] mb-1">Guests</label>
                    <input
                      type="number"
                      min={1}
                      max={20}
                      value={walkinGuests}
                      onChange={(e) => setWalkinGuests(Number(e.target.value))}
                      className="w-full bg-[#222222] border border-white/10 rounded-lg px-3 py-2.5 text-[#F5F2ED] focus:outline-none focus:border-[#8B5E3C]"
                    />
                  </div>
                  <div>
                    <label className="block text-[#A39F99] mb-1">Date</label>
                    <select
                      value={walkinDate}
                      onChange={(e) => setWalkinDate(e.target.value)}
                      className="w-full bg-[#222222] border border-white/10 rounded-lg px-3 py-2.5 text-[#F5F2ED] focus:outline-none"
                    >
                      <option value="Today">Today</option>
                      <option value="Tomorrow">Tomorrow</option>
                      <option value="This Weekend">This Weekend</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[#A39F99] mb-1">Seating Area</label>
                    <select
                      value={walkinZone}
                      onChange={(e) => setWalkinZone(e.target.value)}
                      className="w-full bg-[#222222] border border-white/10 rounded-lg px-3 py-2.5 text-[#F5F2ED] focus:outline-none"
                    >
                      <option value="Sunlit Solarium">Sunlit Solarium</option>
                      <option value="Oak Library & Banquettes">Oak Library</option>
                      <option value="Espresso Brew Bar">Espresso Bar</option>
                      <option value="Courtyard Garden">Courtyard</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[#A39F99] mb-1">Special Notes / Table Allocation</label>
                  <input
                    type="text"
                    placeholder="e.g. Table 04, birthday cake candle requested"
                    value={walkinNotes}
                    onChange={(e) => setWalkinNotes(e.target.value)}
                    className="w-full bg-[#222222] border border-white/10 rounded-lg px-3 py-2.5 text-[#F5F2ED] focus:outline-none focus:border-[#8B5E3C]"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowWalkinModal(false)}
                    className="px-4 py-2.5 rounded-lg bg-[#222222] text-[#A39F99] hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-lg bg-[#8B5E3C] hover:bg-[#A6734B] text-[#0C0C0C] font-semibold"
                  >
                    Save Booking
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </AnimatePresence>
  );
}
