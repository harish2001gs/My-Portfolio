import React, { useEffect, useRef } from "react";
import "../index.css";

const Welcome = ({ onEnter }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let stars = [];
    let animationFrameId;

    // Set canvas to fill entire screen
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Create stars
    const createStars = () => {
      stars = [];
      for (let i = 0; i < 200; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 1.5,
          speed: Math.random() * 0.5 + 0.2,
        });
      }
    };
    createStars();

    // Animate stars
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#000"; // black sky
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "white";
      stars.forEach((star) => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();

        star.y += star.speed;
        if (star.y > canvas.height) {
          star.y = 0;
          star.x = Math.random() * canvas.width;
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div style={styles.wrapper}>
      <canvas ref={canvasRef} style={styles.canvas}></canvas>

      <div style={styles.content}>
        <h1 style={styles.title}>Welcome to My Portfolio</h1>
        <h1 style={styles.title}>👋 Hi, I’m <span style={{ color: "#48dbfb" }}>Harish S</span></h1>
        <p style={styles.subtitle}>Cloud Engineer | Software Developer | Innovator</p>
        <button style={styles.button} onClick={onEnter}>
          Enter Portfolio
        </button>
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    position: "fixed", // Ensures it covers the full viewport
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    overflow: "hidden",
    backgroundColor: "#000",
    zIndex: 9999,
  },
  canvas: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    display: "block",
  },
  content: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    color: "#fff",
    textAlign: "center",
  },
  title: {
    fontSize: "3rem",
    marginBottom: "1rem",
    letterSpacing: "2px",
  },
  subtitle: {
    fontSize: "1.5rem",
    marginBottom: "2rem",
    opacity: 0.8,
  },
  button: {
    background: "linear-gradient(90deg, #ff6b6b, #feca57)",
    color: "#fff",
    border: "none",
    padding: "15px 40px",
    fontSize: "1.2rem",
    borderRadius: "50px",
    cursor: "pointer",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  },
};

export default Welcome;

