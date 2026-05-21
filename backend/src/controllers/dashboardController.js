export const getStats = async (
  req,
  res
) => {

  try {

    res.json({
      totalUsers: 1250,
      activeUsers: 843,
      revenue: 45230,
      growth: 12.5,
    });

  } catch (error) {

    res.status(500).json({
      message: 'Server error',
    });
  }
};

export const getChartData = async (
  req,
  res
) => {

  try {

    res.json([
      {
        date: 'Mon',
        value: 120,
      },
      {
        date: 'Tue',
        value: 180,
      },
      {
        date: 'Wed',
        value: 140,
      },
      {
        date: 'Thu',
        value: 220,
      },
      {
        date: 'Fri',
        value: 260,
      },
    ]);

  } catch (error) {

    res.status(500).json({
      message: 'Server error',
    });
  }
};

export const getRecentActivity =
  async (req, res) => {

    try {

      res.json([
        {
          id: 1,
          action: 'User Login',
          user: 'Admin',
        },

        {
          id: 2,
          action: 'Generated Report',
          user: 'Manager',
        },
      ]);

    } catch (error) {

      res.status(500).json({
        message: 'Server error',
      });
    }
  };

export const getReports = async (
  req,
  res
) => {

  try {

    res.json([
      {
        id: 1,
        name: 'Monthly Sales',
        status: 'completed',
      },

      {
        id: 2,
        name: 'Revenue Analytics',
        status: 'processing',
      },
    ]);

  } catch (error) {

    res.status(500).json({
      message: 'Server error',
    });
  }
};