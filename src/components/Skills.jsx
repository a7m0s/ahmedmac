import { Box, Container, Typography, Grid, Paper, LinearProgress } from '@mui/material';
import { motion } from 'framer-motion';

const skills = [
  { name: 'React', level: 90 },
  { name: 'JavaScript', level: 85 },
  { name: 'Node.js', level: 80 },
  { name: 'Python', level: 75 },
  { name: 'SQL', level: 85 },
  { name: 'HTML/CSS', level: 90 },
];

const technologies = [
  'React', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL',
  'Docker', 'AWS', 'Git', 'REST APIs', 'GraphQL',
  'TypeScript', 'Redux', 'Material-UI', 'Tailwind CSS',
];

function Skills() {
  return (
    <Box
      id="skills"
      component={motion.div}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      sx={{
        py: 8,
        backgroundColor: 'background.paper',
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
          Skills & Expertise
        </Typography>
        
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Paper
              component={motion.div}
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              elevation={3}
              sx={{ p: 4 }}
            >
              <Typography variant="h5" gutterBottom>
                Core Skills
              </Typography>
              {skills.map((skill) => (
                <Box key={skill.name} sx={{ mb: 3 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body1">{skill.name}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {skill.level}%
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={skill.level}
                    sx={{
                      height: 8,
                      borderRadius: 4,
                      backgroundColor: 'grey.200',
                      '& .MuiLinearProgress-bar': {
                        borderRadius: 4,
                      },
                    }}
                  />
                </Box>
              ))}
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
              sx={{ p: 4 }}
            >
              <Typography variant="h5" gutterBottom>
                Technologies
              </Typography>
              <Box
                sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 2,
                }}
              >
                {technologies.map((tech) => (
                  <Paper
                    key={tech}
                    sx={{
                      p: 1.5,
                      backgroundColor: 'primary.main',
                      color: 'white',
                      borderRadius: 2,
                    }}
                  >
                    {tech}
                  </Paper>
                ))}
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

export default Skills; 