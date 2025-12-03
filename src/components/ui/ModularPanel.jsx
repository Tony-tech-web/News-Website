import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ModularPanel = ({ 
  title, 
  icon, 
  children, 
  className = '', 
  headerColor = 'from-blue-500 to-purple-600',
  expandable = false,
  defaultExpanded = true,
  actions = [],
  loading = false
}) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const [isHovered, setIsHovered] = useState(false);

  const panelVariants = {
    collapsed: {
      height: 'auto',
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 30
      }
    },
    expanded: {
      height: 'auto',
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 30
      }
    }
  };

  const contentVariants = {
    collapsed: {
      opacity: 0,
      height: 0,
      transition: {
        duration: 0.3
      }
    },
    expanded: {
      opacity: 1,
      height: 'auto',
      transition: {
        duration: 0.3,
        delay: 0.1
      }
    }
  };

  const headerVariants = {
    idle: {
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 17
      }
    },
    hover: {
      scale: 1.02,
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 17
      }
    }
  };

  return (
    <motion.div
      variants={panelVariants}
      animate={isExpanded ? 'expanded' : 'collapsed'}
      className={`bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg border border-white/30 overflow-hidden ${className}`}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      {/* Panel Header */}
      <motion.div
        variants={headerVariants}
        animate={isHovered ? 'hover' : 'idle'}
        className={`relative bg-gradient-to-r ${headerColor} p-6 text-white`}
      >
        {/* Animated background particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white/30 rounded-full"
              animate={{
                x: [0, Math.random() * 100 - 50],
                y: [0, Math.random() * 100 - 50],
                opacity: [0, 1, 0],
                scale: [0, 1, 0]
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
            />
          ))}
        </div>

        <div className="relative flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {icon && (
              <motion.div
                animate={{
                  rotate: isHovered ? [0, -10, 10, 0] : 0,
                  scale: isHovered ? 1.1 : 1
                }}
                transition={{ duration: 0.3 }}
                className="text-2xl"
              >
                {icon}
              </motion.div>
            )}
            <div>
              <h3 className="text-xl font-bold">{title}</h3>
              {loading && (
                <motion.div
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="text-sm opacity-80"
                >
                  Loading...
                </motion.div>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {/* Action buttons */}
            {actions.map((action, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                onClick={action.onClick}
                className={`p-2 rounded-full bg-white/20 hover:bg-white/30 transition-all duration-200 ${action.className || ''}`}
                title={action.tooltip}
              >
                <span className="text-lg">{action.icon}</span>
              </motion.button>
            ))}

            {/* Expand/Collapse button */}
            {expandable && (
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsExpanded(!isExpanded)}
                className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition-all duration-200"
              >
                <motion.span
                  animate={{ rotate: isExpanded ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="block text-lg"
                >
                  ▼
                </motion.span>
              </motion.button>
            )}
          </div>
        </div>
      </motion.div>

      {/* Panel Content */}
      <AnimatePresence>
        {(!expandable || isExpanded) && (
          <motion.div
            variants={contentVariants}
            initial={expandable ? 'collapsed' : 'expanded'}
            animate="expanded"
            exit="collapsed"
            className="overflow-hidden"
          >
            <div className="p-6">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

// Panel Grid Component for organizing multiple panels
export const PanelGrid = ({ children, columns = 'auto', gap = 6, className = '' }) => {
  const gridCols = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
    auto: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
  };

  const gapClass = `gap-${gap}`;

  return (
    <div className={`grid ${gridCols[columns]} ${gapClass} ${className}`}>
      {children}
    </div>
  );
};

// Specialized Panel Components
export const StatsPanel = ({ title, value, change, icon, color = 'from-blue-500 to-purple-600' }) => (
  <ModularPanel
    title={title}
    icon={icon}
    headerColor={color}
    className="text-center"
  >
    <div className="space-y-4">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 300, delay: 0.2 }}
        className="text-4xl font-bold text-gray-800"
      >
        {value}
      </motion.div>
      {change && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className={`text-sm font-medium ${
            change.startsWith('+') ? 'text-green-600' : 'text-red-600'
          }`}
        >
          {change} from last period
        </motion.div>
      )}
    </div>
  </ModularPanel>
);

export const ActionPanel = ({ title, description, actions, icon, color = 'from-green-500 to-emerald-600' }) => (
  <ModularPanel
    title={title}
    icon={icon}
    headerColor={color}
  >
    <div className="space-y-4">
      {description && (
        <p className="text-gray-600">{description}</p>
      )}
      <div className="flex flex-wrap gap-3">
        {actions.map((action, index) => (
          <motion.button
            key={index}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={action.onClick}
            className={`px-4 py-2 rounded-full font-medium shadow-lg transition-all duration-300 ${
              action.primary
                ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {action.icon && <span className="mr-2">{action.icon}</span>}
            {action.label}
          </motion.button>
        ))}
      </div>
    </div>
  </ModularPanel>
);

export const ListPanel = ({ title, items, icon, color = 'from-indigo-500 to-blue-600', emptyMessage = 'No items to display' }) => (
  <ModularPanel
    title={title}
    icon={icon}
    headerColor={color}
    expandable={items.length > 5}
    defaultExpanded={items.length <= 5}
  >
    <div className="space-y-3">
      {items.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <div className="text-4xl mb-2">📭</div>
          <p>{emptyMessage}</p>
        </div>
      ) : (
        items.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02, x: 4 }}
            className="p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all duration-200 cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h4 className="font-medium text-gray-800">{item.title}</h4>
                {item.subtitle && (
                  <p className="text-sm text-gray-600">{item.subtitle}</p>
                )}
              </div>
              {item.action && (
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={item.action.onClick}
                  className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                >
                  {item.action.label}
                </motion.button>
              )}
            </div>
          </motion.div>
        ))
      )}
    </div>
  </ModularPanel>
);

export default ModularPanel;