import React, { useState } from 'react';
import { Menu, X, Send, Moon, Star, Heart } from 'lucide-react';

export default function SunnyCosmicApp() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedZodiac, setSelectedZodiac] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  // 🌈 ZODIAC COLOR SYSTEM - Fire/Earth/Air/Water
  const zodiacColors = {
    // Fire Signs - RED
    'Aries': '#ff0000',       // ♈ Red
    'Leo': '#ff0000',         // ♌ Red
    'Sagittarius': '#ff0000', // ♐ Red
    // Earth Signs - GREEN
    'Taurus': '#00cc44',      // ♉ Green
    'Virgo': '#00cc44',       // ♍ Green
    'Capricorn': '#00cc44',   // ♑ Green
    // Air Signs - WHITE
    'Gemini': '#f5f5f5',      // ♊ White
    'Libra': '#f5f5f5',       // ♎ White
    'Aquarius': '#f5f5f5',    // ♒ White
    // Water Signs - BLUE
    'Cancer': '#0066ff',      // ♋ Blue
    'Scorpio': '#0066ff',     // ♏ Blue
    'Pisces': '#0066ff',      // ♓ Blue
  };
  const [discussions, setDiscussions] = useState([
    {
      id: 1,
      author: 'Luna92',
      title: 'Did anyone else feel the Moon square Pluto energy?',
      content: 'I was exhausted yesterday... it was intense',
      date: '2 hours ago',
      replies: 12,
    },
    {
      id: 2,
      author: 'CosmicSeeker',
      title: 'Mercury Retrograde tips that actually helped',
      content: 'Here are the things that made a difference for me...',
      date: '5 hours ago',
      replies: 8,
    },
    {
      id: 3,
      author: 'TarotTruther',
      title: 'Which tarot deck do you recommend for beginners?',
      content: 'Looking to start my tarot journey. Any suggestions?',
      date: '1 day ago',
      replies: 24,
    },
  ]);
  const [newDiscussion, setNewDiscussion] = useState('');
  const [submittedQuestions, setSubmittedQuestions] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    birthDate: '',
    birthTime: '',
    birthPlace: '',
    question: '',
  });

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmitQuestion = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.question) {
      setSubmittedQuestions([...submittedQuestions, { ...formData, id: Date.now() }]);
      setFormData({ name: '', email: '', birthDate: '', birthTime: '', birthPlace: '', question: '' });
      alert('✨ Your question has been submitted! I\'ll review your chart and get back to you soon.');
    } else {
      alert('Please fill in Name, Email, and Question fields.');
    }
  };

  const handleAddDiscussion = () => {
    if (newDiscussion.trim()) {
      setDiscussions([
        {
          id: discussions.length + 1,
          author: 'Anonymous',
          title: newDiscussion,
          content: 'Just shared their thoughts...',
          date: 'just now',
          replies: 0,
        },
        ...discussions,
      ]);
      setNewDiscussion('');
    }
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'astrology', label: 'Astrology' },
    { id: 'tarot', label: 'Tarot' },
    { id: 'discussions', label: 'Discussions' },
    { id: 'ask', label: 'Ask a Question' },
    { id: 'about', label: 'About' },
  ];

  return (
    <div style={{ background: '#0a0e27', color: '#e8d5c4', minHeight: '100vh', fontFamily: "'Poppins', 'Segoe UI', sans-serif" }}>
      {/* Navigation */}
      <nav style={{
        background: 'linear-gradient(135deg, #1a1f3a 0%, #2d1b4e 100%)',
        padding: '20px 40px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '2px solid #c9a961',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
      }}>
        <h1 style={{
          fontSize: '28px',
          fontWeight: '700',
          background: 'linear-gradient(135deg, #f4d03f 0%, #e8b923 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          margin: 0,
        }}>☀️ Sunny Cosmic</h1>

        {/* Desktop Menu */}
        <div style={{
          display: 'flex',
          gap: '30px',
          alignItems: 'center',
        }}>
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              style={{
                background: 'none',
                border: 'none',
                color: currentPage === item.id ? '#f4d03f' : '#e8d5c4',
                cursor: 'pointer',
                fontSize: '15px',
                fontWeight: currentPage === item.id ? '600' : '500',
                borderBottom: currentPage === item.id ? '2px solid #f4d03f' : 'none',
                paddingBottom: '5px',
                transition: 'all 0.3s ease',
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            background: 'none',
            border: 'none',
            color: '#f4d03f',
            cursor: 'pointer',
            display: 'none',
            fontSize: '24px',
          }}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          background: '#1a1f3a',
          padding: '20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}>
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => {
                setCurrentPage(item.id);
                setMenuOpen(false);
              }}
              style={{
                background: currentPage === item.id ? '#2d1b4e' : 'transparent',
                border: 'none',
                color: currentPage === item.id ? '#f4d03f' : '#e8d5c4',
                cursor: 'pointer',
                fontSize: '16px',
                padding: '10px',
                borderRadius: '8px',
                textAlign: 'left',
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      {/* HOME PAGE */}
      {currentPage === 'home' && (
        <div>
          {/* Hero */}
          <section style={{
            background: 'linear-gradient(135deg, rgba(244, 208, 63, 0.1) 0%, rgba(200, 160, 255, 0.1) 100%)',
            padding: '100px 40px',
            textAlign: 'center',
            borderBottom: '1px solid #c9a961',
            animation: 'fadeIn 0.8s ease',
          }}>
            <h2 style={{
              fontSize: '56px',
              fontWeight: '700',
              marginBottom: '20px',
              background: 'linear-gradient(135deg, #f4d03f 0%, #e8b923 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>Your Daily Cosmic Forecast</h2>
            <p style={{
              fontSize: '18px',
              maxWidth: '600px',
              margin: '0 auto 30px',
              color: '#d4c5b9',
            }}>
              Discover astrology insights, tarot guidance, and spiritual wisdom tailored for you. ✨
            </p>
            <button 
              onClick={() => setCurrentPage('horoscope')}
              style={{
                background: 'linear-gradient(135deg, #f4d03f 0%, #e8b923 100%)',
                border: 'none',
                padding: '15px 40px',
                borderRadius: '50px',
                fontSize: '16px',
                fontWeight: '600',
                color: '#0a0e27',
                cursor: 'pointer',
                transition: 'transform 0.3s ease',
                marginBottom: '20px',
              }}
              onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
              onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
            >
              📖 Read Today's Forecast
            </button>
          </section>

          {/* Energy Cards */}
          <section style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '30px',
            padding: '60px 40px',
            maxWidth: '1200px',
            margin: '0 auto',
          }}>
            {[
              {
                title: '☀️ Today\'s Energy',
                text: 'The Sun enters a harmonious aspect. This is a day for clarity, confidence, and taking bold action. Focus on communication and meaningful connections.',
                emoji: '✨',
              },
              {
                title: '🌙 Weekly Forecast',
                text: 'This week encourages self-reflection and creative expression. Mercury\'s influence brings excellent energy for journaling, learning, and personal growth.',
                emoji: '🔮',
              },
              {
                title: '🃏 Tarot Card Today',
                text: 'The Magician - Manifestation energy is strong. You have all the tools you need. Focus your intention, take inspired action, and trust your power.',
                emoji: '💫',
              },
            ].map((card, index) => (
              <div key={index} style={{
                background: 'linear-gradient(135deg, #1a1f3a 0%, #2d1b4e 100%)',
                padding: '30px',
                borderRadius: '15px',
                border: '1px solid #c9a961',
                boxShadow: '0 8px 32px rgba(244, 208, 63, 0.1)',
                transition: 'all 0.3s ease',
                cursor: 'pointer',
              }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 12px 48px rgba(244, 208, 63, 0.2)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 8px 32px rgba(244, 208, 63, 0.1)';
                }}
              >
                <h3 style={{ fontSize: '22px', marginBottom: '15px', color: '#f4d03f' }}>{card.title}</h3>
                <p style={{ color: '#d4c5b9', lineHeight: '1.6' }}>{card.text}</p>
              </div>
            ))}
          </section>

          {/* Featured Event */}
          <section style={{
            background: 'linear-gradient(135deg, rgba(201, 169, 97, 0.15) 0%, rgba(200, 160, 255, 0.15) 100%)',
            padding: '60px 40px',
            textAlign: 'center',
            borderTop: '1px solid #c9a961',
            borderBottom: '1px solid #c9a961',
          }}>
            <h3 style={{ fontSize: '32px', marginBottom: '20px', color: '#f4d03f' }}>🌑 This Week's Astrology Event</h3>
            <h4 style={{ fontSize: '24px', color: '#e8b923', marginBottom: '15px' }}>Moon Square Pluto</h4>
            <p style={{ fontSize: '16px', color: '#d4c5b9', maxWidth: '700px', margin: '0 auto', lineHeight: '1.8' }}>
              <strong>What it means:</strong> This challenging aspect stirs deep emotions and brings hidden truths to the surface. Expect intensity in relationships and internal psychological processes. <br/><br/>
              <strong>Who feels it:</strong> Especially Cancers, Capricorns, and those with planets near 20° in cardinal signs. <br/><br/>
              <strong>Advice:</strong> Practice emotional honesty, meditation, and journaling. This is a time for transformation and healing. Trust the process. 🌙✨
            </p>
          </section>

          {/* CTA */}
          <section style={{
            background: 'linear-gradient(135deg, #f4d03f 0%, #e8b923 100%)',
            padding: '60px 40px',
            textAlign: 'center',
          }}>
            <h3 style={{ fontSize: '32px', color: '#0a0e27', marginBottom: '15px' }}>Want Personal Guidance?</h3>
            <p style={{ fontSize: '18px', color: '#0a0e27', marginBottom: '30px' }}>Share your birth chart and questions for a personalized reading.</p>
            <button
              onClick={() => setCurrentPage('ask')}
              style={{
                background: '#0a0e27',
                color: '#f4d03f',
                border: 'none',
                padding: '15px 40px',
                borderRadius: '50px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
              onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
              onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
            >
              ✨ Ask For Personal Guidance
            </button>
          </section>
        </div>
      )}

      {/* ASTROLOGY PAGE */}
      {currentPage === 'astrology' && (
        <div style={{ padding: '60px 40px', maxWidth: '1000px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: '42px',
            color: '#f4d03f',
            marginBottom: '40px',
            textAlign: 'center',
          }}>🌟 Astrology Insights</h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            {[
              {
                title: '🔮 Long-term Influences',
                content: '📝 EDIT ME WEEKLY: What major planetary influences are happening this month/season? (e.g., Jupiter in Gemini bringing communication and learning opportunities). Explain how it affects everyone and what they should expect.',
              },
              {
                title: '✨ Today\'s Main Energy',
                content: '📝 EDIT ME DAILY: What\'s the energy TODAY? Are there any challenging aspects? Moon phase? Advice for the day? Make it personal and actionable.',
              },
              {
                title: '📅 Weekly Forecast for All Zodiac Signs',
                content: '📝 EDIT ME WEEKLY: Write a one-sentence forecast for each sign. Keep it positive and specific. Example: "Aries ♈: Focus on rest. Taurus ♉: Embrace creativity."',
              },
              {
                title: '🔄 Understanding Retrogrades',
                content: '📝 EDIT ME AS NEEDED: When planets are retrograde, update this section. Explain what retrograde means, how it affects people, and what to do about it. This is evergreen educational content.',
              },
              {
                title: '🌕 The Next Full Moon',
                content: '📝 EDIT ME MONTHLY: Update the date of the next full moon. How many days away? What zodiac sign is it in? What themes will it bring? What should people release or manifest? Update this every month.',
              },
            ].map((post, index) => (
              <div key={index} style={{
                background: 'linear-gradient(135deg, #1a1f3a 0%, #2d1b4e 100%)',
                padding: '30px',
                borderRadius: '12px',
                border: '2px solid #c9a961',
                boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
              }}>
                <h3 style={{ color: '#f4d03f', fontSize: '22px', marginBottom: '15px' }}>{post.title}</h3>
                <p style={{ color: '#d4c5b9', lineHeight: '1.8', fontSize: '15px' }}>{post.content}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAROT PAGE */}
      {currentPage === 'tarot' && (
        <div style={{ padding: '60px 40px', maxWidth: '1000px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: '42px',
            color: '#f4d03f',
            marginBottom: '40px',
            textAlign: 'center',
          }}>🃏 Tarot Guidance</h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px', marginBottom: '60px' }}>
            {[
              {
                title: '✨ Card of the Day',
                content: '📝 EDIT ME DAILY: Pick a new tarot card each day. What card appeared? What does it mean? What guidance does it offer? Make it specific and actionable for your readers.',
              },
              {
                title: '💫 Collective Reading: This Week\'s Energy',
                content: '📝 EDIT ME WEEKLY: Do a collective tarot reading for the week. What themes are emerging for everyone? What should people focus on? What messages does spirit have?',
              },
              {
                title: '💕 Love Reading Insight',
                content: '📝 EDIT ME WEEKLY: Pull tarot cards for love/relationships. What\'s the message for singles vs. couples? What does the heart need right now?',
              },
              {
                title: '💼 Career & Purpose Guidance',
                content: '📝 EDIT ME WEEKLY: Use tarot for career guidance. What cards appeared? What do they suggest about work, purpose, and abundance?',
              },
              {
                title: '🌙 Spiritual Advice',
                content: '📝 EDIT ME WEEKLY: Draw cards for deeper spiritual guidance. Shadow work? Inner wisdom? Spiritual growth? Share what the cards reveal.',
              },
            ].map((post, index) => (
              <div key={index} style={{
                background: 'linear-gradient(135deg, #1a1f3a 0%, #2d1b4e 100%)',
                padding: '30px',
                borderRadius: '12px',
                border: '2px solid #c9a961',
                boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
              }}>
                <h3 style={{ color: '#f4d03f', fontSize: '22px', marginBottom: '15px' }}>{post.title}</h3>
                <p style={{ color: '#d4c5b9', lineHeight: '1.8', fontSize: '15px' }}>{post.content}</p>
              </div>
            ))}
          </div>

          {/* Tarot Readings by Zodiac Signs */}
          <div style={{
            background: 'linear-gradient(135deg, rgba(244, 208, 63, 0.1) 0%, rgba(200, 160, 255, 0.1) 100%)',
            padding: '40px',
            borderRadius: '15px',
            border: '1px solid #c9a961',
          }}>
            <h3 style={{ color: '#f4d03f', fontSize: '32px', marginBottom: '15px', textAlign: 'center' }}>🔮 Tarot Reading by Zodiac Sign</h3>
            <p style={{ color: '#d4c5b9', textAlign: 'center', marginBottom: '40px', fontSize: '16px' }}>
              📝 EDIT ME DAILY: Update the tarot reading for each zodiac sign daily. Each should be different!
            </p>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
              gap: '15px',
            }}>
              {['Aries ♈', 'Taurus ♉', 'Gemini ♊', 'Cancer ♋', 'Leo ♌', 'Virgo ♍', 
                'Libra ♎', 'Scorpio ♏', 'Sagittarius ♐', 'Capricorn ♑', 'Aquarius ♒', 'Pisces ♓'].map((sign) => (
                <button
                  key={sign}
                  onClick={() => setCurrentPage('tarot-sign')}
                  style={{
                    background: 'linear-gradient(135deg, #f4d03f 0%, #e8b923 100%)',
                    border: 'none',
                    padding: '20px',
                    borderRadius: '12px',
                    fontSize: '16px',
                    fontWeight: '600',
                    color: '#0a0e27',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseOver={(e) => {
                    e.target.style.transform = 'scale(1.05)';
                    e.target.style.boxShadow = '0 8px 20px rgba(244, 208, 63, 0.3)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.transform = 'scale(1)';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  {sign}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* HOROSCOPE PAGE - 12 Zodiac Signs */}
      {currentPage === 'horoscope' && !selectedZodiac && (
        <div style={{ padding: '60px 40px', maxWidth: '1100px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: '42px',
            color: '#f4d03f',
            marginBottom: '15px',
            textAlign: 'center',
          }}>☀️ Sun Sign Horoscope</h2>
          <p style={{
            color: '#d4c5b9',
            textAlign: 'center',
            marginBottom: '50px',
            fontSize: '16px',
          }}>
            Look for your Sun, Moon, and Rising sign for the most accurate guidance.
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '20px',
          }}>
            {[
              { sign: 'Aries', emoji: '♈', element: 'fire' },
              { sign: 'Taurus', emoji: '♉', element: 'earth' },
              { sign: 'Gemini', emoji: '♊', element: 'air' },
              { sign: 'Cancer', emoji: '♋', element: 'water' },
              { sign: 'Leo', emoji: '♌', element: 'fire' },
              { sign: 'Virgo', emoji: '♍', element: 'earth' },
              { sign: 'Libra', emoji: '♎', element: 'air' },
              { sign: 'Scorpio', emoji: '♏', element: 'water' },
              { sign: 'Sagittarius', emoji: '♐', element: 'fire' },
              { sign: 'Capricorn', emoji: '♑', element: 'earth' },
              { sign: 'Aquarius', emoji: '♒', element: 'air' },
              { sign: 'Pisces', emoji: '♓', element: 'water' },
            ].map((z) => {
              const color = zodiacColors[z.sign];
              return (
                <button
                  key={z.sign}
                  onClick={() => setSelectedZodiac(z.sign)}
                  style={{
                    background: `linear-gradient(135deg, ${color}33 0%, ${color}22 100%)`,
                    border: `2px solid ${color}`,
                    padding: '30px 20px',
                    borderRadius: '15px',
                    fontSize: '18px',
                    fontWeight: '600',
                    color: '#e8d5c4',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    textAlign: 'center',
                    minHeight: '140px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: '10px',
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = 'translateY(-8px)';
                    e.currentTarget.style.boxShadow = `0 12px 30px ${color}44`;
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <span style={{ fontSize: '32px' }}>{z.emoji}</span>
                  {z.sign}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* INDIVIDUAL HOROSCOPE PAGE */}
      {currentPage === 'horoscope' && selectedZodiac && (
        <div style={{ padding: '60px 40px', maxWidth: '900px', margin: '0 auto' }}>
          <button
            onClick={() => setSelectedZodiac(null)}
            style={{
              background: 'none',
              border: 'none',
              color: '#f4d03f',
              cursor: 'pointer',
              fontSize: '16px',
              marginBottom: '30px',
              fontWeight: '600',
            }}
          >
            ← Back to All Signs
          </button>

          <h2 style={{
            fontSize: '42px',
            color: zodiacColors[selectedZodiac],
            marginBottom: '15px',
            textAlign: 'center',
          }}>☀️ {selectedZodiac} Horoscope</h2>
          <p style={{
            color: '#d4c5b9',
            textAlign: 'center',
            marginBottom: '40px',
            fontSize: '16px',
          }}>
            Check this reading if {selectedZodiac} is your Sun, Moon, or Rising sign.
          </p>

          <div style={{
            background: 'linear-gradient(135deg, #1a1f3a 0%, #2d1b4e 100%)',
            padding: '40px',
            borderRadius: '15px',
            border: `2px solid ${zodiacColors[selectedZodiac]}`,
          }}>
            <h3 style={{ color: zodiacColors[selectedZodiac], marginBottom: '20px' }}>
              🔆 Today's Energy for {selectedZodiac}
            </h3>
            <p style={{ color: '#d4c5b9', lineHeight: '1.8', marginBottom: '20px' }}>
              ✨ EDIT ME: Write a personalized message for {selectedZodiac} natives. What's the energy for today? What should they focus on? Write something inspiring and specific to this sign.
            </p>

            <h3 style={{ color: zodiacColors[selectedZodiac], marginBottom: '20px', marginTop: '30px' }}>
              📅 This Week's Forecast for {selectedZodiac}
            </h3>
            <p style={{ color: '#d4c5b9', lineHeight: '1.8', marginBottom: '20px' }}>
              ✨ EDIT ME: Describe the week ahead for {selectedZodiac}. What planetary influences affect them? Any challenges or opportunities? Keep it uplifting and actionable.
            </p>

            <h3 style={{ color: zodiacColors[selectedZodiac], marginBottom: '20px', marginTop: '30px' }}>
              🌟 Key Themes for {selectedZodiac}
            </h3>
            <p style={{ color: '#d4c5b9', lineHeight: '1.8' }}>
              ✨ EDIT ME: Add 5-6 bullet points with key advice for {selectedZodiac}. What should they remember? What areas need focus? <br/>
              Examples: <br/>
              💫 Focus on authenticity and self-expression. <br/>
              🌟 Embrace new opportunities with open arms. <br/>
              💝 Invest in meaningful relationships.
            </p>
          </div>
        </div>
      )}

      {/* TAROT SIGN PAGE */}
      {currentPage === 'tarot-sign' && (
        <div style={{ padding: '60px 40px', maxWidth: '900px', margin: '0 auto' }}>
          <button
            onClick={() => setCurrentPage('tarot')}
            style={{
              background: 'none',
              border: 'none',
              color: '#f4d03f',
              cursor: 'pointer',
              fontSize: '16px',
              marginBottom: '30px',
              fontWeight: '600',
            }}
          >
            ← Back to Tarot Readings
          </button>

          <h2 style={{
            fontSize: '42px',
            color: '#f4d03f',
            marginBottom: '15px',
            textAlign: 'center',
          }}>🃏 Tarot Reading by Zodiac Sign</h2>
          <p style={{
            color: '#d4c5b9',
            textAlign: 'center',
            marginBottom: '30px',
            fontSize: '16px',
          }}>
            📝 EDIT ME DAILY: Select each zodiac sign to update their tarot reading daily.
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: '15px',
            marginBottom: '50px',
          }}>
            {['Aries ♈', 'Taurus ♉', 'Gemini ♊', 'Cancer ♋', 'Leo ♌', 'Virgo ♍', 
              'Libra ♎', 'Scorpio ♏', 'Sagittarius ♐', 'Capricorn ♑', 'Aquarius ♒', 'Pisces ♓'].map((sign, index) => (
              <button
                key={sign}
                style={{
                  background: 'linear-gradient(135deg, #f4d03f 0%, #e8b923 100%)',
                  border: 'none',
                  padding: '18px',
                  borderRadius: '12px',
                  fontSize: '15px',
                  fontWeight: '600',
                  color: '#0a0e27',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
                onMouseOver={(e) => {
                  e.target.style.transform = 'scale(1.05)';
                  e.target.style.boxShadow = '0 8px 20px rgba(244, 208, 63, 0.3)';
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = 'scale(1)';
                  e.target.style.boxShadow = 'none';
                }}
              >
                {sign}
              </button>
            ))}
          </div>

          <div style={{
            background: 'linear-gradient(135deg, #1a1f3a 0%, #2d1b4e 100%)',
            padding: '40px',
            borderRadius: '15px',
            border: '2px solid #c9a961',
          }}>
            <h3 style={{ color: '#f4d03f', fontSize: '28px', marginBottom: '20px' }}>
              🎴 Today's Tarot Message
            </h3>
            <p style={{ color: '#d4c5b9', lineHeight: '1.8', marginBottom: '20px', fontSize: '16px' }}>
              <strong style={{ color: '#f4d03f' }}>📝 EDIT ME DAILY:</strong> What tarot card appeared for this reading? What does it mean? What's the message from the cards? Write a personalized message that's specific, uplifting, and actionable.
            </p>

            <h3 style={{ color: '#f4d03f', fontSize: '24px', marginBottom: '20px', marginTop: '30px' }}>
              💡 What This Means
            </h3>
            <p style={{ color: '#d4c5b9', lineHeight: '1.8', fontSize: '15px' }}>
              📝 EDIT ME DAILY: Write 4-5 key insights or advice based on the tarot card. What should people remember? What action should they take? Make it personal and inspiring. <br/>
              Examples: <br/>
              ✨ Trust your inner strength and intuition. <br/>
              💫 Be gentle but firm in your boundaries. <br/>
              🔮 Find harmony between logic and emotion.
            </p>
          </div>
        </div>
      )}

      {/* DISCUSSIONS PAGE */}
      {currentPage === 'discussions' && (
        <div style={{ padding: '60px 40px', maxWidth: '900px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: '42px',
            color: '#f4d03f',
            marginBottom: '40px',
            textAlign: 'center',
          }}>💬 Community Discussions</h2>

          {/* New Discussion Form */}
          <div style={{
            background: 'linear-gradient(135deg, rgba(244, 208, 63, 0.1) 0%, rgba(200, 160, 255, 0.1) 100%)',
            padding: '30px',
            borderRadius: '12px',
            border: '1px solid #c9a961',
            marginBottom: '40px',
          }}>
            <h3 style={{ color: '#f4d03f', marginBottom: '15px' }}>🌟 Start a Discussion</h3>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input
                value={newDiscussion}
                onChange={(e) => setNewDiscussion(e.target.value)}
                placeholder="Share your thoughts, experiences, or questions..."
                style={{
                  flex: 1,
                  padding: '12px 15px',
                  borderRadius: '8px',
                  border: '1px solid #c9a961',
                  background: '#0a0e27',
                  color: '#e8d5c4',
                  fontSize: '15px',
                  outline: 'none',
                }}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') handleAddDiscussion();
                }}
              />
              <button
                onClick={handleAddDiscussion}
                style={{
                  background: 'linear-gradient(135deg, #f4d03f 0%, #e8b923 100%)',
                  border: 'none',
                  padding: '12px 25px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  color: '#0a0e27',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <Send size={18} /> Post
              </button>
            </div>
          </div>

          {/* Discussions List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {discussions.map(discussion => (
              <div key={discussion.id} style={{
                background: 'linear-gradient(135deg, #1a1f3a 0%, #2d1b4e 100%)',
                padding: '25px',
                borderRadius: '12px',
                border: '1px solid #c9a961',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateX(5px)';
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(244, 208, 63, 0.15)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateX(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '10px' }}>
                  <div>
                    <h4 style={{ color: '#f4d03f', margin: '0 0 8px 0' }}>{discussion.title}</h4>
                    <p style={{ color: '#888', margin: 0, fontSize: '13px' }}>
                      by <strong>{discussion.author}</strong> · {discussion.date}
                    </p>
                  </div>
                  <span style={{
                    background: '#c9a961',
                    color: '#0a0e27',
                    padding: '4px 12px',
                    borderRadius: '20px',
                    fontSize: '12px',
                    fontWeight: '600',
                  }}>
                    {discussion.replies} replies
                  </span>
                </div>
                <p style={{ color: '#d4c5b9', margin: 0, fontSize: '14px' }}>{discussion.content}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ASK A QUESTION PAGE */}
      {currentPage === 'ask' && (
        <div style={{ padding: '60px 40px', maxWidth: '700px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: '42px',
            color: '#f4d03f',
            marginBottom: '15px',
            textAlign: 'center',
          }}>✨ Ask For Personal Guidance</h2>
          <p style={{
            textAlign: 'center',
            color: '#d4c5b9',
            marginBottom: '40px',
            fontSize: '16px',
          }}>
            Share your birth details and your question. I'll study your chart and provide personalized guidance.
          </p>

          <form onSubmit={handleSubmitQuestion} style={{
            background: 'linear-gradient(135deg, #1a1f3a 0%, #2d1b4e 100%)',
            padding: '40px',
            borderRadius: '15px',
            border: '1px solid #c9a961',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
          }}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleFormChange}
              style={{
                padding: '12px 15px',
                borderRadius: '8px',
                border: '1px solid #c9a961',
                background: 'rgba(255,255,255,0.05)',
                color: '#e8d5c4',
                fontSize: '15px',
                outline: 'none',
              }}
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleFormChange}
              style={{
                padding: '12px 15px',
                borderRadius: '8px',
                border: '1px solid #c9a961',
                background: 'rgba(255,255,255,0.05)',
                color: '#e8d5c4',
                fontSize: '15px',
                outline: 'none',
              }}
            />
            <input
              type="date"
              name="birthDate"
              placeholder="Birth Date"
              value={formData.birthDate}
              onChange={handleFormChange}
              style={{
                padding: '12px 15px',
                borderRadius: '8px',
                border: '1px solid #c9a961',
                background: 'rgba(255,255,255,0.05)',
                color: '#e8d5c4',
                fontSize: '15px',
                outline: 'none',
              }}
            />
            <input
              type="time"
              name="birthTime"
              placeholder="Birth Time (optional)"
              value={formData.birthTime}
              onChange={handleFormChange}
              style={{
                padding: '12px 15px',
                borderRadius: '8px',
                border: '1px solid #c9a961',
                background: 'rgba(255,255,255,0.05)',
                color: '#e8d5c4',
                fontSize: '15px',
                outline: 'none',
              }}
            />
            <input
              type="text"
              name="birthPlace"
              placeholder="Birth Place (optional)"
              value={formData.birthPlace}
              onChange={handleFormChange}
              style={{
                padding: '12px 15px',
                borderRadius: '8px',
                border: '1px solid #c9a961',
                background: 'rgba(255,255,255,0.05)',
                color: '#e8d5c4',
                fontSize: '15px',
                outline: 'none',
              }}
            />
            <textarea
              name="question"
              placeholder="What is your main question? (e.g., 'I have exams this week, does my chart suggest good focus and confidence?')"
              value={formData.question}
              onChange={handleFormChange}
              style={{
                padding: '12px 15px',
                borderRadius: '8px',
                border: '1px solid #c9a961',
                background: 'rgba(255,255,255,0.05)',
                color: '#e8d5c4',
                fontSize: '15px',
                minHeight: '120px',
                outline: 'none',
                fontFamily: 'inherit',
                resize: 'vertical',
              }}
            />
            <button
              type="submit"
              style={{
                background: 'linear-gradient(135deg, #f4d03f 0%, #e8b923 100%)',
                border: 'none',
                padding: '15px',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: '600',
                color: '#0a0e27',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                marginTop: '10px',
              }}
              onMouseOver={(e) => e.target.style.transform = 'scale(1.02)'}
              onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
            >
              🌟 Submit Your Question
            </button>
          </form>

          <div style={{
            background: 'linear-gradient(135deg, rgba(244, 208, 63, 0.1) 0%, rgba(200, 160, 255, 0.1) 100%)',
            padding: '25px',
            borderRadius: '12px',
            border: '2px solid #c9a961',
            marginTop: '30px',
          }}>
            <p style={{
              color: '#d4c5b9',
              margin: 0,
              fontSize: '15px',
              lineHeight: '1.6',
            }}>
              <strong style={{ color: '#f4d03f' }}>⏳ Response Time:</strong> I will check if I have the time to answer this, and I will respond to you personally. Please be patient as I work through questions. <br/><br/>
              <strong style={{ color: '#f4d03f' }}>💰 Optional Support:</strong> If you'd like to support my work, you can contribute whatever feels right for you. It's completely optional—I'm happy to help either way! 🙏
            </p>
          </div>

          {submittedQuestions.length > 0 && (
            <div style={{ marginTop: '40px' }}>
              <h3 style={{ color: '#f4d03f', marginBottom: '20px' }}>📬 Your Submitted Questions</h3>
              {submittedQuestions.map(q => (
                <div key={q.id} style={{
                  background: 'linear-gradient(135deg, rgba(244, 208, 63, 0.1) 0%, rgba(200, 160, 255, 0.1) 100%)',
                  padding: '20px',
                  borderRadius: '8px',
                  border: '1px solid #c9a961',
                  marginBottom: '15px',
                }}>
                  <p style={{ color: '#d4c5b9', margin: '0 0 10px 0' }}>
                    <strong>{q.name}</strong> ({q.email})
                  </p>
                  <p style={{ color: '#d4c5b9', margin: 0 }}>{q.question}</p>
                  <p style={{ color: '#888', margin: '10px 0 0 0', fontSize: '13px' }}>
                    ⏳ Awaiting response...
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ABOUT PAGE */}
      {currentPage === 'about' && (
        <div style={{ padding: '60px 40px', maxWidth: '900px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: '42px',
            color: '#f4d03f',
            marginBottom: '40px',
            textAlign: 'center',
          }}>About Me ✨</h2>

          <div style={{
            background: 'linear-gradient(135deg, #1a1f3a 0%, #2d1b4e 100%)',
            padding: '40px',
            borderRadius: '15px',
            border: '1px solid #c9a961',
            marginBottom: '40px',
          }}>
            <h3 style={{ color: '#f4d03f', fontSize: '28px', marginBottom: '20px' }}>Welcome to Sunny Cosmic 🌙</h3>
            <p style={{
              color: '#d4c5b9',
              lineHeight: '1.8',
              fontSize: '16px',
              marginBottom: '20px',
            }}>
              Hi! I'm a passionate astrology and tarot reader dedicated to helping you navigate life's mysteries through cosmic wisdom and spiritual guidance. My journey began with a curiosity about the stars, and it has evolved into a lifelong commitment to understanding the human experience through astrology, tarot, and personal development.
            </p>
            <p style={{
              color: '#d4c5b9',
              lineHeight: '1.8',
              fontSize: '16px',
            }}>
              I believe that the universe speaks to us through symbols, patterns, and synchronicity. Whether through planetary transits, tarot readings, or personal chart analysis, I'm here to help you uncover your unique cosmic blueprint and live authentically.
            </p>
          </div>

          <div style={{
            background: 'linear-gradient(135deg, rgba(244, 208, 63, 0.1) 0%, rgba(200, 160, 255, 0.1) 100%)',
            padding: '40px',
            borderRadius: '15px',
            border: '1px solid #c9a961',
          }}>
            <h3 style={{ color: '#f4d03f', fontSize: '28px', marginBottom: '30px' }}>Connect With Me</h3>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '25px',
              marginBottom: '30px',
            }}>
              {[
                { platform: 'Instagram', handle: '@sunnycosmicreads', emoji: '📸' },
                { platform: 'TikTok', handle: '@sunnycosmicvibes', emoji: '🎵' },
                { platform: 'Email', handle: 'hello@sunnycosmicreads.com', emoji: '📧' },
              ].map((contact, index) => (
                <div key={index} style={{
                  background: 'linear-gradient(135deg, #1a1f3a 0%, #2d1b4e 100%)',
                  padding: '20px',
                  borderRadius: '10px',
                  border: '1px solid #c9a961',
                  textAlign: 'center',
                }}>
                  <p style={{ fontSize: '24px', margin: '0 0 10px 0' }}>{contact.emoji}</p>
                  <p style={{ color: '#f4d03f', fontWeight: '600', margin: '0 0 8px 0' }}>{contact.platform}</p>
                  <p style={{ color: '#d4c5b9', margin: 0, fontSize: '14px' }}>{contact.handle}</p>
                </div>
              ))}
            </div>

            <div style={{
              background: 'linear-gradient(135deg, #1a1f3a 0%, #2d1b4e 100%)',
              padding: '20px',
              borderRadius: '10px',
              border: '1px dashed #c9a961',
            }}>
              <p style={{
                color: '#d4c5b9',
                margin: 0,
                fontSize: '14px',
                lineHeight: '1.6',
              }}>
                <strong style={{ color: '#f4d03f' }}>⚖️ Disclaimer:</strong> Astrology and tarot content on this website is for spiritual guidance, entertainment, and personal development purposes only. This is not professional medical, legal, or financial advice. Always consult qualified professionals for important decisions.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer style={{
        background: 'linear-gradient(135deg, #1a1f3a 0%, #2d1b4e 100%)',
        padding: '30px 40px',
        textAlign: 'center',
        borderTop: '2px solid #c9a961',
        color: '#d4c5b9',
        marginTop: '60px',
      }}>
        <p style={{ margin: '0 0 10px 0' }}>☀️ Sunny Cosmic — Astrology & Tarot Guidance</p>
        <p style={{ margin: 0, fontSize: '13px', color: '#888' }}>
          ✨ Navigating life's mysteries through cosmic wisdom ✨
        </p>
      </footer>
    </div>
  );
}
