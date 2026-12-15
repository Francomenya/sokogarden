
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Notfound = () => {
  const navigate = useNavigate();
  return (
    <>
      <div className="notfound-container">
        <div className="bg-circle circle-one"></div>
        <div className="bg-circle circle-two"></div>
        <div className="bg-circle circle-three"></div>

        <div className="notfound-content">
          <div className="error-illustration">
            <div className="error-number">
              <span>4</span>
              <div className="zero">
                <div className="zero-inner">
                  <span>?</span>
                </div>
              </div>
              <span>4</span>
            </div>

            <div className="floating-star star-one">✦</div>
            <div className="floating-star star-two">✧</div>
            <div className="floating-star star-three">✦</div>
          </div>

          <div className="notfound-text">
            <span className="error-label">ERROR 404</span>

            <h1>Oops! Page Not Found</h1>

            <p>
              The page you're looking for seems to have wandered off.
              It might have been moved, deleted, or perhaps the URL
              was entered incorrectly.
            </p>

            <div className="notfound-actions">
              <button
                className="home-btn"
                onClick={() => navigate('/')}
              >
                <span>←</span> Back to Home
              </button>

              <button
                className="back-btn"
                onClick={() => navigate(-1)}
              >
                Go Back
              </button>
            </div>
          </div>

          <div className="notfound-footer">
            <span>Don't worry, let's get you back on track.</span>
          </div>
        </div>
      </div>

      <style>{`
        * {
          box-sizing: border-box;
        }

        .notfound-container {
          min-height: 75vh;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 30px 20px;
          position: relative;
          overflow: hidden;
          background: linear-gradient(
            135deg,
            #f6faf7 0%,
            #eef7f0 50%,
            #f3faf5 100%
          );
          font-family: 'Inter', 'Segoe UI', sans-serif;
        }

        .notfound-content {
          max-width: 650px;
          width: 100%;
          text-align: center;
          position: relative;
          z-index: 2;
          animation: fadeIn 0.8s ease forwards;
        }

        .error-illustration {
          position: relative;
          margin-bottom: 20px;
          animation: float 4s ease-in-out infinite;
        }

        .error-number {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          font-size: clamp(110px, 22vw, 190px);
          font-weight: 900;
          line-height: 1;
          letter-spacing: -12px;
          color: #1f4d3a;
          text-shadow: 5px 8px 0px rgba(31, 77, 58, 0.08);
        }

        .zero {
          width: clamp(100px, 18vw, 165px);
          height: clamp(100px, 18vw, 165px);
          border: 15px solid #4caf50;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: white;
          box-shadow: 0 15px 35px rgba(31, 77, 58, 0.15);
          animation: rotate 8s linear infinite;
        }

        .zero-inner {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          color: #1f4d3a;
          font-size: 65px;
          letter-spacing: 0;
          font-weight: 800;
        }

        .floating-star {
          position: absolute;
          color: #f59e0b;
          animation: twinkle 2s ease-in-out infinite;
        }

        .star-one {
          top: 5%;
          left: 20%;
          font-size: 28px;
        }

        .star-two {
          top: 15%;
          right: 18%;
          font-size: 35px;
          animation-delay: 0.5s;
        }

        .star-three {
          bottom: 0;
          right: 25%;
          font-size: 22px;
          animation-delay: 1s;
        }

        .error-label {
          display: inline-block;
          background: #e6f4ea;
          color: #1f4d3a;
          padding: 7px 18px;
          border-radius: 30px;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 2px;
          margin-bottom: 15px;
        }

        .notfound-text h1 {
          font-size: clamp(26px, 5vw, 38px);
          font-weight: 800;
          color: #1f4d3a;
          margin: 0 0 15px;
        }

        .notfound-text p {
          max-width: 480px;
          margin: 0 auto;
          color: #64748b;
          font-size: 15px;
          line-height: 1.8;
        }

        .notfound-actions {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 14px;
          margin-top: 30px;
          flex-wrap: wrap;
        }

        .notfound-actions button {
          padding: 13px 25px;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .home-btn {
          background: #1f4d3a;
          color: white;
          border: 1px solid #1f4d3a;
          box-shadow: 0 5px 15px rgba(31, 77, 58, 0.2);
        }

        .home-btn:hover {
          background: #163a2b;
          transform: translateY(-4px);
          box-shadow: 0 8px 20px rgba(31, 77, 58, 0.3);
        }

        .home-btn span {
          margin-right: 8px;
          font-size: 18px;
        }

        .back-btn {
          background: white;
          color: #334155;
          border: 1px solid #cbd5e1;
        }

        .back-btn:hover {
          background: #f1f5f9;
          transform: translateY(-4px);
        }

        .notfound-footer {
          margin-top: 50px;
          color: #94a3b8;
          font-size: 12px;
        }

        .bg-circle {
          position: absolute;
          border-radius: 50%;
          background: rgba(76, 175, 80, 0.12);
          animation: pulse 5s ease-in-out infinite;
        }

        .circle-one {
          width: 250px;
          height: 250px;
          top: -100px;
          left: -80px;
        }

        .circle-two {
          width: 350px;
          height: 350px;
          bottom: -180px;
          right: -100px;
          animation-delay: 1s;
        }

        .circle-three {
          width: 100px;
          height: 100px;
          top: 15%;
          right: 10%;
          animation-delay: 2s;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-12px);
          }
        }

        @keyframes rotate {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes twinkle {
          0%, 100% {
            opacity: 0.4;
            transform: scale(0.8);
          }
          50% {
            opacity: 1;
            transform: scale(1.3);
          }
        }

        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            opacity: 0.5;
          }
          50% {
            transform: scale(1.15);
            opacity: 1;
          }
        }

        @media (max-width: 600px) {
          .notfound-container {
            padding: 20px;
          }

          .error-number {
            gap: 8px;
            letter-spacing: -6px;
          }

          .zero {
            border-width: 10px;
          }

          .zero-inner {
            font-size: 40px;
          }

          .notfound-text p {
            font-size: 14px;
          }

          .notfound-actions {
            flex-direction: column;
          }

          .notfound-actions button {
            width: 100%;
            max-width: 260px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .notfound-content,
          .error-illustration,
          .zero,
          .floating-star,
          .bg-circle {
            animation: none;
          }

          .notfound-actions button {
            transition: none;
          }
        }
      `}</style>
    </>
  );
};

export default Notfound;