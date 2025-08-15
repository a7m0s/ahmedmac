import { Box, Container, Typography, Button, IconButton } from '@mui/material';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import Background3D from './Background3D';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import TwitterIcon from '@mui/icons-material/Twitter';

gsap.registerPlugin(ScrollTrigger);

function Hero() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  useEffect(() => {
    const tl = gsap.timeline();
    
    tl.to('.hero-content', {
      opacity: 1,
      y: 0,
      duration: 1.5,
      ease: 'power4.out',
    })
    .from('.social-icons .icon', {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power3.out',
    }, '-=0.5')
    .from('.scroll-indicator', {
      y: 20,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
    }, '-=0.5');
  }, []);

  const scrollToProjects = () => {
    const projectsSection = document.querySelector('#projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollDown = () => {
    const aboutSection = document.querySelector('#about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Box
      ref={heroRef}
      sx={{
        width: '100vw',
        height: '100vh',
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(45deg, #12005e 30%, #4a148c 90%)',
        color: 'white',
        marginLeft: 'calc(-50vw + 50%)',
        marginRight: 'calc(-50vw + 50%)',
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 1] }}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          opacity: 0.7,
        }}
      >
        <Background3D />
      </Canvas>

      <Container
        sx={{
          position: 'relative',
          zIndex: 1,
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          pt: 8,
        }}
      >
        <Box
          className="hero-content"
          sx={{
            opacity: 0,
            transform: 'translateY(20px)',
            textAlign: 'center',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Typography
              variant="h1"
              component="h1"
              sx={{
                fontSize: { xs: '2.5rem', md: '5.5rem' },
                fontWeight: 800,
                mb: 2,
                background: 'linear-gradient(45deg, #fff 30%, #ff4081 90%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                textShadow: '0 2px 10px rgba(0,0,0,0.3)',
              }}
            >
              Hi, I'm Ahmed
            </Typography>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Typography
              variant="h2"
              component="h2"
              sx={{
                fontSize: { xs: '1.5rem', md: '3rem' },
                mb: 4,
                opacity: 0.9,
                fontWeight: 300,
                letterSpacing: '2px',
              }}
            >
              Full Stack Developer
            </Typography>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <Typography
              variant="h5"
              sx={{
                mb: 4,
                opacity: 0.8,
                maxWidth: '600px',
                mx: 'auto',
                fontWeight: 300,
                fontSize: '1.2rem',
                lineHeight: 1.8,
              }}
            >
              I create beautiful and functional web applications
              with modern technologies and best practices.
            </Typography>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <Button
              variant="contained"
              size="large"
              onClick={scrollToProjects}
              sx={{
                backgroundColor: '#ff4081',
                color: 'white',
                '&:hover': {
                  backgroundColor: '#ff79b0',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 8px 30px rgba(255,64,129,0.3)',
                },
                mr: 2,
                px: 4,
                py: 1.5,
                borderRadius: '30px',
                textTransform: 'none',
                fontSize: '1.1rem',
                boxShadow: '0 4px 20px rgba(255,64,129,0.3)',
                transition: 'all 0.3s ease',
              }}
            >
              View Projects
            </Button>
            <Button
              variant="outlined"
              size="large"
              onClick={scrollToContact}
              sx={{
                borderColor: '#ff4081',
                color: '#ff4081',
                '&:hover': {
                  borderColor: '#ff79b0',
                  backgroundColor: 'rgba(255,64,129,0.1)',
                  transform: 'translateY(-2px)',
                },
                px: 4,
                py: 1.5,
                borderRadius: '30px',
                textTransform: 'none',
                fontSize: '1.1rem',
                transition: 'all 0.3s ease',
              }}
            >
              Contact Me
            </Button>
          </motion.div>

          <Box
            className="social-icons"
            sx={{
              mt: 4,
              display: 'flex',
              justifyContent: 'center',
              gap: 2,
            }}
          >
            <IconButton
              className="icon"
              onClick={() => window.open('https://github.com/yourusername', '_blank')}
              sx={{
                color: 'white',
                '&:hover': {
                  color: '#ff4081',
                  transform: 'translateY(-3px)',
                },
                transition: 'all 0.3s ease',
              }}
            >
              <GitHubIcon />
            </IconButton>
            <IconButton
              className="icon"
              onClick={() => window.open('https://linkedin.com/in/yourusername', '_blank')}
              sx={{
                color: 'white',
                '&:hover': {
                  color: '#ff4081',
                  transform: 'translateY(-3px)',
                },
                transition: 'all 0.3s ease',
              }}
            >
              <LinkedInIcon />
            </IconButton>
            <IconButton
              className="icon"
              onClick={() => window.open('https://twitter.com/yourusername', '_blank')}
              sx={{
                color: 'white',
                '&:hover': {
                  color: '#ff4081',
                  transform: 'translateY(-3px)',
                },
                transition: 'all 0.3s ease',
              }}
            >
              <TwitterIcon />
            </IconButton>
          </Box>

          <motion.div
            className="scroll-indicator"
            animate={{
              y: [0, 10, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{ y, opacity }}
          >
            <KeyboardArrowDownIcon
              onClick={scrollDown}
              sx={{
                fontSize: '3rem',
                color: '#ff4081',
                mt: 4,
                cursor: 'pointer',
                '&:hover': {
                  transform: 'translateY(5px)',
                  color: '#ff79b0',
                },
                transition: 'all 0.3s ease',
              }}
            />
          </motion.div>
        </Box>
      </Container>
    </Box>
  );
}

export default Hero; 