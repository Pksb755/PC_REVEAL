// import React, { useEffect, useState } from "react";
// import { motion } from "framer-motion";

// export default function App() {
//   const targetDate = new Date("May 30, 2026 12:00:00").getTime();

//   const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

//   function calculateTimeLeft() {
//     const now = new Date().getTime();
//     const difference = targetDate - now;

//     if (difference <= 0) {
//       return {
//         days: 0,
//         hours: 0,
//         minutes: 0,
//         seconds: 0,
//       };
//     }

//     return {
//       days: Math.floor(difference / (1000 * 60 * 60 * 24)),
//       hours: Math.floor(
//         (difference % (1000 * 60 * 60 * 24)) /
//           (1000 * 60 * 60)
//       ),
//       minutes: Math.floor(
//         (difference % (1000 * 60 * 60)) /
//           (1000 * 60)
//       ),
//       seconds: Math.floor(
//         (difference % (1000 * 60)) / 1000
//       ),
//     };
//   }

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setTimeLeft(calculateTimeLeft());
//     }, 1000);

//     return () => clearInterval(timer);
//   }, []);

//   const TimerCard = ({ value, label }) => (
//     <motion.div
//       whileHover={{ scale: 1.05 }}
//       className="timer-card"
//     >
//       <h1>{value}</h1>
//       <p>{label}</p>
//     </motion.div>
//   );

//   return (
//     <div className="container">
//       <div className="overlay" />

//       <motion.div
//         initial={{ opacity: 0, y: 40 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1 }}
//         className="content"
//       >
//         <h3 className="subtitle">Launching Soon</h3>

//         <h1 className="title">
//           PREMIUM EXPERIENCE
//         </h1>

//         <p className="description">
//           Countdown to 30 May 2026, 12 PM
//         </p>

//         <div className="timer-grid">
//           <TimerCard value={timeLeft.days} label="Days" />
//           <TimerCard value={timeLeft.hours} label="Hours" />
//           <TimerCard value={timeLeft.minutes} label="Minutes" />
//           <TimerCard value={timeLeft.seconds} label="Seconds" />
//         </div>

//         <button className="premium-btn">
//           Notify Me
//         </button>
//       </motion.div>
//     </div>
//   );
// }


// import React, { useEffect, useState } from "react";
// import { motion } from "framer-motion";
// import "./index.css";

// export default function App() {

//   const targetDate = new Date("May 30, 2026 12:00:00").getTime();

//   const calculateTimeLeft = () => {
//     const now = new Date().getTime();
//     const difference = targetDate - now;

//     return {
//       days: Math.floor(difference / (1000 * 60 * 60 * 24)),
//       hours: Math.floor(
//         (difference % (1000 * 60 * 60 * 24)) /
//         (1000 * 60 * 60)
//       ),
//       minutes: Math.floor(
//         (difference % (1000 * 60 * 60)) /
//         (1000 * 60)
//       ),
//       seconds: Math.floor(
//         (difference % (1000 * 60)) / 1000
//       ),
//     };
//   };

//   const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setTimeLeft(calculateTimeLeft());
//     }, 1000);

//     return () => clearInterval(timer);
//   }, []);

//   const TimeCard = ({ value, label }) => (
//     <motion.div
//       whileHover={{ scale: 1.05 }}
//       className="time-card"
//     >
//       <h1>{value}</h1>
//       <p>{label}</p>
//     </motion.div>
//   );

//   return (
//     <div className="app">

//       {/* HERO */}
//       <section className="hero">

//         <div className="gradient-1"></div>
//         <div className="gradient-2"></div>

//         <motion.div
//           initial={{ opacity: 0, y: 80 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 1 }}
//           className="hero-content"
//         >

//           <p className="tag">
//             A NEW ERA BEGINS
//           </p>

//           <h1 className="hero-title">
//             SOMETHING POWERFUL
//             <br />
//             IS ARRIVING.
//           </h1>

//           <p className="subtitle">
//             Countdown to the ultimate PC reveal.
//           </p>

//           <div className="timer-grid">
//             <TimeCard value={timeLeft.days} label="Days" />
//             <TimeCard value={timeLeft.hours} label="Hours" />
//             <TimeCard value={timeLeft.minutes} label="Minutes" />
//             <TimeCard value={timeLeft.seconds} label="Seconds" />
//           </div>

//         </motion.div>

//       </section>

//       {/* MYSTERY SECTION */}

//       <section className="mystery-section">

//         <motion.h2
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           transition={{ duration: 1 }}
//         >
//           THE POWER INSIDE
//         </motion.h2>

//         <div className="mystery-grid">

//           <div className="mystery-card">
//             <span>🔒</span>
//             <h3 className="blur-text">
//               Ultra Performance Processor
//             </h3>
//             <p>Unlocks on reveal day</p>
//           </div>

//           <div className="mystery-card">
//             <span>🔒</span>
//             <h3 className="blur-text">
//               Extreme Gaming Graphics
//             </h3>
//             <p>Unlocks on reveal day</p>
//           </div>

//           <div className="mystery-card">
//             <span>🔒</span>
//             <h3 className="blur-text">
//               RGB Beast Memory
//             </h3>
//             <p>Unlocks on reveal day</p>
//           </div>

//         </div>

//       </section>

//       {/* TIMELINE */}

//       <section className="timeline-section">

//         <h2>THE JOURNEY</h2>

//         <div className="timeline">

//           <div className="timeline-item">
//             <div className="circle active"></div>
//             <p>Planning the Dream Build</p>
//           </div>

//           <div className="timeline-item">
//             <div className="circle active"></div>
//             <p>Choosing the Components</p>
//           </div>

//           <div className="timeline-item">
//             <div className="circle active"></div>
//             <p>Waiting for Delivery</p>
//           </div>

//           <div className="timeline-item">
//             <div className="circle active"></div>
//             <p>The Package Arrived</p>
//           </div>

//           <div className="timeline-item">
//             <div className="circle pending"></div>
//             <p>Reveal Day Incoming</p>
//           </div>

//           <div className="timeline-item">
//             <div className="circle locked"></div>
//             <p>Full Setup Showcase</p>
//           </div>

//         </div>

//       </section>

//       {/* INVITATION */}

//       <section className="invite-section">

//         <motion.div
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           transition={{ duration: 1 }}
//         >

//           <h1>
//             You're Invited
//           </h1>

//           <p>
//             to witness the unveiling
//             of my next powerhouse.
//           </p>

//           <h2>
//             30 MAY 2026 • 12 PM
//           </h2>

//         </motion.div>

//       </section>

//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import "./index.css";

export default function App() {

  const targetDate = new Date("May 30, 2026 12:00:00").getTime();

  const calculateTimeLeft = () => {
    const now = new Date().getTime();
    const difference = targetDate - now;

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor(
        (difference % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
      ),
      minutes: Math.floor(
        (difference % (1000 * 60 * 60)) /
        (1000 * 60)
      ),
      seconds: Math.floor(
        (difference % (1000 * 60)) / 1000
      ),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearInterval(timer);

  }, []);

  const TimeCard = ({ value, label }) => (
    <Tilt glareEnable={true} glareMaxOpacity={0.2}>
      <motion.div
        whileHover={{ scale: 1.05 }}
        className="time-card"
      >
        <h1>{value}</h1>
        <p>{label}</p>
      </motion.div>
    </Tilt>
  );

  if (loading) {
    return (
      <div className="loader">
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            repeatType: "reverse"
          }}
        >
          INITIALIZING EXPERIENCE
        </motion.h1>
      </div>
    );
  }

  return (
    <div className="app">

      {/* NAVBAR */}

      <nav className="navbar">
        <div className="logo">
          REVEAL
        </div>

        <div className="nav-links">
          <a href="#countdown">Countdown</a>
          <a href="#mystery">Mystery</a>
          <a href="#timeline">Journey</a>
        </div>
      </nav>

      {/* HERO */}

      <section id="countdown" className="hero">

        <div className="aurora aurora1"></div>
        <div className="aurora aurora2"></div>
        <div className="aurora aurora3"></div>

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="hero-content"
        >

          <p className="tag">
            THE NEXT CHAPTER BEGINS
          </p>

          <h1 className="hero-title">
            SOMETHING
            <br />
            LEGENDARY
            <br />
            IS COMING.
          </h1>

          <p className="subtitle">
            A new setup. A new experience.
          </p>

          <div className="timer-grid">

            <TimeCard value={timeLeft.days} label="Days" />
            <TimeCard value={timeLeft.hours} label="Hours" />
            <TimeCard value={timeLeft.minutes} label="Minutes" />
            <TimeCard value={timeLeft.seconds} label="Seconds" />

          </div>

        </motion.div>

      </section>

      {/* HUGE TYPOGRAPHY */}

      <section className="huge-section">
        <motion.h1
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          POWER.
        </motion.h1>
      </section>

      <section className="huge-section">
        <motion.h1
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          PRECISION.
        </motion.h1>
      </section>

      <section className="huge-section">
        <motion.h1
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          PERFORMANCE.
        </motion.h1>
      </section>

      {/* MYSTERY */}

      <section id="mystery" className="mystery-section">

        <h2>THE POWER INSIDE</h2>

        <div className="mystery-grid">

          <Tilt>
            <div className="mystery-card">
              <span>🔒</span>
              <h3 className="blur-text">
                Ultra Performance Processor
              </h3>
              <p>Unlocks on reveal day</p>
            </div>
          </Tilt>

          <Tilt>
            <div className="mystery-card">
              <span>🔒</span>
              <h3 className="blur-text">
                Extreme Gaming Graphics
              </h3>
              <p>Unlocks on reveal day</p>
            </div>
          </Tilt>

          <Tilt>
            <div className="mystery-card">
              <span>🔒</span>
              <h3 className="blur-text">
                RGB Beast Memory
              </h3>
              <p>Unlocks on reveal day</p>
            </div>
          </Tilt>

        </div>

      </section>

      {/* TIMELINE */}

      <section id="timeline" className="timeline-section">

        <h2>THE JOURNEY</h2>

        <div className="timeline">

          <div className="timeline-item">
            <div className="circle active"></div>
            <p>Planning the Dream Build</p>
          </div>

          <div className="timeline-item">
            <div className="circle active"></div>
            <p>Selecting Premium Components</p>
          </div>

          <div className="timeline-item">
            <div className="circle active"></div>
            <p>Waiting for the Arrival</p>
          </div>

          <div className="timeline-item">
            <div className="circle active"></div>
            <p>The Package Has Arrived</p>
          </div>

          <div className="timeline-item">
            <div className="circle pending"></div>
            <p>Reveal Day Incoming</p>
          </div>

          <div className="timeline-item">
            <div className="circle locked"></div>
            <p>Full Setup Showcase</p>
          </div>

        </div>

      </section>

      {/* INVITATION */}

      <section className="invite-section">

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >

          <h1>
            You're Invited
          </h1>

          <p>
            To witness the unveiling of
            my next powerhouse.
          </p>

          <h2>
            30 MAY 2026 • 12 PM
          </h2>

        </motion.div>

      </section>

    </div>
  );
}