import React, { useState, Component } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Users, ArrowRight, ArrowLeft, Share2, Copy, Check } from 'lucide-react';
// Types
interface QuizAnswer {
  questionId: number;
  value: number;
}
interface VibeResult {
  primary: string;
  secondary: string;
  description: string;
  gradient: string;
  icon: string;
}
interface WaitlistData {
  name: string;
  email: string;
  city?: string;
  referralCode?: string;
}
// Quiz Questions
const quizQuestions = [{
  id: 1,
  text: "When you're stressed, you usually...",
  left: 'Seek solitude',
  right: 'Talk it out'
}, {
  id: 2,
  text: 'You recharge by...',
  left: 'Being alone',
  right: 'Being with others'
}, {
  id: 3,
  text: 'In conversations, you prefer...',
  left: 'Deep topics',
  right: 'Light & fun'
}, {
  id: 4,
  text: 'You make decisions based on...',
  left: 'Logic & facts',
  right: 'Feelings & values'
}, {
  id: 5,
  text: 'When meeting new people, you...',
  left: 'Observe first',
  right: 'Jump right in'
}, {
  id: 6,
  text: 'You express care through...',
  left: 'Actions',
  right: 'Words'
}, {
  id: 7,
  text: 'Conflict makes you feel...',
  left: 'Uncomfortable',
  right: 'Energized to resolve'
}, {
  id: 8,
  text: 'You prefer plans that are...',
  left: 'Structured',
  right: 'Flexible'
}, {
  id: 9,
  text: 'Your ideal weekend involves...',
  left: 'Quiet reflection',
  right: 'Social activities'
}, {
  id: 10,
  text: 'You share emotions...',
  left: 'Rarely',
  right: 'Openly'
}, {
  id: 11,
  text: 'You value friendships that are...',
  left: 'Deep & few',
  right: 'Broad & many'
}, {
  id: 12,
  text: 'When helping friends, you...',
  left: 'Give advice',
  right: 'Listen & support'
}, {
  id: 13,
  text: 'You feel most yourself when...',
  left: 'Alone',
  right: 'With close friends'
}, {
  id: 14,
  text: 'Your energy style is...',
  left: 'Steady & calm',
  right: 'Dynamic & varied'
}, {
  id: 15,
  text: 'You handle emotions by...',
  left: 'Processing internally',
  right: 'Expressing outwardly'
}, {
  id: 16,
  text: 'In groups, you tend to...',
  left: 'Listen more',
  right: 'Share more'
}, {
  id: 17,
  text: 'You connect through...',
  left: 'Shared interests',
  right: 'Shared feelings'
}, {
  id: 18,
  text: 'Your friendship style is...',
  left: 'Thoughtful & intentional',
  right: 'Spontaneous & warm'
}];
// Vibe Types
const vibeTypes: Record<string, VibeResult> = {
  sage: {
    primary: 'Sage Vibe',
    secondary: 'Reflective Connector',
    description: "You're grounded, insightful, and deeply thoughtful. You form connections through meaningful conversations and shared understanding. Your friendships are intentional and rich with depth.",
    gradient: 'from-purple-400 to-blue-500',
    icon: '🌙'
  },
  spark: {
    primary: 'Spark Vibe',
    secondary: 'Energetic Catalyst',
    description: 'You bring warmth and energy to every connection. You light up rooms and create joy through spontaneity and genuine enthusiasm. Your friendships are vibrant and full of life.',
    gradient: 'from-coral-400 to-orange-500',
    icon: '✨'
  },
  anchor: {
    primary: 'Anchor Vibe',
    secondary: 'Steady Supporter',
    description: "You're reliable, caring, and deeply present. You create safe spaces for others and show love through consistent actions. Your friendships are stable and nurturing.",
    gradient: 'from-blue-400 to-teal-500',
    icon: '⚓'
  },
  bloom: {
    primary: 'Bloom Vibe',
    secondary: 'Growth Companion',
    description: "You're open-hearted, curious, and always evolving. You inspire growth in yourself and others through empathy and adaptability. Your friendships flourish with mutual support.",
    gradient: 'from-pink-400 to-purple-500',
    icon: '🌸'
  }
};
// Calculate Vibe based on answers
const calculateVibe = (answers: QuizAnswer[]): VibeResult => {
  const total = answers.reduce((sum, answer) => sum + answer.value, 0);
  const average = total / answers.length;
  if (average <= 2.5) return vibeTypes.sage;
  if (average <= 4) return vibeTypes.anchor;
  if (average <= 5.5) return vibeTypes.bloom;
  return vibeTypes.spark;
};
// Landing Page Component
const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  return <motion.div initial={{
    opacity: 0
  }} animate={{
    opacity: 1
  }} exit={{
    opacity: 0
  }} className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex flex-col">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div animate={{
        scale: [1, 1.2, 1],
        rotate: [0, 180, 360]
      }} transition={{
        duration: 20,
        repeat: Infinity,
        ease: 'linear'
      }} className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30" />
        <motion.div animate={{
        scale: [1.2, 1, 1.2],
        rotate: [360, 180, 0]
      }} transition={{
        duration: 25,
        repeat: Infinity,
        ease: 'linear'
      }} className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30" />
      </div>
      {/* Content */}
      <div className="relative flex-1 flex flex-col items-center justify-center px-6 py-12">
        <motion.div initial={{
        y: 20,
        opacity: 0
      }} animate={{
        y: 0,
        opacity: 1
      }} transition={{
        delay: 0.2
      }} className="text-center max-w-4xl">
          <motion.div animate={{
          rotate: [0, 5, -5, 0]
        }} transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut'
        }} className="inline-block mb-6">
            <Heart className="w-16 h-16 text-coral-500 fill-coral-400" />
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-bold text-gray-800 mb-6 leading-tight">
            Find Real Friendship
            <br />
            Through{' '}
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Emotional Intelligence
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            Discover your vibe, understand how you connect, and find friends who
            truly align.
          </p>
          <motion.button whileHover={{
          scale: 1.05
        }} whileTap={{
          scale: 0.95
        }} onClick={() => navigate('/intro')} className="group bg-gradient-to-r from-purple-500 to-blue-500 text-white px-10 py-5 rounded-full text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center gap-3 mx-auto">
            Start Your Vibe Discovery
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>
        {/* Feature Pills */}
        <motion.div initial={{
        y: 20,
        opacity: 0
      }} animate={{
        y: 0,
        opacity: 1
      }} transition={{
        delay: 0.4
      }} className="flex flex-wrap gap-4 justify-center mt-16">
          {[{
          icon: Sparkles,
          text: '18 thoughtful questions'
        }, {
          icon: Heart,
          text: 'Personalized insights'
        }, {
          icon: Users,
          text: 'Find your circle'
        }].map((feature, index) => <div key={index} className="flex items-center gap-2 bg-white/60 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg">
              <feature.icon className="w-5 h-5 text-purple-600" />
              <span className="text-gray-700 font-medium">{feature.text}</span>
            </div>)}
        </motion.div>
      </div>
      {/* Footer */}
      <footer className="relative py-8 text-center text-gray-500 text-sm">
        <div className="flex gap-6 justify-center">
          <a href="#" className="hover:text-purple-600 transition-colors">
            About
          </a>
          <a href="#" className="hover:text-purple-600 transition-colors">
            Privacy
          </a>
          <a href="#" className="hover:text-purple-600 transition-colors">
            Contact
          </a>
        </div>
      </footer>
    </motion.div>;
};
// Quiz Intro Component
const QuizIntro: React.FC = () => {
  const navigate = useNavigate();
  return <motion.div initial={{
    opacity: 0
  }} animate={{
    opacity: 1
  }} exit={{
    opacity: 0
  }} className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center px-6 py-12">
      <div className="max-w-2xl w-full">
        <motion.div initial={{
        scale: 0.9,
        opacity: 0
      }} animate={{
        scale: 1,
        opacity: 1
      }} transition={{
        delay: 0.2
      }} className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-12">
          <div className="text-center mb-8">
            <motion.div animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 5, -5, 0]
          }} transition={{
            duration: 4,
            repeat: Infinity
          }} className="inline-block mb-6">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-400 to-blue-500 rounded-full flex items-center justify-center text-4xl shadow-lg">
                ✨
              </div>
            </motion.div>
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Ready to Discover Your Vibe?
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              This is an 18-question journey to uncover how you connect and
              recharge. Take your time, be honest, and let your authentic self
              shine through.
            </p>
          </div>
          <div className="space-y-4 mb-8">
            {['No right or wrong answers', 'Takes about 5 minutes', 'Your responses are private'].map((item, index) => <motion.div key={index} initial={{
            x: -20,
            opacity: 0
          }} animate={{
            x: 0,
            opacity: 1
          }} transition={{
            delay: 0.3 + index * 0.1
          }} className="flex items-center gap-3 text-gray-700">
                <div className="w-2 h-2 bg-purple-500 rounded-full" />
                <span className="text-lg">{item}</span>
              </motion.div>)}
          </div>
          <motion.button whileHover={{
          scale: 1.02
        }} whileTap={{
          scale: 0.98
        }} onClick={() => navigate('/quiz')} className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white px-8 py-5 rounded-full text-xl font-semibold shadow-xl hover:shadow-2xl transition-all duration-300">
            Start Journey
          </motion.button>
        </motion.div>
      </div>
    </motion.div>;
};
// Quiz Component
const Quiz: React.FC = () => {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [sliderValue, setSliderValue] = useState(4);
  const question = quizQuestions[currentQuestion];
  const progress = (currentQuestion + 1) / quizQuestions.length * 100;
  const handleNext = () => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = {
      questionId: question.id,
      value: sliderValue
    };
    setAnswers(newAnswers);
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSliderValue(newAnswers[currentQuestion + 1]?.value || 4);
    } else {
      // Quiz complete - navigate to results
      const vibe = calculateVibe(newAnswers);
      navigate('/results', {
        state: {
          vibe,
          answers: newAnswers
        }
      });
    }
  };
  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setSliderValue(answers[currentQuestion - 1]?.value || 4);
    } else {
      navigate('/intro');
    }
  };
  return <motion.div initial={{
    opacity: 0
  }} animate={{
    opacity: 1
  }} exit={{
    opacity: 0
  }} className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex flex-col px-6 py-8">
      {/* Progress Bar */}
      <div className="max-w-2xl w-full mx-auto mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-600">
            Question {currentQuestion + 1} of {quizQuestions.length}
          </span>
          <span className="text-sm font-medium text-purple-600">
            {Math.round(progress)}%
          </span>
        </div>
        <div className="w-full h-2 bg-white/60 rounded-full overflow-hidden">
          <motion.div initial={{
          width: 0
        }} animate={{
          width: `${progress}%`
        }} transition={{
          duration: 0.3
        }} className="h-full bg-gradient-to-r from-purple-500 to-blue-500" />
        </div>
      </div>
      {/* Question Card */}
      <div className="flex-1 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div key={currentQuestion} initial={{
          x: 50,
          opacity: 0
        }} animate={{
          x: 0,
          opacity: 1
        }} exit={{
          x: -50,
          opacity: 0
        }} transition={{
          duration: 0.3
        }} className="max-w-2xl w-full">
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-12">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-12 text-center leading-relaxed">
                {question.text}
              </h3>
              <div className="mb-8">
                <input type="range" min="1" max="7" value={sliderValue} onChange={e => setSliderValue(Number(e.target.value))} className="w-full h-3 bg-gradient-to-r from-purple-200 to-blue-200 rounded-full appearance-none cursor-pointer slider" style={{
                background: `linear-gradient(to right, rgb(192 132 252) 0%, rgb(147 197 253) ${(sliderValue - 1) / 6 * 100}%, rgb(219 234 254) ${(sliderValue - 1) / 6 * 100}%, rgb(219 234 254) 100%)`
              }} />
                <div className="flex justify-between mt-4">
                  <span className="text-sm md:text-base text-gray-600 font-medium">
                    {question.left}
                  </span>
                  <span className="text-sm md:text-base text-gray-600 font-medium">
                    {question.right}
                  </span>
                </div>
              </div>
              {/* Value Indicator */}
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full text-white font-bold text-xl shadow-lg">
                  {sliderValue}
                </div>
              </div>
              {/* Navigation Buttons */}
              <div className="flex gap-4">
                <motion.button whileHover={{
                scale: 1.02
              }} whileTap={{
                scale: 0.98
              }} onClick={handleBack} className="flex items-center gap-2 px-6 py-4 rounded-full border-2 border-gray-300 text-gray-700 font-semibold hover:border-purple-500 hover:text-purple-600 transition-all">
                  <ArrowLeft className="w-5 h-5" />
                  Back
                </motion.button>
                <motion.button whileHover={{
                scale: 1.02
              }} whileTap={{
                scale: 0.98
              }} onClick={handleNext} className="flex-1 bg-gradient-to-r from-purple-500 to-blue-500 text-white px-8 py-4 rounded-full font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2">
                  {currentQuestion < quizQuestions.length - 1 ? 'Next' : 'See Results'}
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>;
};
// Results Component
const Results: React.FC = () => {
  const navigate = useNavigate();
  const location = window.location as any;
  const {
    vibe
  } = location.state || {
    vibe: vibeTypes.sage
  };
  const [copied, setCopied] = useState(false);
  const shareUrl = `https://vibecirqle.com/share/${vibe.primary.toLowerCase().replace(' ', '-')}`;
  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return <motion.div initial={{
    opacity: 0
  }} animate={{
    opacity: 1
  }} exit={{
    opacity: 0
  }} className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center px-6 py-12">
      <div className="max-w-2xl w-full">
        <motion.div initial={{
        scale: 0.9,
        opacity: 0,
        y: 20
      }} animate={{
        scale: 1,
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.5
      }} className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden">
          {/* Vibe Header */}
          <div className={`bg-gradient-to-r ${vibe.gradient} p-8 md:p-12 text-white text-center`}>
            <motion.div animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 10, -10, 0]
          }} transition={{
            duration: 3,
            repeat: Infinity
          }} className="text-6xl mb-4">
              {vibe.icon}
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold mb-2">
              {vibe.primary}
            </h2>
            <p className="text-xl md:text-2xl opacity-90">{vibe.secondary}</p>
          </div>
          {/* Description */}
          <div className="p-8 md:p-12">
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8">
              {vibe.description}
            </p>
            {/* Share Section */}
            <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-6 mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <Share2 className="w-5 h-5" />
                Share Your Vibe
              </h3>
              <div className="flex gap-2">
                <input type="text" value={shareUrl} readOnly className="flex-1 px-4 py-3 bg-white rounded-xl border border-gray-200 text-gray-600 text-sm" />
                <motion.button whileHover={{
                scale: 1.05
              }} whileTap={{
                scale: 0.95
              }} onClick={handleCopy} className="px-6 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl font-semibold flex items-center gap-2">
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Copied!' : 'Copy'}
                </motion.button>
              </div>
            </div>
            {/* CTA */}
            <motion.button whileHover={{
            scale: 1.02
          }} whileTap={{
            scale: 0.98
          }} onClick={() => navigate('/waitlist', {
            state: {
              vibe
            }
          })} className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white px-8 py-5 rounded-full text-xl font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2">
              Join Waitlist for Full VibeCirqle App
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </motion.div>;
};
// Waitlist Component
const Waitlist: React.FC = () => {
  const navigate = useNavigate();
  const location = window.location as any;
  const {
    vibe
  } = location.state || {};
  const [formData, setFormData] = useState<WaitlistData>({
    name: '',
    email: '',
    city: '',
    referralCode: ''
  });
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would submit to a backend
    console.log('Waitlist submission:', formData);
    navigate('/thank-you', {
      state: {
        formData,
        vibe
      }
    });
  };
  return <motion.div initial={{
    opacity: 0
  }} animate={{
    opacity: 1
  }} exit={{
    opacity: 0
  }} className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center px-6 py-12">
      <div className="max-w-2xl w-full">
        <motion.div initial={{
        scale: 0.9,
        opacity: 0
      }} animate={{
        scale: 1,
        opacity: 1
      }} transition={{
        delay: 0.2
      }} className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-12">
          <div className="text-center mb-8">
            <motion.div animate={{
            y: [0, -10, 0]
          }} transition={{
            duration: 2,
            repeat: Infinity
          }} className="inline-block mb-6">
              <Users className="w-16 h-16 text-purple-500" />
            </motion.div>
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Join the Circle
            </h2>
            <p className="text-xl text-gray-600">
              Be among the first to experience VibeCirqle when we launch.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Name *
              </label>
              <input type="text" required value={formData.name} onChange={e => setFormData({
              ...formData,
              name: e.target.value
            })} className="w-full px-4 py-4 bg-white rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors text-gray-800" placeholder="Your name" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email *
              </label>
              <input type="email" required value={formData.email} onChange={e => setFormData({
              ...formData,
              email: e.target.value
            })} className="w-full px-4 py-4 bg-white rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors text-gray-800" placeholder="your@email.com" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                City (Optional)
              </label>
              <input type="text" value={formData.city} onChange={e => setFormData({
              ...formData,
              city: e.target.value
            })} className="w-full px-4 py-4 bg-white rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors text-gray-800" placeholder="Where are you based?" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Referral Code (Optional)
              </label>
              <input type="text" value={formData.referralCode} onChange={e => setFormData({
              ...formData,
              referralCode: e.target.value
            })} className="w-full px-4 py-4 bg-white rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors text-gray-800" placeholder="Got a code from a friend?" />
            </div>
            <motion.button whileHover={{
            scale: 1.02
          }} whileTap={{
            scale: 0.98
          }} type="submit" className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white px-8 py-5 rounded-full text-xl font-semibold shadow-xl hover:shadow-2xl transition-all duration-300">
              Join the Waitlist
            </motion.button>
          </form>
        </motion.div>
      </div>
    </motion.div>;
};
// Thank You Component
const ThankYou: React.FC = () => {
  const location = window.location as any;
  const {
    formData,
    vibe
  } = location.state || {};
  const [copied, setCopied] = useState(false);
  const referralLink = `https://vibecirqle.com/join?ref=${formData?.email?.split('@')[0] || 'friend'}`;
  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return <motion.div initial={{
    opacity: 0
  }} animate={{
    opacity: 1
  }} exit={{
    opacity: 0
  }} className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center px-6 py-12 relative overflow-hidden">
      {/* Animated Circles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => <motion.div key={i} animate={{
        scale: [1, 1.5, 1],
        opacity: [0.3, 0.6, 0.3],
        x: [0, Math.random() * 100 - 50, 0],
        y: [0, Math.random() * 100 - 50, 0]
      }} transition={{
        duration: 4 + i,
        repeat: Infinity,
        delay: i * 0.5
      }} className={`absolute w-32 h-32 rounded-full bg-gradient-to-br ${i % 3 === 0 ? 'from-purple-300 to-blue-300' : i % 3 === 1 ? 'from-pink-300 to-purple-300' : 'from-blue-300 to-teal-300'} blur-2xl`} style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`
      }} />)}
      </div>
      <div className="max-w-2xl w-full relative z-10">
        <motion.div initial={{
        scale: 0.8,
        opacity: 0,
        y: 20
      }} animate={{
        scale: 1,
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.6,
        type: 'spring'
      }} className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-12 text-center">
          <motion.div animate={{
          rotate: [0, 360],
          scale: [1, 1.2, 1]
        }} transition={{
          duration: 2,
          repeat: Infinity,
          repeatDelay: 1
        }} className="inline-block mb-6">
            <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-4xl shadow-lg">
              🎉
            </div>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            You're In!
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 mb-8">
            Your vibe is now part of the circle.
          </p>
          <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-6 mb-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              🚀 Move Up the Waitlist
            </h3>
            <p className="text-gray-600 mb-4">
              Share your referral link and get early access for every 3 friends
              who join!
            </p>
            <div className="flex gap-2 mb-4">
              <input type="text" value={referralLink} readOnly className="flex-1 px-4 py-3 bg-white rounded-xl border border-gray-200 text-gray-600 text-sm" />
              <motion.button whileHover={{
              scale: 1.05
            }} whileTap={{
              scale: 0.95
            }} onClick={handleCopy} className="px-6 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl font-semibold flex items-center gap-2">
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied!' : 'Copy'}
              </motion.button>
            </div>
            <div className="flex justify-center gap-3">
              {['Twitter', 'Facebook', 'LinkedIn'].map(platform => <motion.button key={platform} whileHover={{
              scale: 1.1
            }} whileTap={{
              scale: 0.9
            }} className="px-4 py-2 bg-white rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors shadow-sm">
                  {platform}
                </motion.button>)}
            </div>
          </div>
          {vibe && <div className="text-center">
              <p className="text-gray-600 mb-4">
                Your {vibe.primary} journey continues soon...
              </p>
              <div className={`inline-block px-6 py-3 bg-gradient-to-r ${vibe.gradient} rounded-full text-white font-semibold shadow-lg`}>
                {vibe.icon} {vibe.primary}
              </div>
            </div>}
        </motion.div>
      </div>
    </motion.div>;
};
// Main App Component
export const VibeCirqle: React.FC<{
  'data-id'?: string;
}> = ({
  'data-id': dataId
}) => {
  return <div data-id={dataId} className="w-full min-h-screen font-sans">
      <Router>
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/intro" element={<QuizIntro />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/results" element={<Results />} />
            <Route path="/waitlist" element={<Waitlist />} />
            <Route path="/thank-you" element={<ThankYou />} />
          </Routes>
        </AnimatePresence>
      </Router>
      <style>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: linear-gradient(135deg, rgb(168 85 247), rgb(59 130 246));
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
          transition: transform 0.2s;
        }
        .slider::-webkit-slider-thumb:hover {
          transform: scale(1.2);
        }
        .slider::-moz-range-thumb {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: linear-gradient(135deg, rgb(168 85 247), rgb(59 130 246));
          cursor: pointer;
          border: none;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
          transition: transform 0.2s;
        }
        .slider::-moz-range-thumb:hover {
          transform: scale(1.2);
        }
      `}</style>
    </div>;
};