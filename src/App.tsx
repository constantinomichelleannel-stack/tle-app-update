import React, { useState, useEffect, useMemo } from 'react';
import { 
  BookOpen, 
  LayoutDashboard, 
  GraduationCap, 
  MessageSquare, 
  ChevronRight, 
  CheckCircle2, 
  XCircle,
  ArrowLeft,
  Trophy,
  Zap,
  Hammer,
  Wrench,
  Briefcase,
  Signpost,
  Search,
  Loader2,
  Menu,
  X,
  Car,
  Cpu,
  PenTool,
  Droplets,
  Wind,
  FileText,
  ExternalLink,
  Gamepad2,
  Timer,
  RefreshCw,
  User,
  Lock,
  Mail,
  LogOut
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

import { AppView, Question, StudyMaterial, UserProgress, Lecture, ReviewMaterial } from './types';
import { STUDY_MATERIALS, QUIZ_QUESTIONS, LECTURES, REVIEW_MATERIALS } from './constants';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const renderStudyIcon = (iconName: string, className: string) => {
  switch (iconName) {
    case 'Hammer': return <Hammer className={className} />;
    case 'Zap': return <Zap className={className} />;
    case 'Wrench': return <Wrench className={className} />;
    case 'Briefcase': return <Briefcase className={className} />;
    case 'Signpost': return <Signpost className={className} />;
    default: return <BookOpen className={className} />;
  }
};

const renderMaterialIcon = (iconName: string, className: string) => {
  switch (iconName) {
    case 'Car': return <Car className={className} />;
    case 'Cpu': return <Cpu className={className} />;
    case 'PenTool': return <PenTool className={className} />;
    case 'Droplets': return <Droplets className={className} />;
    case 'Wind': return <Wind className={className} />;
    default: return <FileText className={className} />;
  }
};

const Certificate = ({ quizId, date, score, onClose }: { quizId: string; date: string; score: number; onClose: () => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
    >
      <div className="bg-white w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-slate-100 rounded-full transition-colors z-10"
        >
          <X className="w-6 h-6 text-slate-400" />
        </button>
        
        <div className="p-1 bg-gradient-to-br from-amber-200 via-amber-400 to-amber-200">
          <div className="bg-white p-8 md:p-12 border-4 border-double border-amber-200 text-center">
            <div className="mb-8">
              <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-amber-200">
                <Trophy className="w-10 h-10 text-amber-600" />
              </div>
              <h2 className="text-sm font-bold text-amber-600 uppercase tracking-[0.2em] mb-2">Certificate of Achievement</h2>
              <div className="h-px w-32 bg-amber-200 mx-auto" />
            </div>
            
            <p className="text-slate-500 italic mb-6">This is to certify that</p>
            <h3 className="text-3xl font-serif font-bold text-slate-800 mb-6">Valued Student</h3>
            <p className="text-slate-600 mb-8 leading-relaxed">
              has successfully completed the <br />
              <span className="font-bold text-slate-900 uppercase tracking-wide">{quizId.replace('_', ' ')}</span> <br />
              with a remarkable score of <span className="font-bold text-indigo-600">{score}%</span>
            </p>
            
            <div className="flex justify-between items-end mt-12 px-8">
              <div className="text-left">
                <div className="h-px w-32 bg-slate-300 mb-2" />
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Date Issued</p>
                <p className="text-xs font-bold text-slate-700">{date}</p>
              </div>
              <div className="text-right">
                <div className="h-px w-32 bg-slate-300 mb-2" />
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Instructor</p>
                <p className="text-xs font-bold text-slate-700">TLE Reviewer AI</p>
              </div>
            </div>

            <div className="mt-12">
              <div className="inline-block p-4 border-2 border-amber-100 rounded-full">
                <Hammer className="w-8 h-8 text-amber-400 opacity-50" />
              </div>
            </div>
          </div>
        </div>
        
        <div className="p-4 bg-slate-50 flex justify-center">
          <button 
            onClick={() => window.print()}
            className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-2 rounded-xl font-bold text-sm hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
          >
            Download / Print
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const ToolMasterGame = ({ onFinish }: { onFinish: (score: number) => void }) => {
  const [gameState, setGameState] = useState<'start' | 'playing' | 'end'>('start');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const gameQuestions = [
    { q: "Which tool is used for cutting wood across the grain?", a: "Crosscut Saw", options: ["Rip Saw", "Crosscut Saw", "Coping Saw", "Back Saw"] },
    { q: "What tool is used to test the squareness of a corner?", a: "Steel Square", options: ["Pull-push Rule", "Steel Square", "Zigzag Rule", "Chalk Line"] },
    { q: "Which tool is used for removing insulation from wires?", a: "Wire Stripper", options: ["Side Cutting Pliers", "Wire Stripper", "Long Nose Pliers", "Utility Knife"] },
    { q: "What tool is used for driving and pulling out nails?", a: "Claw Hammer", options: ["Mallet", "Claw Hammer", "Sledge Hammer", "Ball Peen Hammer"] },
    { q: "Which tool is used for measuring long distances?", a: "Pull-push Rule", options: ["Steel Square", "Pull-push Rule", "Try Square", "Caliper"] },
    { q: "What tool is used for boring holes in wood?", a: "Auger Bit", options: ["Chisel", "Auger Bit", "Screwdriver", "File"] },
    { q: "Which tool is used for cutting thin metal sheets?", a: "Snips", options: ["Hacksaw", "Snips", "Coping Saw", "Rip Saw"] },
    { q: "What tool is used for smoothing wood surfaces?", a: "Jack Plane", options: ["Chisel", "Jack Plane", "Mallet", "Hammer"] },
  ];

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (gameState === 'playing' && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    } else if (timeLeft === 0 && gameState === 'playing') {
      setGameState('end');
    }
    return () => clearInterval(timer);
  }, [gameState, timeLeft]);

  const handleAnswer = (option: string) => {
    if (feedback) return;

    const isCorrect = option === gameQuestions[currentQuestion].a;
    if (isCorrect) {
      setScore(prev => prev + 10);
      setFeedback('correct');
    } else {
      setFeedback('wrong');
    }

    setTimeout(() => {
      setFeedback(null);
      if (currentQuestion + 1 < gameQuestions.length) {
        setCurrentQuestion(prev => prev + 1);
      } else {
        setGameState('end');
      }
    }, 1000);
  };

  const startGame = () => {
    setGameState('playing');
    setCurrentQuestion(0);
    setScore(0);
    setTimeLeft(30);
  };

  return (
    <div className="max-w-2xl mx-auto">
      {gameState === 'start' && (
        <div className="bg-white p-10 rounded-3xl border border-slate-200 shadow-xl text-center">
          <div className="w-20 h-20 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Gamepad2 className="w-10 h-10" />
          </div>
          <h3 className="text-3xl font-bold text-slate-900 mb-4">Tool Master Challenge</h3>
          <p className="text-slate-500 mb-8">
            How well do you know your Industrial Arts tools? Identify as many tools as you can before the time runs out!
          </p>
          <div className="flex items-center justify-center gap-8 mb-10">
            <div className="text-center">
              <p className="text-2xl font-bold text-slate-800">30s</p>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Time Limit</p>
            </div>
            <div className="w-px h-10 bg-slate-200" />
            <div className="text-center">
              <p className="text-2xl font-bold text-slate-800">8</p>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Questions</p>
            </div>
          </div>
          <button 
            onClick={startGame}
            className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
          >
            Start Challenge
          </button>
        </div>
      )}

      {gameState === 'playing' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                <Timer className="w-5 h-5" />
              </div>
              <span className={cn("font-bold text-lg", timeLeft <= 10 ? "text-rose-500 animate-pulse" : "text-slate-700")}>
                {timeLeft}s
              </span>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Score</p>
              <p className="text-xl font-black text-indigo-600">{score}</p>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-slate-100">
              <motion.div 
                className="h-full bg-indigo-600"
                initial={{ width: 0 }}
                animate={{ width: `${((currentQuestion) / gameQuestions.length) * 100}%` }}
              />
            </div>
            
            <h3 className="text-xl font-bold text-slate-900 mb-8 mt-4">
              {gameQuestions[currentQuestion].q}
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {gameQuestions[currentQuestion].options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnswer(option)}
                  disabled={!!feedback}
                  className={cn(
                    "w-full text-left p-5 rounded-2xl border transition-all flex items-center justify-between group",
                    feedback === null && "border-slate-200 hover:border-indigo-600 hover:bg-indigo-50/50",
                    feedback === 'correct' && option === gameQuestions[currentQuestion].a && "border-emerald-500 bg-emerald-50 text-emerald-700",
                    feedback === 'wrong' && option === gameQuestions[currentQuestion].a && "border-emerald-500 bg-emerald-50 text-emerald-700",
                    feedback === 'wrong' && option !== gameQuestions[currentQuestion].a && "border-rose-200 opacity-50"
                  )}
                >
                  <span className="font-bold">{option}</span>
                  {feedback === 'correct' && option === gameQuestions[currentQuestion].a && <CheckCircle2 className="w-5 h-5" />}
                  {feedback === 'wrong' && option !== gameQuestions[currentQuestion].a && <XCircle className="w-5 h-5" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {gameState === 'end' && (
        <div className="bg-white p-10 rounded-3xl border border-slate-200 shadow-xl text-center">
          <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Trophy className="w-12 h-12" />
          </div>
          <h3 className="text-3xl font-bold text-slate-900 mb-2">Challenge Over!</h3>
          <p className="text-slate-500 mb-8">You've completed the Tool Master Challenge.</p>
          
          <div className="bg-slate-50 rounded-3xl p-8 mb-8">
            <div className="text-6xl font-black text-indigo-600 mb-2">{score}</div>
            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Final Score</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={startGame}
              className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 text-white py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
            >
              <RefreshCw className="w-5 h-5" /> Try Again
            </button>
            <button 
              onClick={() => onFinish(score)}
              className="flex-1 bg-slate-100 text-slate-700 py-4 rounded-2xl font-bold hover:bg-slate-200 transition-all"
            >
              Finish Game
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const TeacherDashboard = () => {
  const [stats, setStats] = useState({
    students: 124,
    quizzes: 842,
    certs: 156
  });

  const [activities, setActivities] = useState([
    { name: "Juan Dela Cruz", action: "completed Carpentry Quiz", time: "2 mins ago", score: "90%" },
    { name: "Maria Clara", action: "earned a Certificate", time: "15 mins ago", score: "95%" },
    { name: "Jose Rizal", action: "started Basic Electricity", time: "1 hour ago", score: "-" },
    { name: "Andres Bonifacio", action: "completed Metalwork Quiz", time: "3 hours ago", score: "85%" },
  ]);

  const handleResetTeacherStats = () => {
    if (window.confirm('Reset all teacher dashboard statistics?')) {
      setStats({ students: 0, quizzes: 0, certs: 0 });
      setActivities([]);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-indigo-600 rounded-3xl p-8 text-white shadow-xl shadow-indigo-100 relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-3xl font-bold mb-2">Teacher Control Center</h2>
          <p className="text-indigo-100 max-w-md">Manage your Industrial Arts curriculum and monitor student engagement.</p>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
      </div>

      <div className="flex justify-end">
        <button 
          onClick={handleResetTeacherStats}
          className="flex items-center gap-2 px-4 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          Reset Dashboard Data
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
              <User className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">Total Students</p>
              <h3 className="text-2xl font-bold text-slate-900">{stats.students}</h3>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">Quiz Completions</p>
              <h3 className="text-2xl font-bold text-slate-900">{stats.quizzes}</h3>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">Certificates Issued</p>
              <h3 className="text-2xl font-bold text-slate-900">{stats.certs}</h3>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-900">Recent Activity</h3>
          <button className="text-xs font-bold text-indigo-600 hover:underline">View All</button>
        </div>
        <div className="divide-y divide-slate-100">
          {activities.length > 0 ? activities.map((activity, idx) => (
            <div key={idx} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 font-bold text-xs">
                  {activity.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">{activity.name}</p>
                  <p className="text-xs text-slate-500">{activity.action}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-slate-900">{activity.score}</p>
                <p className="text-[10px] text-slate-400">{activity.time}</p>
              </div>
            </div>
          )) : (
            <div className="p-12 text-center">
              <p className="text-slate-400 text-sm">No recent activity found.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const Auth = ({ onAuthSuccess }: { onAuthSuccess: (user: any, token: string) => void }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<'student' | 'teacher'>('student');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
    const body = isLogin ? { email, password } : { email, password, name, role };

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Authentication failed');

      onAuthSuccess(data.user, data.token);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white w-full max-w-md rounded-3xl shadow-xl border border-slate-200 overflow-hidden"
      >
        <div className="p-8">
          <div className="flex justify-center mb-8">
            <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
              <Hammer className="w-8 h-8" />
            </div>
          </div>
          
          <h2 className="text-2xl font-bold text-center text-slate-900 mb-2">
            {isLogin ? 'Welcome Back!' : 'Create Account'}
          </h2>
          <p className="text-slate-500 text-center text-sm mb-8">
            {isLogin ? 'Sign in to continue your TLE review' : 'Join us to start your Industrial Arts journey'}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <>
                <div className="flex bg-slate-100 p-1 rounded-xl mb-4">
                  <button
                    type="button"
                    onClick={() => setRole('student')}
                    className={cn(
                      "flex-1 py-2 text-xs font-bold rounded-lg transition-all",
                      role === 'student' ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500"
                    )}
                  >
                    Student
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole('teacher')}
                    className={cn(
                      "flex-1 py-2 text-xs font-bold rounded-lg transition-all",
                      role === 'teacher' ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500"
                    )}
                  >
                    Teacher
                  </button>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input 
                      type="text" 
                      required 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="John Doe"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-12 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                    />
                  </div>
                </div>
              </>
            )}

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input 
                  type="email" 
                  required 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-12 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input 
                  type="password" 
                  required 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-12 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                />
              </div>
            </div>

            {error && (
              <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl flex items-center gap-3 text-rose-600 text-xs font-medium">
                <XCircle className="w-4 h-4 shrink-0" />
                {error}
              </div>
            )}

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (isLogin ? 'Sign In' : 'Create Account')}
            </button>
          </form>

          <div className="mt-8 text-center">
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="text-sm font-bold text-slate-400 hover:text-indigo-600 transition-colors"
            >
              {isLogin ? "Don't have an account? Create one" : "Already have an account? Sign in"}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default function App() {
  const [user, setUser] = useState<any>(() => {
    const saved = localStorage.getItem('tle_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('tle_token'));
  const [view, setView] = useState<AppView>(() => {
    const savedUser = localStorage.getItem('tle_user');
    if (savedUser) {
      const parsed = JSON.parse(savedUser);
      return parsed.role === 'teacher' ? 'teacher-dashboard' : 'dashboard';
    }
    return 'dashboard';
  });
  const [showCertificate, setShowCertificate] = useState<{ quizId: string; date: string; score: number } | null>(null);
  const [selectedStudy, setSelectedStudy] = useState<StudyMaterial | null>(null);
  const [selectedLecture, setSelectedLecture] = useState<Lecture | null>(null);
  const [quizState, setQuizState] = useState<{
    active: boolean;
    currentQuestion: number;
    score: number;
    answers: number[];
    finished: boolean;
  }>({
    active: false,
    currentQuestion: 0,
    score: 0,
    answers: [],
    finished: false
  });

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem('tle_progress');
    const defaultProgress = {
      completedQuizzes: [],
      completedStudyMaterials: [],
      scores: {},
      certificates: [],
      lastStudyDate: new Date().toISOString()
    };
    if (!saved) return defaultProgress;
    const parsed = JSON.parse(saved);
    return {
      ...defaultProgress,
      ...parsed,
      completedStudyMaterials: parsed.completedStudyMaterials || []
    };
  });

  const toggleStudyCompletion = (materialId: string) => {
    setProgress(prev => {
      const isCompleted = prev.completedStudyMaterials?.includes(materialId);
      const newCompleted = isCompleted
        ? prev.completedStudyMaterials.filter(id => id !== materialId)
        : [...(prev.completedStudyMaterials || []), materialId];
      
      return {
        ...prev,
        completedStudyMaterials: newCompleted,
        lastStudyDate: new Date().toISOString()
      };
    });
  };

  const handleAuthSuccess = (userData: any, userToken: string) => {
    setUser(userData);
    setToken(userToken);
    localStorage.setItem('tle_user', JSON.stringify(userData));
    localStorage.setItem('tle_token', userToken);
    setView(userData.role === 'teacher' ? 'teacher-dashboard' : 'dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('tle_user');
    localStorage.removeItem('tle_token');
  };

  const handleResetProgress = () => {
    if (window.confirm('Are you sure you want to reset all your progress? This will clear your quiz scores, completed modules, and certificates. This action cannot be undone.')) {
      const initialProgress = {
        completedQuizzes: [],
        completedStudyMaterials: [],
        scores: {},
        certificates: [],
        lastStudyDate: new Date().toISOString()
      };
      setProgress(initialProgress);
      localStorage.setItem('tle_progress', JSON.stringify(initialProgress));
    }
  };

  useEffect(() => {
    localStorage.setItem('tle_progress', JSON.stringify(progress));
  }, [progress]);

  const handleStartQuiz = () => {
    setQuizState({
      active: true,
      currentQuestion: 0,
      score: 0,
      answers: [],
      finished: false
    });
    setView('quiz');
  };

  const handleAnswer = (optionIndex: number) => {
    const isCorrect = optionIndex === QUIZ_QUESTIONS[quizState.currentQuestion].correctAnswer;
    const newAnswers = [...quizState.answers, optionIndex];
    const newScore = isCorrect ? quizState.score + 1 : quizState.score;

    if (quizState.currentQuestion + 1 < QUIZ_QUESTIONS.length) {
      setQuizState({
        ...quizState,
        currentQuestion: quizState.currentQuestion + 1,
        score: newScore,
        answers: newAnswers
      });
    } else {
      setQuizState({
        ...quizState,
        score: newScore,
        answers: newAnswers,
        finished: true
      });
      
      // Update progress
      const quizId = 'general_ia_quiz';
      const percentage = (newScore / QUIZ_QUESTIONS.length) * 100;
      
      setProgress(prev => {
        const updatedProgress = {
          ...prev,
          completedQuizzes: [...new Set([...prev.completedQuizzes, quizId])],
          scores: { ...prev.scores, [quizId]: Math.max(prev.scores[quizId] || 0, newScore) }
        };

        // Add certificate if >= 80% and not already earned for this quiz
        const alreadyHasCert = prev.certificates?.some(c => c.quizId === quizId);
        if (percentage >= 80 && !alreadyHasCert) {
          updatedProgress.certificates = [
            ...(prev.certificates || []),
            { quizId, date: new Date().toLocaleDateString(), score: percentage }
          ];
        } else if (!prev.certificates) {
          updatedProgress.certificates = [];
        }

        return updatedProgress;
      });
    }
  };

  const navItems = [
    ...(user?.role === 'teacher' ? [{ id: 'teacher-dashboard', label: 'Teacher Panel', icon: LayoutDashboard }] : []),
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'study', label: 'Study Guides', icon: BookOpen },
    { id: 'materials', label: 'Review Materials', icon: FileText },
    { id: 'lectures', label: 'Lectures', icon: GraduationCap },
    { id: 'quiz', label: 'Practice Quiz', icon: Trophy },
    { id: 'games', label: 'Learning Games', icon: Gamepad2 },
  ];

  const chartData = useMemo(() => {
    return Object.entries(progress.scores).map(([id, score]) => ({
      name: id.replace('_', ' ').toUpperCase(),
      score: (score / QUIZ_QUESTIONS.length) * 100
    }));
  }, [progress.scores]);

  if (!user) {
    return <Auth onAuthSuccess={handleAuthSuccess} />;
  }

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-6 h-full flex flex-col">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white">
              <Hammer className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bold text-slate-900 leading-tight">TLE Reviewer</h1>
              <p className="text-xs text-slate-500 font-medium">Industrial Arts</p>
            </div>
          </div>

          <nav className="space-y-1 flex-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setView(item.id as AppView);
                  setIsSidebarOpen(false);
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                  view === item.id 
                    ? "bg-indigo-50 text-indigo-700" 
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                )}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </button>
            ))}
          </nav>

          <div className="mt-auto pt-6 space-y-4">
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Your Progress</span>
                <Trophy className="w-4 h-4 text-amber-500" />
              </div>
              <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-indigo-600 transition-all duration-500" 
                  style={{ width: `${(progress.completedQuizzes.length / 5) * 100}%` }}
                />
              </div>
              <p className="text-[10px] text-slate-400 mt-2 font-medium">
                {progress.completedQuizzes.length} of 5 modules mastered
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <div className="flex items-center gap-3 mb-4 px-2">
                <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-slate-600">
                  <User className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-slate-900 truncate">{user.name}</p>
                  <p className="text-[10px] text-slate-400 truncate">{user.email}</p>
                </div>
              </div>
              <button 
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-rose-600 hover:bg-rose-50 transition-colors"
              >
                <LogOut className="w-5 h-5" />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-bottom border-slate-200 flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 hover:bg-slate-100 rounded-lg"
            >
              <Menu className="w-6 h-6 text-slate-600" />
            </button>
            <h2 className="text-lg font-semibold text-slate-800 capitalize">
              {view === 'dashboard' ? 'Overview' : view.replace('_', ' ')}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-sm font-medium text-slate-900">{progress.completedQuizzes.length * 100} XP</span>
              <span className="text-[10px] text-emerald-600 font-bold uppercase tracking-tight">Active Learner</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-xs border border-indigo-200">
              {progress.completedQuizzes.length > 0 ? 'A+' : 'S'}
            </div>
            <div className="h-8 w-[1px] bg-slate-200 mx-1 hidden sm:block" />
            <button 
              onClick={handleLogout}
              className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
              title="Sign Out"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* View Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <AnimatePresence mode="wait">
            {view === 'dashboard' && (
              <motion.div 
                key="dashboard"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">Welcome back, {user.name}!</h2>
                    <p className="text-slate-500 text-sm">Track your progress and continue your Industrial Arts mastery.</p>
                  </div>
                  <button 
                    onClick={handleResetProgress}
                    className="flex items-center gap-2 px-4 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50 rounded-xl transition-colors self-start sm:self-center"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Reset All Statistics
                  </button>
                </div>

                {/* Hero Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
                        <Zap className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-500 font-medium">Study Streak</p>
                        <h3 className="text-2xl font-bold text-slate-900">3 Days</h3>
                      </div>
                    </div>
                    <div className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Keep it up!
                    </div>
                  </div>
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
                        <GraduationCap className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-500 font-medium">Average Score</p>
                        <h3 className="text-2xl font-bold text-slate-900">
                          {chartData.length > 0 
                            ? Math.round(chartData.reduce((acc, curr) => acc + curr.score, 0) / chartData.length)
                            : 0}%
                        </h3>
                      </div>
                    </div>
                    <div className="text-xs text-slate-400 font-medium">Based on {chartData.length} quizzes</div>
                  </div>
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
                        <BookOpen className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-500 font-medium">Modules Completed</p>
                        <h3 className="text-2xl font-bold text-slate-900">
                          {progress.completedStudyMaterials?.length || 0} / {STUDY_MATERIALS.length}
                        </h3>
                      </div>
                    </div>
                    <div className="text-xs text-indigo-600 font-semibold cursor-pointer hover:underline" onClick={() => setView('study')}>
                      Continue reading →
                    </div>
                  </div>
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="p-3 bg-rose-50 text-rose-600 rounded-xl">
                        <Gamepad2 className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-500 font-medium">Game Center</p>
                        <h3 className="text-2xl font-bold text-slate-900">Tool Master</h3>
                      </div>
                    </div>
                    <div className="text-xs text-indigo-600 font-semibold cursor-pointer hover:underline" onClick={() => setView('games')}>
                      Play now →
                    </div>
                  </div>
                </div>

                {/* Performance Chart */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <h3 className="text-lg font-bold text-slate-900 mb-6">Learning Progress</h3>
                  <div className="h-[300px] w-full">
                    {chartData.length > 0 ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                          <XAxis 
                            dataKey="name" 
                            axisLine={false} 
                            tickLine={false} 
                            tick={{ fill: '#64748b', fontSize: 12 }}
                            dy={10}
                          />
                          <YAxis 
                            axisLine={false} 
                            tickLine={false} 
                            tick={{ fill: '#64748b', fontSize: 12 }}
                            domain={[0, 100]}
                          />
                          <Tooltip 
                            cursor={{ fill: '#f8fafc' }}
                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                          />
                          <Bar dataKey="score" fill="#4f46e5" radius={[4, 4, 0, 0]} barSize={40} />
                        </BarChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="h-full flex flex-col items-center justify-center text-slate-400">
                        <GraduationCap className="w-12 h-12 mb-2 opacity-20" />
                        <p className="text-sm">Complete a quiz to see your progress</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Certificates Section */}
                {progress.certificates && progress.certificates.length > 0 && (
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-lg font-bold text-slate-900">My Certificates</h3>
                      <Trophy className="w-5 h-5 text-amber-500" />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {progress.certificates.map((cert, idx) => (
                        <div 
                          key={idx}
                          onClick={() => setShowCertificate(cert)}
                          className="p-4 rounded-xl border border-amber-100 bg-amber-50/30 hover:bg-amber-50 transition-all cursor-pointer group flex items-center gap-4"
                        >
                          <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center text-amber-600 shrink-0">
                            <Trophy className="w-6 h-6" />
                          </div>
                          <div className="min-w-0">
                            <h4 className="text-sm font-bold text-slate-800 truncate uppercase tracking-tight">
                              {cert.quizId.replace('_', ' ')}
                            </h4>
                            <p className="text-[10px] text-slate-500 font-medium">Earned on {cert.date}</p>
                          </div>
                          <ChevronRight className="w-4 h-4 text-amber-300 ml-auto group-hover:text-amber-500 transition-colors" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Recent Modules */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-bold text-slate-900">Recommended for You</h3>
                      <button onClick={() => setView('study')} className="text-xs font-semibold text-indigo-600 hover:text-indigo-700">View All</button>
                    </div>
                    <div className="space-y-3">
                      {STUDY_MATERIALS.slice(0, 3).map((material) => (
                        <div 
                          key={material.id}
                          onClick={() => {
                            setSelectedStudy(material);
                            setView('study');
                          }}
                          className="group flex items-center gap-4 p-3 rounded-xl border border-slate-100 hover:border-indigo-200 hover:bg-indigo-50/30 transition-all cursor-pointer"
                        >
                          <div className="w-10 h-10 bg-slate-100 group-hover:bg-indigo-100 rounded-lg flex items-center justify-center text-slate-500 group-hover:text-indigo-600 transition-colors">
                            {renderStudyIcon(material.icon, "w-5 h-5")}
                          </div>
                          <div className="flex-1">
                            <h4 className="text-sm font-semibold text-slate-800">{material.title}</h4>
                            <p className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">{material.category}</p>
                          </div>
                          <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-400 transition-colors" />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-indigo-600 rounded-2xl p-6 text-white relative overflow-hidden">
                    <div className="relative z-10">
                      <h3 className="text-xl font-bold mb-2">Ready for a challenge?</h3>
                      <p className="text-indigo-100 text-sm mb-6 max-w-[240px]">Test your knowledge with our comprehensive Industrial Arts quiz.</p>
                      <button 
                        onClick={handleStartQuiz}
                        className="bg-white text-indigo-600 px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-indigo-50 transition-colors shadow-lg shadow-indigo-900/20"
                      >
                        Start Practice Quiz
                      </button>
                    </div>
                    <GraduationCap className="absolute -bottom-6 -right-6 w-48 h-48 text-indigo-500/20 rotate-12" />
                  </div>
                </div>
              </motion.div>
            )}

            {view === 'materials' && (
              <motion.div 
                key="materials"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-6xl mx-auto"
              >
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">Review Materials</h2>
                  <p className="text-slate-500">Specialized resources categorized by TLE specialization.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {REVIEW_MATERIALS.map((material) => (
                    <div 
                      key={material.id}
                      className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all group"
                    >
                      <div className="flex items-center gap-4 mb-6">
                        <div className="p-4 bg-slate-50 group-hover:bg-indigo-50 rounded-2xl text-slate-600 group-hover:text-indigo-600 transition-colors">
                          {renderMaterialIcon(material.icon, "w-8 h-8")}
                        </div>
                        <div>
                          <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md uppercase tracking-wider">
                            {material.specialization}
                          </span>
                          <h3 className="text-lg font-bold text-slate-900 mt-1">{material.title}</h3>
                        </div>
                      </div>
                      <p className="text-sm text-slate-500 mb-8 leading-relaxed">
                        {material.description}
                      </p>
                      <a 
                        href={material.link}
                        className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-slate-50 text-slate-600 font-bold text-sm group-hover:bg-indigo-600 group-hover:text-white transition-all"
                      >
                        Access Material <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {view === 'lectures' && (
              <motion.div 
                key="lectures"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="max-w-6xl mx-auto"
              >
                {!selectedLecture ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {LECTURES.map((lecture) => (
                      <div 
                        key={lecture.id}
                        onClick={() => setSelectedLecture(lecture)}
                        className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-md hover:border-indigo-200 transition-all cursor-pointer group"
                      >
                        <div className="aspect-video relative overflow-hidden">
                          <img 
                            src={lecture.thumbnail} 
                            alt={lecture.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                            <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center text-indigo-600 shadow-lg transform group-hover:scale-110 transition-transform">
                              <Zap className="w-6 h-6 fill-current" />
                            </div>
                          </div>
                          <div className="absolute bottom-2 right-2 bg-black/70 text-white text-[10px] font-bold px-2 py-1 rounded">
                            {lecture.duration}
                          </div>
                        </div>
                        <div className="p-5">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded uppercase tracking-wider">
                              {lecture.category}
                            </span>
                          </div>
                          <h3 className="font-bold text-slate-900 mb-1 line-clamp-1">{lecture.title}</h3>
                          <p className="text-xs text-slate-500 mb-4">{lecture.instructor}</p>
                          <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                            {lecture.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                      <button 
                        onClick={() => setSelectedLecture(null)}
                        className="flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-indigo-600 transition-colors"
                      >
                        <ArrowLeft className="w-4 h-4" /> Back to Lectures
                      </button>
                    </div>
                    <div className="p-6 md:p-10">
                      <div className="aspect-video bg-slate-900 rounded-2xl mb-8 flex flex-col items-center justify-center text-white text-center p-12 relative overflow-hidden">
                        <img 
                          src={selectedLecture.thumbnail} 
                          alt="" 
                          className="absolute inset-0 w-full h-full object-cover opacity-30 blur-sm"
                          referrerPolicy="no-referrer"
                        />
                        <div className="relative z-10">
                          <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center mb-6 mx-auto border border-white/30">
                            <Zap className="w-10 h-10 fill-white" />
                          </div>
                          <h2 className="text-2xl md:text-3xl font-bold mb-4">{selectedLecture.title}</h2>
                          <p className="text-indigo-200 font-medium mb-2">Instructor: {selectedLecture.instructor}</p>
                          <div className="flex items-center justify-center gap-4 text-sm text-white/60">
                            <span>{selectedLecture.duration}</span>
                            <span>•</span>
                            <span>{selectedLecture.category}</span>
                          </div>
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-white/10">
                          <div className="h-full bg-indigo-500 w-1/3" />
                        </div>
                      </div>
                      
                      <div className="max-w-3xl mx-auto">
                        <h3 className="text-xl font-bold text-slate-900 mb-4">About this Lecture</h3>
                        <p className="text-slate-600 leading-relaxed mb-8">
                          {selectedLecture.description}
                        </p>
                        
                        <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                          <h4 className="font-bold text-slate-800 mb-4">Lecture Highlights</h4>
                          <ul className="space-y-3">
                            {[
                              "Foundational concepts and definitions",
                              "Real-world applications in industry",
                              "Safety protocols and best practices",
                              "Summary and key takeaways"
                            ].map((item, i) => (
                              <li key={i} className="flex items-start gap-3 text-sm text-slate-600">
                                <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {view === 'study' && (
              <motion.div 
                key="study"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="max-w-4xl mx-auto"
              >
                {!selectedStudy ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {STUDY_MATERIALS.map((material) => {
                      const isCompleted = progress.completedStudyMaterials?.includes(material.id);
                      return (
                        <div 
                          key={material.id}
                          onClick={() => setSelectedStudy(material)}
                          className={cn(
                            "bg-white p-6 rounded-2xl border shadow-sm hover:shadow-md transition-all cursor-pointer group relative overflow-hidden",
                            isCompleted ? "border-emerald-100" : "border-slate-200 hover:border-indigo-200"
                          )}
                        >
                          {isCompleted && (
                            <div className="absolute top-0 right-0 p-2">
                              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                            </div>
                          )}
                          <div className="flex items-start justify-between mb-6">
                            <div className={cn(
                              "p-4 rounded-2xl transition-colors",
                              isCompleted ? "bg-emerald-50 text-emerald-600" : "bg-slate-50 group-hover:bg-indigo-50 text-slate-600 group-hover:text-indigo-600"
                            )}>
                              {renderStudyIcon(material.icon, "w-8 h-8")}
                            </div>
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-100 px-2 py-1 rounded-md">
                              {material.category}
                            </span>
                          </div>
                          <h3 className="text-xl font-bold text-slate-900 mb-2">{material.title}</h3>
                          <p className="text-sm text-slate-500 mb-6 line-clamp-2">
                            Learn the fundamentals of {material.title.toLowerCase()}, including essential tools, safety rules, and core techniques.
                          </p>
                          <div className={cn(
                            "flex items-center font-bold text-sm",
                            isCompleted ? "text-emerald-600" : "text-indigo-600"
                          )}>
                            {isCompleted ? "Review Module" : "Read Module"} <ChevronRight className="w-4 h-4 ml-1" />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                      <button 
                        onClick={() => setSelectedStudy(null)}
                        className="flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-indigo-600 transition-colors"
                      >
                        <ArrowLeft className="w-4 h-4" /> Back to Modules
                      </button>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full uppercase tracking-wider">
                          {selectedStudy.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-8 md:p-12">
                      <div className="markdown-body">
                        <ReactMarkdown>{selectedStudy.content}</ReactMarkdown>
                      </div>
                    </div>
                    <div className="p-6 border-t border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row gap-4 justify-center items-center">
                      <button 
                        onClick={() => toggleStudyCompletion(selectedStudy.id)}
                        className={cn(
                          "flex items-center gap-2 px-8 py-3 rounded-xl font-bold transition-all shadow-lg",
                          progress.completedStudyMaterials?.includes(selectedStudy.id)
                            ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-200 shadow-emerald-100"
                            : "bg-white text-slate-700 border border-slate-200 hover:border-indigo-600 hover:text-indigo-600 shadow-slate-100"
                        )}
                      >
                        {progress.completedStudyMaterials?.includes(selectedStudy.id) ? (
                          <>
                            <CheckCircle2 className="w-4 h-4" /> Completed
                          </>
                        ) : (
                          "Mark as Completed"
                        )}
                      </button>
                      <button 
                        onClick={() => setView('quiz')}
                        className="flex items-center gap-2 bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
                      >
                        Take a Quiz on this Topic <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {view === 'quiz' && (
              <motion.div 
                key="quiz"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="max-w-2xl mx-auto"
              >
                {!quizState.active ? (
                  <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl text-center">
                    <div className="w-20 h-20 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <GraduationCap className="w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">Practice Quiz</h3>
                    <p className="text-slate-500 mb-8">
                      This quiz covers various topics in Industrial Arts including Carpentry, Electricity, and Metalwork. 
                      There are {QUIZ_QUESTIONS.length} questions in total.
                    </p>
                    <div className="grid grid-cols-2 gap-4 mb-8 text-left">
                      <div className="p-4 bg-slate-50 rounded-2xl">
                        <p className="text-xs text-slate-400 font-bold uppercase mb-1">Questions</p>
                        <p className="text-lg font-bold text-slate-800">{QUIZ_QUESTIONS.length}</p>
                      </div>
                      <div className="p-4 bg-slate-50 rounded-2xl">
                        <p className="text-xs text-slate-400 font-bold uppercase mb-1">Time Limit</p>
                        <p className="text-lg font-bold text-slate-800">None</p>
                      </div>
                    </div>
                    <button 
                      onClick={handleStartQuiz}
                      className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
                    >
                      Start Quiz Now
                    </button>
                  </div>
                ) : quizState.finished ? (
                  <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl text-center">
                    <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 relative">
                      <Trophy className="w-12 h-12" />
                      <motion.div 
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-2 -right-2 bg-white rounded-full p-1 shadow-md"
                      >
                        <CheckCircle2 className="w-8 h-8 text-emerald-500" />
                      </motion.div>
                    </div>
                    <h3 className="text-3xl font-bold text-slate-900 mb-2">Quiz Completed!</h3>
                    <p className="text-slate-500 mb-8">Great job! You've finished the Industrial Arts review quiz.</p>
                    
                    <div className="bg-slate-50 rounded-3xl p-8 mb-8">
                      <div className="text-5xl font-black text-indigo-600 mb-2">
                        {Math.round((quizState.score / QUIZ_QUESTIONS.length) * 100)}%
                      </div>
                      <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Your Score</p>
                      <div className="mt-4 text-slate-600 font-medium">
                        You got {quizState.score} out of {QUIZ_QUESTIONS.length} questions correct.
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                      <button 
                        onClick={() => setView('dashboard')}
                        className="flex-1 bg-slate-100 text-slate-600 py-4 rounded-2xl font-bold hover:bg-slate-200 transition-all"
                      >
                        Back to Dashboard
                      </button>
                      {(quizState.score / QUIZ_QUESTIONS.length) >= 0.8 && (
                        <button 
                          onClick={() => setShowCertificate({
                            quizId: 'general_ia_quiz',
                            date: new Date().toLocaleDateString(),
                            score: Math.round((quizState.score / QUIZ_QUESTIONS.length) * 100)
                          })}
                          className="flex-1 bg-amber-500 text-white py-4 rounded-2xl font-bold hover:bg-amber-600 transition-all shadow-lg shadow-amber-200 flex items-center justify-center gap-2"
                        >
                          <Trophy className="w-5 h-5" /> View Certificate
                        </button>
                      )}
                      <button 
                        onClick={handleStartQuiz}
                        className="flex-1 bg-indigo-600 text-white py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
                      >
                        Try Again
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                        Question {quizState.currentQuestion + 1} of {QUIZ_QUESTIONS.length}
                      </span>
                      <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                        {QUIZ_QUESTIONS[quizState.currentQuestion].category}
                      </span>
                    </div>
                    
                    <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden mb-8">
                      <motion.div 
                        className="h-full bg-indigo-600"
                        initial={{ width: 0 }}
                        animate={{ width: `${((quizState.currentQuestion) / QUIZ_QUESTIONS.length) * 100}%` }}
                      />
                    </div>

                    <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                      <h3 className="text-xl font-bold text-slate-900 mb-8">
                        {QUIZ_QUESTIONS[quizState.currentQuestion].text}
                      </h3>
                      
                      <div className="space-y-3">
                        {QUIZ_QUESTIONS[quizState.currentQuestion].options.map((option, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleAnswer(idx)}
                            className="w-full text-left p-4 rounded-2xl border border-slate-200 hover:border-indigo-600 hover:bg-indigo-50/50 transition-all group flex items-center justify-between"
                          >
                            <span className="font-medium text-slate-700 group-hover:text-indigo-700">{option}</span>
                            <div className="w-6 h-6 rounded-full border-2 border-slate-200 group-hover:border-indigo-600 flex items-center justify-center transition-colors">
                              <div className="w-2.5 h-2.5 rounded-full bg-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
            {view === 'games' && (
              <motion.div 
                key="games"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="max-w-4xl mx-auto"
              >
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">Learning Games</h2>
                  <p className="text-slate-500">Fun and interactive ways to master Industrial Arts concepts.</p>
                </div>
                <ToolMasterGame onFinish={(score) => {
                  // Optional: save high score or just go back
                  setView('dashboard');
                }} />
              </motion.div>
            )}

            {view === 'teacher-dashboard' && (
              <motion.div 
                key="teacher-dashboard"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <TeacherDashboard />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Certificate Modal */}
      <AnimatePresence>
        {showCertificate && (
          <Certificate 
            {...showCertificate} 
            onClose={() => setShowCertificate(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
