import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Analytics = ({ user }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [timeRange, setTimeRange] = useState('week');
  const [loading, setLoading] = useState(true);
  const [chartData, setChartData] = useState({});
  
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.1 
      } 
    }
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 24
      }
    }
  };

  // Mock data for charts
  useEffect(() => {
    // Simulate API call to fetch analytics data
    setTimeout(() => {
      setChartData({
        overview: generateOverviewData(timeRange),
        attendance: generateAttendanceData(timeRange),
        engagement: generateEngagementData(timeRange),
        performance: generatePerformanceData(timeRange)
      });
      setLoading(false);
    }, 1000);
  }, [timeRange]);

  // Generate mock data based on time range
  const generateOverviewData = (range) => {
    const days = range === 'week' ? 7 : range === 'month' ? 30 : 90;
    const labels = Array.from({ length: days }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (days - i - 1));
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    });
    
    return {
      labels,
      datasets: [
        {
          label: 'Active Users',
          data: Array.from({ length: days }, () => Math.floor(Math.random() * 100) + 50),
          color: 'blue'
        },
        {
          label: 'News Submissions',
          data: Array.from({ length: days }, () => Math.floor(Math.random() * 20) + 5),
          color: 'green'
        },
        {
          label: 'Messages Sent',
          data: Array.from({ length: days }, () => Math.floor(Math.random() * 200) + 100),
          color: 'purple'
        }
      ]
    };
  };

  const generateAttendanceData = (range) => {
    const days = range === 'week' ? 7 : range === 'month' ? 30 : 90;
    const labels = Array.from({ length: days }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (days - i - 1));
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    });
    
    return {
      labels,
      datasets: [
        {
          label: 'Attendance Rate',
          data: Array.from({ length: days }, () => Math.floor(Math.random() * 30) + 70), // 70-100%
          color: 'blue'
        },
        {
          label: 'Late Arrivals',
          data: Array.from({ length: days }, () => Math.floor(Math.random() * 15) + 5),
          color: 'orange'
        }
      ],
      summary: {
        averageAttendance: Math.floor(Math.random() * 15) + 85, // 85-100%
        totalSessions: Math.floor(Math.random() * 50) + 100,
        perfectAttendance: Math.floor(Math.random() * 20) + 10
      }
    };
  };

  const generateEngagementData = (range) => {
    return {
      summary: {
        averageSessionTime: Math.floor(Math.random() * 20) + 10, // 10-30 minutes
        mostActiveHour: `${Math.floor(Math.random() * 6) + 9}:00 ${Math.random() > 0.5 ? 'AM' : 'PM'}`,
        mostActiveDay: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'][Math.floor(Math.random() * 5)]
      },
      topContent: [
        { title: 'End of Year Celebration', views: Math.floor(Math.random() * 500) + 1000 },
        { title: 'New Curriculum Announcement', views: Math.floor(Math.random() * 500) + 800 },
        { title: 'Campus Renovation Updates', views: Math.floor(Math.random() * 500) + 600 },
        { title: 'Student Achievement Awards', views: Math.floor(Math.random() * 500) + 400 },
        { title: 'Faculty Spotlight: Dr. Johnson', views: Math.floor(Math.random() * 500) + 200 }
      ],
      userActivity: {
        labels: ['News', 'Messages', 'Attendance', 'Profile', 'Settings'],
        data: [Math.random() * 30 + 20, Math.random() * 30 + 15, Math.random() * 20 + 10, Math.random() * 15 + 5, Math.random() * 10 + 5]
      }
    };
  };

  const generatePerformanceData = (range) => {
    return {
      systemHealth: {
        uptime: 99.98,
        responseTime: Math.random() * 200 + 100, // 100-300ms
        errorRate: Math.random() * 0.5, // 0-0.5%
        serverLoad: Math.random() * 30 + 20 // 20-50%
      },
      browserUsage: [
        { name: 'Chrome', percentage: Math.random() * 30 + 50 }, // 50-80%
        { name: 'Firefox', percentage: Math.random() * 15 + 10 }, // 10-25%
        { name: 'Safari', percentage: Math.random() * 10 + 5 }, // 5-15%
        { name: 'Edge', percentage: Math.random() * 8 + 2 }, // 2-10%
        { name: 'Others', percentage: Math.random() * 5 } // 0-5%
      ],
      deviceUsage: [
        { name: 'Desktop', percentage: Math.random() * 30 + 40 }, // 40-70%
        { name: 'Mobile', percentage: Math.random() * 20 + 20 }, // 20-40%
        { name: 'Tablet', percentage: Math.random() * 10 + 5 } // 5-15%
      ]
    };
  };

  // Render chart based on data
  const renderChart = (data, type) => {
    if (!data || loading) {
      return (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      );
    }

    if (type === 'line' && data.labels && data.datasets) {
      // Simple line chart visualization
      const maxValue = Math.max(...data.datasets.flatMap(dataset => dataset.data)) * 1.1;
      
      return (
        <div className="relative h-64">
          {/* Y-axis */}
          <div className="absolute left-0 top-0 bottom-0 w-12 flex flex-col justify-between text-xs text-gray-500">
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-center">
                <span>{Math.round(maxValue * (4 - i) / 4)}</span>
              </div>
            ))}
          </div>
          
          {/* Chart area */}
          <div className="absolute left-12 right-0 top-0 bottom-0 border-l border-b border-gray-200">
            {/* Horizontal grid lines */}
            {[0, 1, 2, 3, 4].map((i) => (
              <div 
                key={i} 
                className="absolute left-0 right-0 border-t border-gray-100" 
                style={{ top: `${i * 25}%` }}
              ></div>
            ))}
            
            {/* Datasets */}
            {data.datasets.map((dataset, datasetIndex) => {
              const points = dataset.data.map((value, i) => {
                const x = `${(i / (data.labels.length - 1)) * 100}%`;
                const y = `${100 - (value / maxValue) * 100}%`;
                return { x, y, value };
              });
              
              return (
                <div key={datasetIndex} className="absolute inset-0">
                  {/* Line */}
                  <svg className="absolute inset-0 overflow-visible">
                    <path
                      d={points.map((point, i) => `${i === 0 ? 'M' : 'L'} ${point.x} ${point.y}`).join(' ')}
                      fill="none"
                      stroke={dataset.color}
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  
                  {/* Points */}
                  {points.map((point, i) => (
                    <div 
                      key={i}
                      className={`absolute w-2 h-2 rounded-full bg-${dataset.color}-500 transform -translate-x-1 -translate-y-1`}
                      style={{ left: point.x, top: point.y }}
                      title={`${dataset.label}: ${point.value}`}
                    ></div>
                  ))}
                </div>
              );
            })}
            
            {/* X-axis labels */}
            <div className="absolute left-0 right-0 bottom-0 transform translate-y-6 flex justify-between text-xs text-gray-500">
              {data.labels.filter((_, i) => i % Math.ceil(data.labels.length / 7) === 0).map((label, i) => (
                <div key={i}>{label}</div>
              ))}
            </div>
          </div>
        </div>
      );
    }
    
    if (type === 'bar' && data.userActivity) {
      return (
        <div className="h-64 flex items-end justify-around space-x-4 pt-8 pb-8">
          {data.userActivity.labels.map((label, i) => {
            const height = `${data.userActivity.data[i]}%`;
            const colors = ['bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-yellow-500', 'bg-red-500'];
            
            return (
              <div key={i} className="flex flex-col items-center">
                <div 
                  className={`${colors[i % colors.length]} rounded-t-lg w-12 transition-all duration-500`} 
                  style={{ height }}
                ></div>
                <div className="text-xs text-gray-600 mt-2">{label}</div>
              </div>
            );
          })}
        </div>
      );
    }
    
    if (type === 'doughnut' && data.length) {
      return (
        <div className="flex items-center justify-center space-x-8">
          <div className="relative w-40 h-40">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              {data.reduce((acc, item, i) => {
                const colors = ['#3B82F6', '#10B981', '#8B5CF6', '#F59E0B', '#EF4444'];
                const startAngle = acc.angle;
                const angle = (item.percentage / 100) * 360;
                const endAngle = startAngle + angle;
                
                const x1 = 50 + 40 * Math.cos((startAngle - 90) * Math.PI / 180);
                const y1 = 50 + 40 * Math.sin((startAngle - 90) * Math.PI / 180);
                const x2 = 50 + 40 * Math.cos((endAngle - 90) * Math.PI / 180);
                const y2 = 50 + 40 * Math.sin((endAngle - 90) * Math.PI / 180);
                
                const largeArcFlag = angle > 180 ? 1 : 0;
                
                const pathData = [
                  `M 50 50`,
                  `L ${x1} ${y1}`,
                  `A 40 40 0 ${largeArcFlag} 1 ${x2} ${y2}`,
                  `Z`
                ].join(' ');
                
                acc.paths.push(
                  <path 
                    key={i} 
                    d={pathData} 
                    fill={colors[i % colors.length]}
                    stroke="#fff"
                    strokeWidth="1"
                  />
                );
                
                acc.angle = endAngle;
                return acc;
              }, { paths: [], angle: 0 }).paths}
              <circle cx="50" cy="50" r="25" fill="white" />
            </svg>
          </div>
          
          <div className="space-y-2">
            {data.map((item, i) => {
              const colors = ['bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-yellow-500', 'bg-red-500'];
              
              return (
                <div key={i} className="flex items-center space-x-2">
                  <div className={`w-3 h-3 ${colors[i % colors.length]} rounded-full`}></div>
                  <div className="text-sm">
                    <span className="font-medium">{item.name}</span>
                    <span className="text-gray-500 ml-2">{item.percentage.toFixed(1)}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }
    
    return null;
  };

  const renderOverviewTab = () => {
    const data = chartData.overview;
    
    return (
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6"
      >
        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card-3d bg-white/30 backdrop-blur-xl p-6 rounded-xl border border-white/50 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Active Users</h3>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-bold">{Math.floor(Math.random() * 500) + 1500}</span>
              <span className="text-sm text-green-500">+{Math.floor(Math.random() * 10) + 5}%</span>
            </div>
            <p className="text-sm text-gray-500 mt-1">vs. previous {timeRange}</p>
          </div>
          
          <div className="card-3d bg-white/30 backdrop-blur-xl p-6 rounded-xl border border-white/50 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">News Submissions</h3>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-bold">{Math.floor(Math.random() * 100) + 200}</span>
              <span className="text-sm text-green-500">+{Math.floor(Math.random() * 15) + 10}%</span>
            </div>
            <p className="text-sm text-gray-500 mt-1">vs. previous {timeRange}</p>
          </div>
          
          <div className="card-3d bg-white/30 backdrop-blur-xl p-6 rounded-xl border border-white/50 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Messages Sent</h3>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-bold">{Math.floor(Math.random() * 1000) + 3000}</span>
              <span className="text-sm text-red-500">-{Math.floor(Math.random() * 5) + 1}%</span>
            </div>
            <p className="text-sm text-gray-500 mt-1">vs. previous {timeRange}</p>
          </div>
        </motion.div>
        
        <motion.div variants={itemVariants} className="card-3d bg-white/30 backdrop-blur-xl p-6 rounded-xl border border-white/50 shadow-lg">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Activity Trends</h3>
            <div className="flex space-x-2">
              {data?.datasets?.map((dataset, i) => (
                <div key={i} className="flex items-center space-x-1">
                  <div className={`w-3 h-3 bg-${dataset.color}-500 rounded-full`}></div>
                  <span className="text-xs text-gray-600">{dataset.label}</span>
                </div>
              ))}
            </div>
          </div>
          {renderChart(data, 'line')}
        </motion.div>
      </motion.div>
    );
  };

  const renderAttendanceTab = () => {
    const data = chartData.attendance;
    
    return (
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6"
      >
        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card-3d bg-white/30 backdrop-blur-xl p-6 rounded-xl border border-white/50 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Average Attendance</h3>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-bold">{data?.summary?.averageAttendance || 0}%</span>
              <span className="text-sm text-green-500">+{Math.floor(Math.random() * 5) + 1}%</span>
            </div>
            <p className="text-sm text-gray-500 mt-1">vs. previous {timeRange}</p>
          </div>
          
          <div className="card-3d bg-white/30 backdrop-blur-xl p-6 rounded-xl border border-white/50 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Total Sessions</h3>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-bold">{data?.summary?.totalSessions || 0}</span>
            </div>
            <p className="text-sm text-gray-500 mt-1">this {timeRange}</p>
          </div>
          
          <div className="card-3d bg-white/30 backdrop-blur-xl p-6 rounded-xl border border-white/50 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Perfect Attendance</h3>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-bold">{data?.summary?.perfectAttendance || 0}</span>
              <span className="text-sm text-gray-500">students</span>
            </div>
            <p className="text-sm text-gray-500 mt-1">this {timeRange}</p>
          </div>
        </motion.div>
        
        <motion.div variants={itemVariants} className="card-3d bg-white/30 backdrop-blur-xl p-6 rounded-xl border border-white/50 shadow-lg">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Attendance Trends</h3>
            <div className="flex space-x-2">
              {data?.datasets?.map((dataset, i) => (
                <div key={i} className="flex items-center space-x-1">
                  <div className={`w-3 h-3 bg-${dataset.color}-500 rounded-full`}></div>
                  <span className="text-xs text-gray-600">{dataset.label}</span>
                </div>
              ))}
            </div>
          </div>
          {renderChart(data, 'line')}
        </motion.div>
      </motion.div>
    );
  };

  const renderEngagementTab = () => {
    const data = chartData.engagement;
    
    return (
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6"
      >
        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card-3d bg-white/30 backdrop-blur-xl p-6 rounded-xl border border-white/50 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Avg. Session Time</h3>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-bold">{data?.summary?.averageSessionTime || 0}</span>
              <span className="text-sm text-gray-500">minutes</span>
            </div>
            <p className="text-sm text-gray-500 mt-1">per user</p>
          </div>
          
          <div className="card-3d bg-white/30 backdrop-blur-xl p-6 rounded-xl border border-white/50 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Most Active Hour</h3>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-bold">{data?.summary?.mostActiveHour || '12:00 PM'}</span>
            </div>
            <p className="text-sm text-gray-500 mt-1">peak activity time</p>
          </div>
          
          <div className="card-3d bg-white/30 backdrop-blur-xl p-6 rounded-xl border border-white/50 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Most Active Day</h3>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-bold">{data?.summary?.mostActiveDay || 'Monday'}</span>
            </div>
            <p className="text-sm text-gray-500 mt-1">highest engagement</p>
          </div>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div variants={itemVariants} className="card-3d bg-white/30 backdrop-blur-xl p-6 rounded-xl border border-white/50 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Top Content</h3>
            <div className="space-y-3">
              {data?.topContent?.map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-gray-600">{i + 1}.</span>
                    <span className="text-sm">{item.title}</span>
                  </div>
                  <span className="text-sm text-gray-500">{item.views.toLocaleString()} views</span>
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div variants={itemVariants} className="card-3d bg-white/30 backdrop-blur-xl p-6 rounded-xl border border-white/50 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Feature Usage</h3>
            {renderChart(data, 'bar')}
          </motion.div>
        </div>
      </motion.div>
    );
  };

  const renderPerformanceTab = () => {
    const data = chartData.performance;
    
    return (
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6"
      >
        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="card-3d bg-white/30 backdrop-blur-xl p-6 rounded-xl border border-white/50 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Uptime</h3>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-bold">{data?.systemHealth?.uptime.toFixed(2)}%</span>
            </div>
            <p className="text-sm text-gray-500 mt-1">last 30 days</p>
          </div>
          
          <div className="card-3d bg-white/30 backdrop-blur-xl p-6 rounded-xl border border-white/50 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Response Time</h3>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-bold">{data?.systemHealth?.responseTime.toFixed(0)}</span>
              <span className="text-sm text-gray-500">ms</span>
            </div>
            <p className="text-sm text-gray-500 mt-1">average</p>
          </div>
          
          <div className="card-3d bg-white/30 backdrop-blur-xl p-6 rounded-xl border border-white/50 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Error Rate</h3>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-bold">{data?.systemHealth?.errorRate.toFixed(2)}%</span>
            </div>
            <p className="text-sm text-gray-500 mt-1">last 24 hours</p>
          </div>
          
          <div className="card-3d bg-white/30 backdrop-blur-xl p-6 rounded-xl border border-white/50 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Server Load</h3>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-bold">{data?.systemHealth?.serverLoad.toFixed(1)}%</span>
            </div>
            <p className="text-sm text-gray-500 mt-1">current</p>
          </div>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div variants={itemVariants} className="card-3d bg-white/30 backdrop-blur-xl p-6 rounded-xl border border-white/50 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Browser Usage</h3>
            {renderChart(data?.browserUsage, 'doughnut')}
          </motion.div>
          
          <motion.div variants={itemVariants} className="card-3d bg-white/30 backdrop-blur-xl p-6 rounded-xl border border-white/50 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Device Usage</h3>
            {renderChart(data?.deviceUsage, 'doughnut')}
          </motion.div>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-4xl font-bold gradient-primary bg-clip-text text-transparent mb-2">
          📊 Analytics
        </h1>
        <p className="text-gray-600">Insights and performance metrics</p>
      </motion.div>

      {/* Time Range Selector */}
      <div className="mb-8 flex justify-between items-center">
        <div className="flex space-x-4">
          {['week', 'month', 'quarter'].map((range) => (
            <motion.button
              key={range}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setTimeRange(range)}
              className={`px-6 py-3 rounded-xl font-medium backdrop-blur-xl border border-white/50 transition-all duration-300 ${timeRange === range ? 'bg-white/70 shadow-lg' : 'bg-white/30 shadow'}`}
            >
              {range.charAt(0).toUpperCase() + range.slice(1)}
            </motion.button>
          ))}
        </div>
        
        <motion.button
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          className="px-4 py-2 rounded-lg bg-blue-500 text-white shadow-md hover:bg-blue-600 transition-all duration-300 flex items-center space-x-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          <span>Export Data</span>
        </motion.button>
      </div>

      {/* Analytics Tabs */}
      <div className="mb-8 flex space-x-4 overflow-x-auto pb-2">
        {['overview', 'attendance', 'engagement', 'performance'].map((tab) => (
          <motion.button
            key={tab}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 rounded-xl font-medium backdrop-blur-xl border border-white/50 transition-all duration-300 whitespace-nowrap ${activeTab === tab ? 'bg-white/70 shadow-lg' : 'bg-white/30 shadow'}`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </motion.button>
        ))}
      </div>

      {/* Analytics Content */}
      <div className="bg-white/30 backdrop-blur-xl rounded-xl border border-white/50 p-6 shadow-lg">
        {activeTab === 'overview' && renderOverviewTab()}
        {activeTab === 'attendance' && renderAttendanceTab()}
        {activeTab === 'engagement' && renderEngagementTab()}
        {activeTab === 'performance' && renderPerformanceTab()}
      </div>
    </div>
  );
};

export default Analytics;