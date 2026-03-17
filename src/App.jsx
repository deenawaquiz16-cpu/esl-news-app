import { useState, useEffect } from 'react';
import { Clock, BookOpen, CheckCircle, ChevronLeft, Play, Pause, RotateCcw } from 'lucide-react';
import data from './data.json';
import './App.css';

function App() {
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [showAnswerKey, setShowAnswerKey] = useState(false);

  return (
    <div className="app-container">
      <header>
        <h1>ESL Daily News</h1>
        <p>Improve your English with breaking news articles!</p>
      </header>

      {selectedArticle ? (
        <ArticleReader 
          article={selectedArticle} 
          onBack={() => setSelectedArticle(null)} 
        />
      ) : showAnswerKey ? (
        <AnswerKey 
          content={data.answer_key} 
          onBack={() => setShowAnswerKey(false)} 
        />
      ) : (
        <>
          <div className="articles-grid">
            {data.articles.map(article => (
              <div 
                key={article.id} 
                className="article-card glass-panel"
                onClick={() => setSelectedArticle(article)}
              >
                <div className="article-id-badge">{article.id}</div>
                <div className="time-tag">
                  <Clock size={14} /> {article.time}
                </div>
                <h3>{article.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginTop: '0.5rem' }}>
                  Click to start reading and practice your vocabulary.
                </p>
              </div>
            ))}
          </div>
          
          <div style={{ textAlign: 'center', marginTop: '4rem' }}>
            <button 
              className="btn-primary" 
              onClick={() => setShowAnswerKey(true)}
            >
              <CheckCircle size={20} /> View Answer Key
            </button>
          </div>
        </>
      )}
    </div>
  );
}

function ArticleReader({ article, onBack }) {
  // Timer State
  const [timeLeft, setTimeLeft] = useState(180); // 3 minutes default
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    // try to parse time string like "3 minutes"
    const match = article.time.match(/(\d+)/);
    if (match) {
      setTimeLeft(parseInt(match[1]) * 60);
    }
  }, [article]);

  useEffect(() => {
    let interval;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsRunning(false);
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const toggleTimer = () => setIsRunning(!isRunning);
  const resetTimer = () => {
    setIsRunning(false);
    const match = article.time.match(/(\d+)/);
    setTimeLeft(match ? parseInt(match[1]) * 60 : 180);
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="reader-container glass-panel" style={{ padding: '2rem' }}>
      <button className="back-button" onClick={onBack}>
        <ChevronLeft size={20} /> Back to Articles
      </button>

      <div className="reader-header">
        <h2>{article.title}</h2>
        <div className="timer-widget">
          <Clock size={20} color="var(--primary)" />
          <span className="timer-display" style={{ color: timeLeft <= 30 ? '#ef4444' : ''}}>
            {formatTime(timeLeft)}
          </span>
          <div className="timer-controls">
            <button onClick={toggleTimer} className={isRunning ? 'active-play' : ''}>
              {isRunning ? <Pause size={18} /> : <Play size={18} />}
            </button>
            <button onClick={resetTimer}>
              <RotateCcw size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="article-content">
        {article.body}
      </div>

      <div className="section-title">
        <BookOpen size={24} /> Vocabulary List
      </div>
      <div className="vocab-list">
        <pre>{article.vocabulary}</pre>
      </div>

      <div className="section-title">
        <CheckCircle size={24} /> Practice Tasks
      </div>
      <div className="practice-tasks">
        <pre>{article.tasks}</pre>
      </div>
    </div>
  );
}

function AnswerKey({ content, onBack }) {
  return (
    <div className="reader-container glass-panel" style={{ padding: '2rem' }}>
      <button className="back-button" onClick={onBack}>
        <ChevronLeft size={20} /> Back to Articles
      </button>
      
      <div className="section-title" style={{ marginBottom: '2rem' }}>
        <CheckCircle size={28} /> Answer Key
      </div>
      
      <div className="article-content" style={{ fontSize: '1.05rem' }}>
        <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit' }}>
          {content}
        </pre>
      </div>
    </div>
  );
}

export default App;
