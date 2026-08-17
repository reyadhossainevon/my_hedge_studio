/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AppPage, HedgePosition, UserProfile } from './types';
import { INITIAL_USER, INITIAL_POSITIONS } from './data/mockData';
import { LandingPage } from './views/LandingPage';
import { AuthPage } from './views/AuthPage';
import { DashboardView } from './views/DashboardView';
import { MarketsView } from './views/MarketsView';
import { TransactionsView } from './views/TransactionsView';
import { ProfilePage } from './views/ProfilePage';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { CreateHedgeModal } from './components/CreateHedgeModal';
import { ManagePositionModal } from './components/ManagePositionModal';
import { WalletConnectModal } from './components/WalletConnectModal';
import { DocsModal } from './components/DocsModal';

export default function App() {
  // App state
  const [currentPage, setCurrentPage] = useState<AppPage>('landing');
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [positions, setPositions] = useState<HedgePosition[]>(INITIAL_POSITIONS);

  // Modals state
  const [isCreateModalOpen, setIsCreateModalOpen] = useState<boolean>(false);
  const [isWalletModalOpen, setIsWalletModalOpen] = useState<boolean>(false);
  const [isDocsModalOpen, setIsDocsModalOpen] = useState<boolean>(false);
  const [positionToManage, setPositionToManage] = useState<HedgePosition | null>(null);
  const [preselectedAsset, setPreselectedAsset] = useState<string>('sETH');

  // Global search query in dashboard
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Toast feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Auth flow
  const handleAuthSuccess = () => {
    setIsLoggedIn(true);
    setCurrentPage('dashboard');
    triggerToast('Welcome to Hedge Studio. Connected to Arbitrum Vault.');
  };

  const handleSignOut = () => {
    setIsLoggedIn(false);
    setCurrentPage('landing');
    triggerToast('Signed out of Hedge Studio.');
  };

  const handleWalletConnected = (address: string) => {
    setUser((prev) => ({ ...prev, walletAddress: address }));
    setIsLoggedIn(true);
    setCurrentPage('dashboard');
    triggerToast(`Wallet connected: ${address.slice(0, 6)}...${address.slice(-4)}`);
  };

  // Positions management
  const handleHedgeCreated = (newPosition: HedgePosition) => {
    setPositions((prev) => [newPosition, ...prev]);
    setUser((prev) => ({
      ...prev,
      totalHedgesCreated: prev.totalHedgesCreated + 1,
      totalVolumeHedged: prev.totalVolumeHedged + newPosition.collateralUsd,
    }));
    triggerToast(`Synthetic hedge created for ${newPosition.assetSymbol}!`);
  };

  const handleUpdatePosition = (updated: HedgePosition) => {
    setPositions((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    triggerToast(`Hedge position ${updated.id} updated.`);
  };

  const handleClosePosition = (positionId: string) => {
    setPositions((prev) => prev.filter((p) => p.id !== positionId));
    triggerToast(`Hedge position ${positionId} settled and closed.`);
  };

  const handleSelectAssetToHedge = (symbol: string) => {
    setPreselectedAsset(symbol);
    setIsCreateModalOpen(true);
  };

  const handleUpdateUser = (updatedData: Partial<UserProfile>) => {
    setUser((prev) => ({ ...prev, ...updatedData }));
  };

  return (
    <div className="min-h-screen bg-[#0A0E17] text-slate-100 font-sans selection:bg-teal-500/30 selection:text-teal-200">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-6 right-6 z-50 px-4 py-3 rounded-xl glass-panel border border-teal-500/40 text-sm font-medium text-white shadow-2xl flex items-center gap-2 animate-in slide-in-from-top-4 duration-300">
          <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Render Public Landing Page */}
      {currentPage === 'landing' && (
        <LandingPage
          onNavigate={(page) => {
            if (page === 'create-hedge' || page === 'dashboard' || page === 'markets' || page === 'transactions' || page === 'profile') {
              if (!isLoggedIn) {
                setCurrentPage('auth');
              } else {
                setCurrentPage(page);
              }
            } else {
              setCurrentPage(page);
            }
          }}
          onOpenDocs={() => setIsDocsModalOpen(true)}
          onOpenWalletModal={() => setIsWalletModalOpen(true)}
          isLoggedIn={isLoggedIn}
        />
      )}

      {/* Render Auth Page */}
      {currentPage === 'auth' && (
        <AuthPage
          onSuccess={handleAuthSuccess}
          onNavigate={(page) => setCurrentPage(page)}
          onOpenWalletModal={() => setIsWalletModalOpen(true)}
        />
      )}

      {/* Render Protected Studio Views (Dashboard, Markets, Transactions, Profile, Create Hedge) */}
      {currentPage !== 'landing' && currentPage !== 'auth' && (
        <div className="flex h-screen overflow-hidden bg-[#0A0E17]">
          {/* Left Sidebar */}
          <Sidebar
            currentPage={currentPage}
            onNavigate={(page) => {
              if (page === 'create-hedge') {
                setIsCreateModalOpen(true);
              } else {
                setCurrentPage(page);
              }
            }}
            user={user}
            onSignOut={handleSignOut}
          />

          {/* Main Content Area */}
          <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
            {/* Top Bar */}
            <TopBar
              user={user}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onCreateHedgeClick={() => setIsCreateModalOpen(true)}
              onOpenWalletModal={() => setIsWalletModalOpen(true)}
            />

            {/* View Container */}
            <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
              {currentPage === 'dashboard' && (
                <DashboardView
                  positions={positions}
                  user={user}
                  searchFilter={searchQuery}
                  onManagePosition={(pos) => setPositionToManage(pos)}
                  onCreateHedgeClick={() => setIsCreateModalOpen(true)}
                  onNavigateToMarkets={() => setCurrentPage('markets')}
                />
              )}

              {currentPage === 'markets' && (
                <MarketsView onSelectAssetToHedge={handleSelectAssetToHedge} />
              )}

              {currentPage === 'transactions' && <TransactionsView />}

              {currentPage === 'profile' && (
                <ProfilePage
                  user={user}
                  onUpdateUser={handleUpdateUser}
                  onSignOut={handleSignOut}
                  onNavigate={setCurrentPage}
                />
              )}
            </main>
          </div>
        </div>
      )}

      {/* Modals */}
      <CreateHedgeModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onHedgeCreated={handleHedgeCreated}
        preselectedAsset={preselectedAsset}
      />

      <ManagePositionModal
        isOpen={positionToManage !== null}
        position={positionToManage}
        onClose={() => setPositionToManage(null)}
        onUpdatePosition={handleUpdatePosition}
        onClosePosition={handleClosePosition}
      />

      <WalletConnectModal
        isOpen={isWalletModalOpen}
        onClose={() => setIsWalletModalOpen(false)}
        onConnectSuccess={handleWalletConnected}
      />

      <DocsModal
        isOpen={isDocsModalOpen}
        onClose={() => setIsDocsModalOpen(false)}
      />
    </div>
  );
}
