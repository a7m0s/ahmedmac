import React from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  Paper,
} from '@mui/material';
import {
  Business,
  EmojiEvents,
  People,
  TrendingUp,
} from '@mui/icons-material';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

function useCountUp(end, duration = 1200) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let startTimestamp = null;
    function step(timestamp) {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setCount(end);
      }
    }
    requestAnimationFrame(step);
  }, [end, duration]);
  return count;
}

const About = () => {
  const { t } = useTranslation();

  const stats = [
    {
      icon: <Business sx={{ fontSize: 40, color: 'primary.main' }} />,
      number: '50+',
      label: t('yearsExperience'),
    },
    {
      icon: <People sx={{ fontSize: 40, color: 'primary.main' }} />,
      number: '10,000+',
      label: t('happyCustomers'),
    },
    {
      icon: <TrendingUp sx={{ fontSize: 40, color: 'primary.main' }} />,
      number: '100+',
      label: t('farmers'),
    },
    {
      icon: <EmojiEvents sx={{ fontSize: 40, color: 'primary.main' }} />,
      number: '24/7',
      label: t('support'),
    },
  ];

  return (
    <Box sx={{ py: 8 }}>
      <Container maxWidth="lg">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Box textAlign="center" mb={6}>
            <Typography variant="h2" component="h1" gutterBottom>
              {t('aboutTitle')}
            </Typography>
            <Typography variant="h5" color="text.secondary" paragraph>
              {t('aboutSubtitle')}
            </Typography>
          </Box>
        </motion.div>

        {/* Stats Section */}
        <Box sx={{ mb: 8 }}>
          <Grid container spacing={4} justifyContent="center">
            <StatCard icon={<Business sx={{ fontSize: 40, color: 'primary.main' }} />} label="Years Experience" end={7} />
            <StatCard icon={<People sx={{ fontSize: 40, color: 'primary.main' }} />} label="Happy Customers" end={1500} />
            <StatCard icon={<TrendingUp sx={{ fontSize: 40, color: 'primary.main' }} />} label="Farmers" end={120} />
            <StatCard icon={<EmojiEvents sx={{ fontSize: 40, color: 'primary.main' }} />} label="Awards" end={12} />
          </Grid>
        </Box>

        {/* Mission Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Paper elevation={2} sx={{ p: 4, mb: 6 }}>
            <Typography variant="h3" component="h2" gutterBottom>
              {t('ourMission')}
            </Typography>
            <Typography variant="body1" paragraph>
              {t('missionDescription')}
            </Typography>
            <Typography variant="body1">
              {t('missionDescription2')}
            </Typography>
          </Paper>
        </motion.div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Typography variant="h3" component="h2" gutterBottom mb={4}>
            {t('ourValues')}
          </Typography>
          <Grid container spacing={4}>
            <Grid item xs={12} md={6}>
              <Card sx={{ height: '100%' }}>
                <CardContent>
                  <Typography variant="h5" component="h3" gutterBottom>
                    {t('sustainability')}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {t('sustainabilityDesc')}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Card sx={{ height: '100%' }}>
                <CardContent>
                  <Typography variant="h5" component="h3" gutterBottom>
                    {t('quality')}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {t('qualityDesc')}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Card sx={{ height: '100%' }}>
                <CardContent>
                  <Typography variant="h5" component="h3" gutterBottom>
                    {t('community')}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {t('communityDesc')}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Card sx={{ height: '100%' }}>
                <CardContent>
                  <Typography variant="h5" component="h3" gutterBottom>
                    {t('innovation')}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {t('innovationDesc')}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </motion.div>
      </Container>
    </Box>
  );
};

function StatCard({ icon, label, end }) {
  const count = useCountUp(end, 1200);
  return (
    <Grid item xs={12} sm={6} md={3}>
      <Card sx={{ textAlign: 'center', height: '100%' }}>
        <CardContent>
          <Box mb={2}>{icon}</Box>
          <Typography variant="h3" component="div" gutterBottom>
            {count}+
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {label}
          </Typography>
        </CardContent>
      </Card>
    </Grid>
  );
}

export default About; 