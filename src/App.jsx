import { motion, useReducedMotion } from "framer-motion";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

export default function App() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 },
  };

  // Skills (includes DSA items you completed)
  const skills = [
    "Python",
    "Pandas / NumPy",
    "scikit-learn",
    "TensorFlow / Keras",
    "SQL",
    "Matplotlib / Seaborn",
    "Git & GitHub",
    "Flask",
    "CI/CD pipeline",
    "Machine Learning",
    "Deep Learning",
    "EDA",
    "DSA: Arrays",
    "DSA: Linked List",
    "DSA: Stack",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
      {/* Skip link for keyboard users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:bg-teal-600 focus:text-white focus:px-4 focus:py-2 focus:rounded"
      >
        Skip to main content
      </a>

      {/* Navbar */}
      <nav
        className="p-6 flex justify-between items-center backdrop-blur-md bg-white/10 sticky top-0 z-50"
        aria-label="Primary"
      >
        <h1 className="text-2xl font-bold">Shubham Kumar</h1>

        <div className="hidden md:flex items-center gap-6">
          <a href="#about" className="hover:text-teal-400">
            About
          </a>
          <a href="#skills" className="hover:text-teal-400">
            Skills
          </a>
          <a href="#projects" className="hover:text-teal-400">
            Projects
          </a>
          <a href="#contact" className="hover:text-teal-400">
            Contact
          </a>

          {/* Download Resume (PDF) */}
          <a
            href="/Shubham-Kumar-UpdatedCV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-lg bg-teal-500 px-4 py-2 font-medium text-black hover:bg-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-400"
          >
            Download Resume (PDF)
          </a>
        </div>

        {/* Mobile resume button */}
        <div className="md:hidden">
          <a
            href="/Shubham-Kumar-UpdatedCV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-lg bg-teal-500 px-3 py-2 text-sm font-medium text-black hover:bg-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-400"
          >
            Resume
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section
        id="main-content"
        className="flex flex-col items-center justify-center h-[70vh] text-center px-6"
        role="region"
        aria-label="Introduction"
      >
        <motion.h2
          initial={prefersReducedMotion ? {} : { opacity: 0, y: -30 }}
          animate={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl font-extrabold mb-4"
        >
          Hi, I&apos;m <span className="text-teal-400">Shubham Kumar</span>
        </motion.h2>

        <motion.p
          initial={prefersReducedMotion ? {} : { opacity: 0 }}
          animate={prefersReducedMotion ? {} : { opacity: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="text-lg max-w-2xl text-gray-300"
        >
          A Data Science &amp; AI enthusiast passionate about building
          intelligent solutions using Machine Learning, Deep Learning, and Data
          Analytics.
        </motion.p>

        {/* Target role / availability */}
        <motion.p
          initial={prefersReducedMotion ? {} : { opacity: 0 }}
          animate={prefersReducedMotion ? {} : { opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="mt-4 text-teal-300"
        >
          Seeking Data Science / ML Engineering internships &amp; roles.
        </motion.p>

        <div className="mt-8 flex gap-4">
          <a
            href="#projects"
            className="inline-flex items-center rounded-lg bg-teal-500 px-5 py-3 font-medium text-black hover:bg-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-400"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="inline-flex items-center rounded-lg border border-white/20 px-5 py-3 font-medium hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-teal-400"
          >
            Contact
          </a>
        </div>
      </section>

      {/* About */}
      <section id="about" className="px-6 py-20 max-w-5xl mx-auto text-center">
        <motion.h3
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-semibold mb-6"
        >
          About Me
        </motion.h3>
        <p className="text-lg leading-relaxed text-gray-300">
          Currently pursuing a{" "}
          <span className="text-teal-400">
            B.Sc. in Computer Science and Data Analytics
          </span>{" "}
          at IIT Patna. Strong foundations in Python, SQL, Machine Learning, and{" "}
          <span className="text-teal-400">Deep Learning</span>. Focused on
          practical projects combining predictive modeling, visualization, and
          automation to solve real-world problems.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" className="px-6 py-16 max-w-6xl mx-auto">
        <h3 className="text-4xl font-semibold text-center mb-10">Skills</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {skills.map((skill) => (
            <motion.div
              key={skill}
              whileHover={prefersReducedMotion ? {} : { scale: 1.05 }}
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-center text-sm text-gray-200 shadow-sm"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="px-6 py-20 max-w-6xl mx-auto">
        <motion.h3
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-semibold text-center mb-12"
        >
          My Projects
        </motion.h3>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Project 1: Churn */}
          <motion.article
            whileHover={prefersReducedMotion ? {} : { scale: 1.03 }}
            className="p-6 bg-white/10 rounded-2xl shadow-lg"
            aria-labelledby="proj-churn"
          >
            <h4 id="proj-churn" className="text-xl font-bold mb-2">
              Churn Prediction with ANN
            </h4>
            <p className="text-gray-300 mb-3">
              ANN model in Colab to predict customer churn for retention
              strategy testing.
            </p>
            <ul className="text-sm text-gray-300 mb-4 list-disc pl-5 space-y-1">
              <li>Dataset: Telco-style churn; normalized features</li>
              <li>Metric: Accuracy 0.7975; baseline logistic accuracy ≈ 0.71</li>
            </ul>
            <a
              href="https://colab.research.google.com/drive/1YsbVoGxV2dBsQ3y5V-TMxcGR2X78xNLA?usp=sharing"
              target="_blank"
              rel="noreferrer"
              className="text-teal-400 underline"
            >
              View Project →
            </a>
          </motion.article>

          {/* Project 2: Math Score */}
          <motion.article
            whileHover={prefersReducedMotion ? {} : { scale: 1.03 }}
            className="p-6 bg-white/10 rounded-2xl shadow-lg"
            aria-labelledby="proj-math"
          >
            <h4 id="proj-math" className="text-xl font-bold mb-2">
              Student Math Score Prediction
            </h4>
            <p className="text-gray-300 mb-3">
              End-to-end regression pipeline with feature engineering and Linear
              Regression baseline.
            </p>
            <ul className="text-sm text-gray-300 mb-4 list-disc pl-5 space-y-1">
              <li>Train — RMSE: 5.3243, MAE: 4.2671, R²: 0.8743</li>
              <li>Test — RMSE: 5.3960, MAE: 4.2158, R²: 0.8803</li>
            </ul>
            <a
              href="https://github.com/byte-Shubham/mlproject"
              target="_blank"
              rel="noreferrer"
              className="text-teal-400 underline"
            >
              View Project →
            </a>
          </motion.article>

          {/* Project 3: Trading */}
          <motion.article
            whileHover={prefersReducedMotion ? {} : { scale: 1.03 }}
            className="p-6 bg-white/10 rounded-2xl shadow-lg"
            aria-labelledby="proj-trading"
          >
            <h4 id="proj-trading" className="text-xl font-bold mb-2">
              Algo-Trading System with ML &amp; Automation
            </h4>
            <p className="text-gray-300 mb-3">
              Trading bot using RSI/DMA indicators, backtesting, Sheets
              automation, and ML classification for price moves.
            </p>
            <ul className="text-sm text-gray-300 mb-4 list-disc pl-5 space-y-1">
              <li>Backtest: walk-forward; sample Sharpe 1.3</li>
              <li>Stack: Python, pandas-ta, scikit-learn, gspread</li>
            </ul>
            <a
              href="https://github.com/byte-Shubham/algo-trading-ml"
              target="_blank"
              rel="noreferrer"
              className="text-teal-400 underline"
            >
              View Project →
            </a>
          </motion.article>

          {/* Project 4: Sales Viz */}
          <motion.article
            whileHover={prefersReducedMotion ? {} : { scale: 1.03 }}
            className="p-6 bg-white/10 rounded-2xl shadow-lg"
            aria-labelledby="proj-sales"
          >
            <h4 id="proj-sales" className="text-xl font-bold mb-2">
              Sales Visualization (GUVI Internship)
            </h4>
            <p className="text-gray-300 mb-3">
              Interactive dashboards using Matplotlib/Pandas for sales insights.
            </p>
            <ul className="text-sm text-gray-300 mb-4 list-disc pl-5 space-y-1">
              <li>EDA: seasonality, product mix, top-N contribution</li>
              <li>Outcome: 3 SKUs drove 62% revenue (sample)</li>
            </ul>
            <a
              href="https://github.com/byte-Shubham/sales-visualization"
              target="_blank"
              rel="noreferrer"
              className="text-teal-400 underline"
            >
              View Project →
            </a>
          </motion.article>

          {/* Project 5: Titanic Cleaner */}
          <motion.article
            whileHover={prefersReducedMotion ? {} : { scale: 1.03 }}
            className="p-6 bg-white/10 rounded-2xl shadow-lg"
            aria-labelledby="proj-titanic"
          >
            <h4 id="proj-titanic" className="text-xl font-bold mb-2">
              Titanic Missing Data Cleaner (GUVI Internship)
            </h4>
            <p className="text-gray-300 mb-3">
              Python tool to detect and impute missing values (mean/median/mode)
              with a concise summary report.
            </p>
            <ul className="text-sm text-gray-300 mb-4 list-disc pl-5 space-y-1">
              <li>Supports numeric &amp; categorical columns</li>
              <li>CLI usage and unit tests for helpers</li>
            </ul>
            <a
              href="https://github.com/byte-Shubham/titanic-missing-data-cleaner"
              target="_blank"
              rel="noreferrer"
              className="text-teal-400 underline"
            >
              View Project →
            </a>
          </motion.article>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="text-center py-20 bg-zinc-950">
        <motion.h3
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-semibold mb-6"
        >
          📬 Contact Me
        </motion.h3>
        <p className="text-zinc-400 mb-6">
          Let’s connect and build something amazing!
        </p>

        <div className="flex justify-center mt-6 gap-8 text-3xl">
          <motion.a
            href="https://www.linkedin.com/in/shubham-kumar810"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={prefersReducedMotion ? {} : { scale: 1.2, rotate: 10 }}
            className="text-blue-500 hover:text-blue-600 transition-colors"
            aria-label="LinkedIn profile"
            title="LinkedIn: shubham-kumar810"
          >
            <FaLinkedin />
          </motion.a>

          <motion.a
            href="https://github.com/byte-Shubham"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={prefersReducedMotion ? {} : { scale: 1.2, rotate: 10 }}
            className="text-gray-300 hover:text-white transition-colors"
            aria-label="GitHub profile"
            title="GitHub: byte-Shubham"
          >
            <FaGithub />
          </motion.a>

          {/* Email icon — opens mail client with your address */}
          <motion.a
            href="mailto:shubham810kr@gmail.com?subject=Portfolio%20Inquiry%20%E2%80%93%20Shubham%20Kumar"
            whileHover={prefersReducedMotion ? {} : { scale: 1.2, rotate: 10 }}
            className="text-red-500 hover:text-red-600 transition-colors"
            aria-label="Send email"
            title="Email: shubham810kr@gmail.com"
          >
            <FaEnvelope />
          </motion.a>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center p-6 border-t border-white/10">
        <p className="text-gray-400">
          © 2025 Shubham Kumar. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}
