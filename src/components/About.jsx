import { Box, Container, Typography, Grid, Paper } from '@mui/material';
import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

function useCountUp(end, duration = 1200) {
  const [count, setCount] = useState(0);
  const start = 0;
  useEffect(() => {
    let startTimestamp = null;
    function step(timestamp) {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * (end - start) + start));
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setCount(end);
      }
    }
    requestAnimationFrame(step);
    // eslint-disable-next-line
  }, [end, duration]);
  return count;
}

function About() {
  return (
    <Box
      id="about"
      component={motion.div}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      sx={{
        py: 8,
        backgroundColor: 'background.default',
      }}
    >
      <Container>
        <Typography
          variant="h2"
          component="h2"
          align="center"
          sx={{
            mb: 6,
            fontWeight: 'bold',
          }}
        >
          About Me
        </Typography>
        {/* Stats Section */}
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 6, mb: 6 }}>
          <Stat label="Years Experience" end={5} />
          <Stat label="Projects" end={20} />
          <Stat label="Clients" end={12} />
        </Box>
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Paper
              component={motion.div}
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              elevation={3}
              sx={{
                p: 4,
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <Typography variant="h5" gutterBottom>
                Who I Am
              </Typography>
              <Typography paragraph>
                I am a passionate Full Stack Developer with a strong foundation in web development
                and a keen eye for creating elegant solutions to complex problems. With years of
                experience in building modern web applications, I specialize in creating responsive,
                user-friendly interfaces and robust backend systems.
              </Typography>
              <Typography paragraph>
                My journey in software development has equipped me with a comprehensive
                understanding of both front-end and back-end technologies, allowing me to
                deliver end-to-end solutions that meet the highest standards of quality and
                performance.
              </Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} md={6}>
            <Paper
              component={motion.div}
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              elevation={3}
              sx={{
                p: 4,
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <Typography variant="h5" gutterBottom>
                What I Do
              </Typography>
              <Typography paragraph>
                As a Full Stack Developer, I work on:
              </Typography>
              <Typography component="ul" sx={{ pl: 2 }}>
                <Typography component="li" paragraph>
                  Developing responsive and interactive web applications
                </Typography>
                <Typography component="li" paragraph>
                  Building scalable backend systems and APIs
                </Typography>
                <Typography component="li" paragraph>
                  Implementing modern UI/UX designs
                </Typography>
                <Typography component="li" paragraph>
                  Optimizing application performance
                </Typography>
                <Typography component="li" paragraph>
                  Writing clean, maintainable code
                </Typography>
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

// Stat component for animated numbers
function Stat({ label, end }) {
  const count = useCountUp(end, 1200);
  return (
    <Box sx={{ textAlign: 'center' }}>
      <Typography variant="h3" sx={{ fontWeight: 700, color: 'primary.main' }}>{count}+</Typography>
      <Typography variant="subtitle1" color="text.secondary">{label}</Typography>
    </Box>
  );
}

export default About; 