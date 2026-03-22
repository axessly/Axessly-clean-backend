const dashboard = {
  totalUsers: 5,
  activeUsers: 4,
  inactiveUsers: 1,
  roles: {
    admin: 1,
    moderator: 1,
    user: 3,
  },
  serverStatus: 'healthy',
  uptime: process.uptime ? process.uptime() : 0,
};

module.exports = dashboard;
