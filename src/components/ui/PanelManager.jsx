import React, { createContext, useContext, useState } from 'react';
import ModularPanel, { PanelGrid, StatsPanel, ActionPanel, ListPanel } from './ModularPanel';

// Panel Context for managing panel states across the app
const PanelContext = createContext();

export const usePanelContext = () => {
  const context = useContext(PanelContext);
  if (!context) {
    throw new Error('usePanelContext must be used within a PanelProvider');
  }
  return context;
};

export const PanelProvider = ({ children }) => {
  const [panelStates, setPanelStates] = useState({});
  const [globalLoading, setGlobalLoading] = useState(false);

  const updatePanelState = (panelId, state) => {
    setPanelStates(prev => ({
      ...prev,
      [panelId]: { ...prev[panelId], ...state }
    }));
  };

  const getPanelState = (panelId) => {
    return panelStates[panelId] || {};
  };

  const value = {
    panelStates,
    updatePanelState,
    getPanelState,
    globalLoading,
    setGlobalLoading
  };

  return (
    <PanelContext.Provider value={value}>
      {children}
    </PanelContext.Provider>
  );
};

// Panel Configuration System
export const PanelManager = ({ config, data = {}, actions = {} }) => {
  const { getPanelState, globalLoading } = usePanelContext();

  const renderPanel = (panelConfig, index) => {
    const { type, id, props = {}, ...otherProps } = panelConfig;
    const panelState = getPanelState(id);
    const panelData = data[id] || {};
    const panelActions = actions[id] || {};

    const commonProps = {
      key: id || index,
      loading: globalLoading || panelState.loading,
      ...otherProps,
      ...props
    };

    switch (type) {
      case 'stats':
        return (
          <StatsPanel
            {...commonProps}
            value={panelData.value || props.value}
            change={panelData.change || props.change}
          />
        );

      case 'action':
        return (
          <ActionPanel
            {...commonProps}
            actions={panelActions.actions || props.actions || []}
            description={panelData.description || props.description}
          />
        );

      case 'list':
        return (
          <ListPanel
            {...commonProps}
            items={panelData.items || props.items || []}
            emptyMessage={props.emptyMessage}
          />
        );

      case 'custom':
        return (
          <ModularPanel {...commonProps}>
            {props.children || panelData.content}
          </ModularPanel>
        );

      default:
        return (
          <ModularPanel {...commonProps}>
            <div className="text-center py-8 text-gray-500">
              <div className="text-4xl mb-2">⚠️</div>
              <p>Unknown panel type: {type}</p>
            </div>
          </ModularPanel>
        );
    }
  };

  return (
    <PanelGrid columns={config.columns || 'auto'} gap={config.gap || 6}>
      {config.panels.map(renderPanel)}
    </PanelGrid>
  );
};

// Pre-built panel configurations for different pages
export const panelConfigs = {
  dashboard: {
    columns: 3,
    gap: 6,
    panels: [
      {
        type: 'stats',
        id: 'total-users',
        title: 'Total Users',
        icon: '👥',
        color: 'from-blue-500 to-cyan-600'
      },
      {
        type: 'stats',
        id: 'active-sessions',
        title: 'Active Sessions',
        icon: '🔥',
        color: 'from-orange-500 to-red-600'
      },
      {
        type: 'stats',
        id: 'news-pending',
        title: 'Pending News',
        icon: '📰',
        color: 'from-purple-500 to-pink-600'
      },
      {
        type: 'action',
        id: 'quick-actions',
        title: 'Quick Actions',
        icon: '⚡',
        color: 'from-green-500 to-emerald-600',
        props: {
          description: 'Common administrative tasks'
        }
      },
      {
        type: 'list',
        id: 'recent-activity',
        title: 'Recent Activity',
        icon: '📊',
        color: 'from-indigo-500 to-blue-600',
        props: {
          emptyMessage: 'No recent activity'
        }
      },
      {
        type: 'custom',
        id: 'system-status',
        title: 'System Status',
        icon: '🖥️',
        color: 'from-gray-500 to-slate-600'
      }
    ]
  },

  newsFlash: {
    columns: 2,
    gap: 6,
    panels: [
      {
        type: 'action',
        id: 'news-actions',
        title: 'News Management',
        icon: '📝',
        color: 'from-blue-500 to-purple-600'
      },
      {
        type: 'stats',
        id: 'news-stats',
        title: 'News Statistics',
        icon: '📈',
        color: 'from-green-500 to-teal-600'
      },
      {
        type: 'list',
        id: 'pending-news',
        title: 'Pending Approval',
        icon: '⏳',
        color: 'from-yellow-500 to-orange-600'
      },
      {
        type: 'list',
        id: 'published-news',
        title: 'Published News',
        icon: '✅',
        color: 'from-emerald-500 to-green-600'
      }
    ]
  },

  profile: {
    columns: 2,
    gap: 6,
    panels: [
      {
        type: 'custom',
        id: 'profile-info',
        title: 'Profile Information',
        icon: '👤',
        color: 'from-blue-500 to-indigo-600'
      },
      {
        type: 'action',
        id: 'profile-actions',
        title: 'Account Settings',
        icon: '⚙️',
        color: 'from-gray-500 to-slate-600'
      },
      {
        type: 'stats',
        id: 'profile-stats',
        title: 'Activity Stats',
        icon: '📊',
        color: 'from-purple-500 to-pink-600'
      },
      {
        type: 'list',
        id: 'recent-actions',
        title: 'Recent Actions',
        icon: '🕒',
        color: 'from-teal-500 to-cyan-600'
      }
    ]
  },

  admin: {
    columns: 3,
    gap: 6,
    panels: [
      {
        type: 'stats',
        id: 'system-health',
        title: 'System Health',
        icon: '💚',
        color: 'from-green-500 to-emerald-600'
      },
      {
        type: 'stats',
        id: 'user-count',
        title: 'Total Users',
        icon: '👥',
        color: 'from-blue-500 to-cyan-600'
      },
      {
        type: 'stats',
        id: 'storage-usage',
        title: 'Storage Usage',
        icon: '💾',
        color: 'from-purple-500 to-pink-600'
      },
      {
        type: 'action',
        id: 'admin-actions',
        title: 'Admin Controls',
        icon: '🛠️',
        color: 'from-red-500 to-orange-600'
      },
      {
        type: 'list',
        id: 'system-logs',
        title: 'System Logs',
        icon: '📋',
        color: 'from-gray-500 to-slate-600'
      },
      {
        type: 'custom',
        id: 'maintenance',
        title: 'Maintenance',
        icon: '🔧',
        color: 'from-yellow-500 to-amber-600'
      }
    ]
  }
};

// Hook for easy panel configuration usage
export const usePanelConfig = (configName) => {
  const config = panelConfigs[configName];
  if (!config) {
    console.warn(`Panel configuration '${configName}' not found`);
    return panelConfigs.dashboard; // fallback
  }
  return config;
};

export default PanelManager;