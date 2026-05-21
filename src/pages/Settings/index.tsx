import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { useThemeContext } from '@/styles/theme/ThemeContext';
import {
  Box,
  Container,
  Tabs,
  Tab,
  Card,
  CardContent,
  CardHeader,
  TextField,
  Button,
  Switch,
  FormControlLabel,
  FormGroup,
  Alert,
  Divider,
  Typography,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from '@mui/material';
import {
  SaveAlt as SaveIcon,
  Lock as LockIcon,
  Palette as PaletteIcon,
  NotificationsActive as BellIcon,
  AccountCircle as UserIcon,
} from '@mui/icons-material';
import { useTranslation } from 'react-i18next';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const TabPanel = (props: TabPanelProps) => {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`settings-tabpanel-${index}`}
      aria-labelledby={`settings-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  );
};

export const Settings = () => {
  const { user } = useAuth();
  const { i18n } = useTranslation();
  const { darkMode, toggleDarkMode, compactMode, toggleCompactMode } = useThemeContext();
  const [tabValue, setTabValue] = useState(0);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Profile settings
  const [profile, setProfile] = useState({
    email: user?.email || '',
    firstName: user?.email?.split('@')[0] || '',
    lastName: '',
  });

  // Notification settings
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    pushNotifications: true,
    dailyDigest: false,
    weeklyReport: true,
    marketingEmails: false,
  });

  // Privacy settings
  const [privacy, setPrivacy] = useState({
    profileVisibility: 'private',
    dataAnalytics: true,
    activityLog: true,
  });

  // Language settings
  const [language, setLanguage] = useState(i18n.language || 'en');

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const handleSaveProfile = () => {
    localStorage.setItem('userProfile', JSON.stringify(profile));
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleSaveTheme = () => {
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleSaveNotifications = () => {
    localStorage.setItem('notifications', JSON.stringify(notifications));
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleSavePrivacy = () => {
    localStorage.setItem('privacy', JSON.stringify(privacy));
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleLanguageChange = (newLanguage: string) => {
    setLanguage(newLanguage);
    i18n.changeLanguage(newLanguage);
    localStorage.setItem('language', newLanguage);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" sx={{ mb: 2, fontWeight: 600 }}>
        Settings
      </Typography>
      <Typography variant="body2" sx={{ mb: 3, color: 'text.secondary' }}>
        Manage your account settings and preferences
      </Typography>

      {saveSuccess && (
        <Alert severity="success" sx={{ mb: 3 }}>
          ✓ Settings saved successfully
        </Alert>
      )}

      <Card>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs
            value={tabValue}
            onChange={handleTabChange}
            aria-label="settings tabs"
          >
            <Tab label="Profile" icon={<UserIcon />} iconPosition="start" />
            <Tab label="Theme" icon={<PaletteIcon />} iconPosition="start" />
            <Tab
              label="Notifications"
              icon={<BellIcon />}
              iconPosition="start"
            />
            <Tab label="Privacy" icon={<LockIcon />} iconPosition="start" />
          </Tabs>
        </Box>

        {/* Profile Settings */}
        <TabPanel value={tabValue} index={0}>
          <CardContent sx={{ maxWidth: 600 }}>
            <Typography variant="h6" sx={{ mb: 3 }}>
              Profile Information
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <TextField
                fullWidth
                label="Email"
                value={profile.email}
                disabled
                variant="outlined"
                helperText="Your email cannot be changed"
              />
              <TextField
                fullWidth
                label="First Name"
                value={profile.firstName}
                onChange={(e) =>
                  setProfile({ ...profile, firstName: e.target.value })
                }
                placeholder="Enter first name"
              />
              <TextField
                fullWidth
                label="Last Name"
                value={profile.lastName}
                onChange={(e) =>
                  setProfile({ ...profile, lastName: e.target.value })
                }
                placeholder="Enter last name"
              />
              <FormControl fullWidth>
                <InputLabel>Language</InputLabel>
                <Select
                  value={language}
                  label="Language"
                  onChange={(e) => handleLanguageChange(e.target.value)}
                >
                  <MenuItem value="en">English</MenuItem>
                  <MenuItem value="es">Español</MenuItem>
                  <MenuItem value="fr">Français</MenuItem>
                </Select>
              </FormControl>
              <Button
                variant="contained"
                startIcon={<SaveIcon />}
                onClick={handleSaveProfile}
                sx={{ mt: 2 }}
              >
                Save Profile
              </Button>
            </Box>
          </CardContent>
        </TabPanel>

        {/* Theme Settings */}
        <TabPanel value={tabValue} index={1}>
          <CardContent sx={{ maxWidth: 600 }}>
            <Typography variant="h6" sx={{ mb: 3 }}>
              Display Preferences
            </Typography>
            <FormGroup sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <FormControlLabel
                control={
                  <Switch
                    checked={darkMode}
                    onChange={toggleDarkMode}
                  />
                }
                label="Dark Mode"
              />
              <Typography variant="body2" color="text.secondary">
                Enable dark theme for reduced eye strain
              </Typography>

              <Divider sx={{ my: 2 }} />

              <FormControlLabel
                control={
                  <Switch
                    checked={compactMode}
                    onChange={toggleCompactMode}
                  />
                }
                label="Compact Mode"
              />
              <Typography variant="body2" color="text.secondary">
                Use compact layouts to see more content
              </Typography>

              <Button
                variant="contained"
                startIcon={<SaveIcon />}
                onClick={handleSaveTheme}
                sx={{ mt: 3 }}
              >
                Save Theme Settings
              </Button>
            </FormGroup>
          </CardContent>
        </TabPanel>

        {/* Notification Settings */}
        <TabPanel value={tabValue} index={2}>
          <CardContent sx={{ maxWidth: 600 }}>
            <Typography variant="h6" sx={{ mb: 3 }}>
              Notification Preferences
            </Typography>
            <FormGroup sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <FormControlLabel
                control={
                  <Switch
                    checked={notifications.emailNotifications}
                    onChange={(e) =>
                      setNotifications({
                        ...notifications,
                        emailNotifications: e.target.checked,
                      })
                    }
                  />
                }
                label="Email Notifications"
              />
              <Typography variant="body2" color="text.secondary">
                Receive important updates via email
              </Typography>

              <Divider sx={{ my: 2 }} />

              <FormControlLabel
                control={
                  <Switch
                    checked={notifications.pushNotifications}
                    onChange={(e) =>
                      setNotifications({
                        ...notifications,
                        pushNotifications: e.target.checked,
                      })
                    }
                  />
                }
                label="Push Notifications"
              />
              <Typography variant="body2" color="text.secondary">
                Receive real-time push notifications
              </Typography>

              <Divider sx={{ my: 2 }} />

              <FormControlLabel
                control={
                  <Switch
                    checked={notifications.dailyDigest}
                    onChange={(e) =>
                      setNotifications({
                        ...notifications,
                        dailyDigest: e.target.checked,
                      })
                    }
                  />
                }
                label="Daily Digest"
              />
              <Typography variant="body2" color="text.secondary">
                Get a summary of your daily activity
              </Typography>

              <Divider sx={{ my: 2 }} />

              <FormControlLabel
                control={
                  <Switch
                    checked={notifications.weeklyReport}
                    onChange={(e) =>
                      setNotifications({
                        ...notifications,
                        weeklyReport: e.target.checked,
                      })
                    }
                  />
                }
                label="Weekly Report"
              />
              <Typography variant="body2" color="text.secondary">
                Receive a comprehensive weekly report
              </Typography>

              <Divider sx={{ my: 2 }} />

              <FormControlLabel
                control={
                  <Switch
                    checked={notifications.marketingEmails}
                    onChange={(e) =>
                      setNotifications({
                        ...notifications,
                        marketingEmails: e.target.checked,
                      })
                    }
                  />
                }
                label="Marketing Emails"
              />
              <Typography variant="body2" color="text.secondary">
                Receive promotional content and new features
              </Typography>

              <Button
                variant="contained"
                startIcon={<SaveIcon />}
                onClick={handleSaveNotifications}
                sx={{ mt: 3 }}
              >
                Save Notification Settings
              </Button>
            </FormGroup>
          </CardContent>
        </TabPanel>

        {/* Privacy Settings */}
        <TabPanel value={tabValue} index={3}>
          <CardContent sx={{ maxWidth: 600 }}>
            <Typography variant="h6" sx={{ mb: 3 }}>
              Privacy & Security
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <FormControl fullWidth>
                <InputLabel>Profile Visibility</InputLabel>
                <Select
                  value={privacy.profileVisibility}
                  label="Profile Visibility"
                  onChange={(e) =>
                    setPrivacy({
                      ...privacy,
                      profileVisibility: e.target.value,
                    })
                  }
                >
                  <MenuItem value="public">Public</MenuItem>
                  <MenuItem value="private">Private</MenuItem>
                  <MenuItem value="friends">Friends Only</MenuItem>
                </Select>
              </FormControl>

              <Divider sx={{ my: 2 }} />

              <FormControlLabel
                control={
                  <Switch
                    checked={privacy.dataAnalytics}
                    onChange={(e) =>
                      setPrivacy({ ...privacy, dataAnalytics: e.target.checked })
                    }
                  />
                }
                label="Allow Data Analytics"
              />
              <Typography variant="body2" color="text.secondary">
                Help us improve by sharing usage analytics
              </Typography>

              <Divider sx={{ my: 2 }} />

              <FormControlLabel
                control={
                  <Switch
                    checked={privacy.activityLog}
                    onChange={(e) =>
                      setPrivacy({ ...privacy, activityLog: e.target.checked })
                    }
                  />
                }
                label="Activity Logging"
              />
              <Typography variant="body2" color="text.secondary">
                Keep a log of your account activity
              </Typography>

              <Button
                variant="contained"
                startIcon={<SaveIcon />}
                onClick={handleSavePrivacy}
                sx={{ mt: 3 }}
              >
                Save Privacy Settings
              </Button>
            </Box>
          </CardContent>
        </TabPanel>
      </Card>
    </Container>
  );
};
