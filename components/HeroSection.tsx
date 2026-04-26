'use client';

import { Row, Col, Typography, Button } from 'antd';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CodeOutlined, DesktopOutlined, DatabaseOutlined, CloudOutlined } from '@ant-design/icons';

const { Title, Paragraph } = Typography;

interface HeroSectionProps {
  onRequestQuote: () => void;
}

export default function HeroSection({ onRequestQuote }: HeroSectionProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div id="home" style={{ 
      marginTop: '80px',
      padding: '80px 80px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      minHeight: '85vh',
      display: 'flex',
      alignItems: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Animated Background Elements */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{
          position: 'absolute',
          top: '10%',
          right: '5%',
          width: '300px',
          height: '300px',
          background: 'rgba(255,255,255,0.1)',
          borderRadius: '50%',
          filter: 'blur(40px)',
        }}
      />

      <motion.div
        animate={{
          y: [0, -30, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{
          position: 'absolute',
          bottom: '10%',
          left: '5%',
          width: '250px',
          height: '250px',
          background: 'rgba(255,107,53,0.15)',
          borderRadius: '50%',
          filter: 'blur(50px)',
        }}
      />

      <Row gutter={[48, 48]} align="middle" style={{ width: '100%', position: 'relative', zIndex: 2 }}>
        <Col xs={24} lg={12}>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Badge */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              style={{ marginBottom: '24px' }}
            >
              <span style={{ 
                color: '#ff6b35', 
                fontWeight: 'bold', 
                letterSpacing: '2px',
                background: 'rgba(255,255,255,0.15)',
                padding: '8px 20px',
                borderRadius: '30px',
                backdropFilter: 'blur(10px)',
                display: 'inline-block'
              }}>
                🚀 NIWAX CREATIVE AGENCY
              </span>
            </motion.div>

            {/* Main Title */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Title level={1} style={{ 
                fontSize: '64px', 
                fontWeight: 'bold',
                marginBottom: '16px',
                color: '#ffffff',
                textShadow: '4px 4px 8px rgba(0,0,0,0.2)'
              }}>
                I am<br />
                <span style={{ color: '#ff6b35' }}>Full Stack Developer</span>
              </Title>
            </motion.div>

            {/* Subtitle */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <Title level={2} style={{ 
                fontSize: '36px', 
                fontWeight: '600',
                marginBottom: '24px',
                color: '#ffffff',
                opacity: 0.95
              }}>
                & MERN Stack Developer
              </Title>
            </motion.div>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Paragraph style={{ 
                fontSize: '18px', 
                color: 'rgba(255,255,255,0.9)',
                lineHeight: '1.8',
                marginBottom: '35px'
              }}>
                We Are Creative Agency. Specializing in modern web development, 
                creating stunning digital experiences that drive results.
              </Paragraph>
            </motion.div>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}
            >
              <motion.button
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
                onClick={onRequestQuote}
                style={{ 
                  background: '#ff6b35',
                  border: 'none',
                  borderRadius: '40px',
                  padding: '0 35px',
                  height: '54px',
                  fontSize: '16px',
                  fontWeight: '600',
                  color: '#ffffff',
                  cursor: 'pointer',
                  boxShadow: '0 10px 20px rgba(0,0,0,0.2)'
                }}
              >
                Hire Me Now →
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05, y: -3, background: '#ffffff', color: '#667eea' }}
                whileTap={{ scale: 0.95 }}
                style={{ 
                  background: 'transparent',
                  border: '2px solid #ffffff',
                  borderRadius: '40px',
                  padding: '0 35px',
                  height: '54px',
                  fontSize: '16px',
                  fontWeight: '600',
                  color: '#ffffff',
                  cursor: 'pointer'
                }}
              >
                View Portfolio
              </motion.button>
            </motion.div>

            {/* Tech Icons */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              style={{ marginTop: '50px', display: 'flex', gap: '30px' }}
            >
              <motion.div whileHover={{ y: -5, scale: 1.1 }} style={{ cursor: 'pointer' }}>
                <CodeOutlined style={{ fontSize: '32px', color: '#ffffff', opacity: 0.8 }} />
              </motion.div>
              <motion.div whileHover={{ y: -5, scale: 1.1 }} style={{ cursor: 'pointer' }}>
                <DesktopOutlined style={{ fontSize: '32px', color: '#ffffff', opacity: 0.8 }} />
              </motion.div>
              <motion.div whileHover={{ y: -5, scale: 1.1 }} style={{ cursor: 'pointer' }}>
                <DatabaseOutlined style={{ fontSize: '32px', color: '#ffffff', opacity: 0.8 }} />
              </motion.div>
              <motion.div whileHover={{ y: -5, scale: 1.1 }} style={{ cursor: 'pointer' }}>
                <CloudOutlined style={{ fontSize: '32px', color: '#ffffff', opacity: 0.8 }} />
              </motion.div>
            </motion.div>
          </motion.div>
        </Col>

        {/* Right Side - 3D Animated Image */}
        <Col xs={24} lg={12}>
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotateY: 20 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={{
              perspective: '1000px'
            }}
          >
            <motion.div
              whileHover={{ 
                rotateY: 10, 
                rotateX: 10,
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
              style={{
                transformStyle: 'preserve-3d',
                cursor: 'pointer'
              }}
            >
              <img 
                src="https://separateweb.com/niwax--template/images/hero/hero-image.png"
                alt="Full Stack Developer"
                style={{ 
                  width: '100%', 
                  height: 'auto', 
                  borderRadius: '30px',
                  boxShadow: '0 30px 40px rgba(0,0,0,0.3)'
                }}
              />
            </motion.div>
          </motion.div>
        </Col>
      </Row>
    </div>
  );
}