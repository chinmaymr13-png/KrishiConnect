
import React, { useEffect, useRef, useState } from 'react';
import { askFarmerAI } from '../gemini';

const translations = {
  en: {
    name: 'English',
    speech: 'en-IN',
    title: 'Your AI Farming Assistant',
    subtitle: 'Ask anything about farming, crops, soil and plant care.',
    welcome: 'Namaste! I am your KrishiConnect Farmer AI. How can I help with your farming today?',
    placeholder: 'Ask your farming question...',
    send: 'Send',
    listening: 'Listening...',
    thinking: 'Preparing your answer...',
    upload: 'Add crop image',
    imageOnly: 'Please type a question about your image.',
    error: 'Sorry, I could not get an answer. Please try again.',
    quickTitle: 'Try asking',
    quick: [
      'How can I improve soil fertility?',
      'Which crop is suitable for my land?',
      'How often should I water my crops?',
      'How can I identify plant diseases?'
    ],
    voiceOn: 'Read answer aloud',
    voiceOff: 'Stop speaking',
    autoSpeak: 'Automatically read new answers aloud',
    imageNote: 'Image analysis is not connected yet. Please describe what you see in the image.',
    imageError: 'Please select an image file.',
    imageSize: 'Please select an image smaller than 5 MB.',
    voiceError: 'Voice input is not supported in this browser. Try Chrome.',
    speechError: 'Speech output is not supported in this browser.',
    disclaimer: 'AI suggestions are for guidance. Confirm important soil, fertilizer and crop-protection decisions with a local agricultural expert.',
    uploadedImage: 'Uploaded crop',
    selectedImage: 'Selected crop',
    removeImage: 'Remove image'
  },

  kn: {
    name: 'ಕನ್ನಡ',
    speech: 'kn-IN',
    title: 'ನಿಮ್ಮ AI ಕೃಷಿ ಸಹಾಯಕ',
    subtitle: 'ಕೃಷಿ, ಬೆಳೆ, ಮಣ್ಣು ಮತ್ತು ಸಸ್ಯಗಳ ಆರೈಕೆಯ ಬಗ್ಗೆ ಕೇಳಿ.',
    welcome: 'ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ ಕೃಷಿಕನೆಕ್ಟ್ ರೈತ AI. ಇಂದು ನಿಮ್ಮ ಕೃಷಿಗೆ ನಾನು ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?',
    placeholder: 'ನಿಮ್ಮ ಕೃಷಿ ಪ್ರಶ್ನೆಯನ್ನು ಬರೆಯಿರಿ...',
    send: 'ಕಳುಹಿಸಿ',
    listening: 'ಕೇಳುತ್ತಿದ್ದೇನೆ...',
    thinking: 'ಉತ್ತರ ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ...',
    upload: 'ಬೆಳೆಯ ಚಿತ್ರ ಸೇರಿಸಿ',
    imageOnly: 'ಚಿತ್ರದ ಬಗ್ಗೆ ದಯವಿಟ್ಟು ಒಂದು ಪ್ರಶ್ನೆ ಬರೆಯಿರಿ.',
    error: 'ಕ್ಷಮಿಸಿ, ಉತ್ತರ ಪಡೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    quickTitle: 'ಇವುಗಳನ್ನು ಕೇಳಿ',
    quick: [
      'ಮಣ್ಣಿನ ಫಲವತ್ತತೆಯನ್ನು ಹೇಗೆ ಹೆಚ್ಚಿಸಬಹುದು?',
      'ನನ್ನ ಜಮೀನಿಗೆ ಯಾವ ಬೆಳೆ ಸೂಕ್ತ?',
      'ಬೆಳೆಗಳಿಗೆ ಎಷ್ಟು ಬಾರಿ ನೀರು ಹಾಕಬೇಕು?',
      'ಸಸ್ಯ ರೋಗಗಳನ್ನು ಹೇಗೆ ಗುರುತಿಸಬಹುದು?'
    ],
    voiceOn: 'ಉತ್ತರವನ್ನು ಕೇಳಿ',
    voiceOff: 'ಮಾತು ನಿಲ್ಲಿಸಿ',
    autoSpeak: 'ಹೊಸ ಉತ್ತರಗಳನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಕೇಳಿ',
    imageNote: 'ಚಿತ್ರ ವಿಶ್ಲೇಷಣೆ ಇನ್ನೂ ಸಂಪರ್ಕಗೊಂಡಿಲ್ಲ. ಚಿತ್ರದಲ್ಲಿ ಕಾಣುವ ಸಮಸ್ಯೆಯನ್ನು ವಿವರಿಸಿ.',
    imageError: 'ದಯವಿಟ್ಟು ಚಿತ್ರದ ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ.',
    imageSize: 'ದಯವಿಟ್ಟು 5 MB ಗಿಂತ ಕಡಿಮೆ ಗಾತ್ರದ ಚಿತ್ರ ಆಯ್ಕೆಮಾಡಿ.',
    voiceError: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಲಭ್ಯವಿಲ್ಲ. Chrome ಬಳಸಿ.',
    speechError: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಔಟ್‌ಪುಟ್ ಲಭ್ಯವಿಲ್ಲ.',
    disclaimer: 'AI ಸಲಹೆಗಳು ಮಾರ್ಗದರ್ಶನಕ್ಕಾಗಿ ಮಾತ್ರ. ಮಣ್ಣು, ಗೊಬ್ಬರ ಮತ್ತು ಬೆಳೆ ಸಂರಕ್ಷಣೆಯ ಪ್ರಮುಖ ನಿರ್ಧಾರಗಳನ್ನು ಸ್ಥಳೀಯ ಕೃಷಿ ತಜ್ಞರೊಂದಿಗೆ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
    uploadedImage: 'ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ ಬೆಳೆ',
    selectedImage: 'ಆಯ್ಕೆ ಮಾಡಿದ ಬೆಳೆ',
    removeImage: 'ಚಿತ್ರ ತೆಗೆದುಹಾಕಿ'
  },

  hi: {
    name: 'हिन्दी',
    speech: 'hi-IN',
    title: 'आपका AI किसान सहायक',
    subtitle: 'खेती, फसल, मिट्टी और पौधों की देखभाल के बारे में पूछें।',
    welcome: 'नमस्ते! मैं आपका KrishiConnect Farmer AI हूँ। आज मैं आपकी खेती में कैसे मदद कर सकता हूँ?',
    placeholder: 'अपना खेती से जुड़ा सवाल लिखें...',
    send: 'भेजें',
    listening: 'सुन रहा हूँ...',
    thinking: 'जवाब तैयार हो रहा है...',
    upload: 'फसल की फोटो जोड़ें',
    imageOnly: 'कृपया फोटो के बारे में एक सवाल लिखें।',
    error: 'क्षमा करें, जवाब नहीं मिल पाया। कृपया फिर कोशिश करें।',
    quickTitle: 'ये सवाल पूछें',
    quick: [
      'मिट्टी की उर्वरता कैसे बढ़ाएँ?',
      'मेरी जमीन के लिए कौन सी फसल सही है?',
      'फसल को कितनी बार पानी देना चाहिए?',
      'पौधों की बीमारियों की पहचान कैसे करें?'
    ],
    voiceOn: 'जवाब सुनें',
    voiceOff: 'बोलना बंद करें',
    autoSpeak: 'नए जवाब अपने आप सुनें',
    imageNote: 'फोटो का विश्लेषण अभी जुड़ा नहीं है। कृपया फोटो में दिख रही समस्या बताएं।',
    imageError: 'कृपया एक इमेज फ़ाइल चुनें।',
    imageSize: 'कृपया 5 MB से छोटी इमेज चुनें।',
    voiceError: 'इस ब्राउज़र में वॉइस इनपुट उपलब्ध नहीं है। Chrome आज़माएँ।',
    speechError: 'इस ब्राउज़र में आवाज़ सुनाने की सुविधा उपलब्ध नहीं है।',
    disclaimer: 'AI के सुझाव केवल मार्गदर्शन के लिए हैं। मिट्टी, खाद और फसल सुरक्षा से जुड़े महत्वपूर्ण निर्णय स्थानीय कृषि विशेषज्ञ से पुष्टि करके लें।',
    uploadedImage: 'अपलोड की गई फसल',
    selectedImage: 'चुनी गई फसल',
    removeImage: 'फोटो हटाएँ'
  }
};

export default function FarmerAI({
  farmer,
  soil,
  notify,
  language = 'en'
}) {
  const lang = translations[language] || translations.en;

  const [messages, setMessages] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem('kc_farmer_ai_messages') || '[]'
      );
    } catch {
      return [];
    }
  });

  const [input, setInput] = useState('');
  const [image, setImage] = useState('');
  const [sending, setSending] = useState(false);
  const [listening, setListening] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(false);

  const recognitionRef = useRef(null);
  const bottomRef = useRef(null);
  const fileRef = useRef(null);

  // Save chat history
  useEffect(() => {
    localStorage.setItem(
      'kc_farmer_ai_messages',
      JSON.stringify(messages)
    );
  }, [messages]);

  // Update the initial welcome message when language changes.
  // Do not translate or modify the farmer's actual conversation.
  useEffect(() => {
    setMessages(previous => {
      if (previous.length === 0) {
        return [{
          id: Date.now(),
          from: 'ai',
          text: lang.welcome,
          isWelcome: true
        }];
      }

      if (
        previous.length === 1 &&
        previous[0].from === 'ai' &&
        (
          previous[0].isWelcome ||
          Object.values(translations).some(
            item => item.welcome === previous[0].text
          )
        )
      ) {
        return [{
          ...previous[0],
          text: lang.welcome,
          isWelcome: true
        }];
      }

      return previous;
    });
  }, [language]);

  // Scroll to the latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: 'smooth'
    });
  }, [messages, sending]);

  // Stop voice recognition when component closes
  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
      window.speechSynthesis?.cancel();
    };
  }, []);

  const showMessage = (message) => {
    if (notify) {
      notify(message);
    } else {
      console.warn(message);
    }
  };

  // Read an AI answer aloud
  const speak = (text) => {
    if (!('speechSynthesis' in window)) {
      showMessage(lang.speechError);
      return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = lang.speech;
    speech.rate = 0.9;

    window.speechSynthesis.speak(speech);
  };

  const stopSpeaking = () => {
    window.speechSynthesis?.cancel();
  };

  // Voice input
  const startVoice = () => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      showMessage(lang.voiceError);
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = lang.speech;
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setListening(true);
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;

      setInput(previous =>
        previous
          ? `${previous} ${transcript}`
          : transcript
      );
    };

    recognition.onerror = () => {
      setListening(false);
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  const stopVoice = () => {
    recognitionRef.current?.stop();
    setListening(false);
  };

  // Image upload
  const handleImage = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showMessage(lang.imageError);
      event.target.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      showMessage(lang.imageSize);
      event.target.value = '';
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setImage(reader.result);
    };

    reader.onerror = () => {
      showMessage(lang.imageError);
    };

    reader.readAsDataURL(file);
    event.target.value = '';
  };

  // Send message to Gemini
  const sendMessage = async (event) => {
    event?.preventDefault();

    const question = input.trim();

    if ((!question && !image) || sending) return;

    if (!question && image) {
      setMessages(previous => [
        ...previous,
        {
          id: Date.now(),
          from: 'user',
          text: lang.imageOnly,
          image
        }
      ]);

      setImage('');
      return;
    }

    const userMessage = {
      id: Date.now(),
      from: 'user',
      text: question,
      image: image || undefined
    };

    setMessages(previous => [
      ...previous,
      userMessage
    ]);

    setInput('');
    setImage('');
    setSending(true);

    try {
      // Existing Gemini integration preserved
      const answer = await askFarmerAI(question, language);

      const finalAnswer = image
        ? `${answer}\n\n${lang.imageNote}`
        : answer;

      setMessages(previous => [
        ...previous,
        {
          id: Date.now() + 1,
          from: 'ai',
          text: finalAnswer
        }
      ]);

      if (autoSpeak) {
        speak(finalAnswer);
      }
    } catch (error) {
      console.error('Farmer AI error:', error);

      setMessages(previous => [
        ...previous,
        {
          id: Date.now() + 1,
          from: 'ai',
          text: lang.error
        }
      ]);

      showMessage(lang.error);
    } finally {
      setSending(false);
    }
  };

  const askQuickQuestion = (question) => {
    setInput(question);
  };

  return (
    <div style={styles.page}>

      {/* Farmer AI Hero */}
<div className="soil-hero">
  <div className="soil-hero-content">

    <span className="soil-hero-kicker">
      🤖 Farmer AI
    </span>

    <h1>{lang.title}</h1>

    <p>{lang.subtitle}</p>

    <span className="status-pill">
      🌐 {lang.name}
    </span>

  </div>

  <img
    className="soil-hero-logo"
    src={`${import.meta.env.BASE_URL}images/farmer-ai.png`}
    alt=""
  />
</div>
      {/* Chat area */}
      <div style={styles.chatBox}>

        <div style={styles.messages}>
          {messages.map(message => (
            <div
              key={message.id}
              style={{
                ...styles.messageRow,
                justifyContent:
                  message.from === 'user'
                    ? 'flex-end'
                    : 'flex-start'
              }}
            >
              {message.from === 'ai' && (
               <img
              src={`${import.meta.env.BASE_URL}images/farmer-ai.png`}
              style={styles.avatar}
              alt=""
/>
              )}

              <div
                style={{
                  ...styles.bubble,
                  ...(message.from === 'user'
                    ? styles.userBubble
                    : styles.aiBubble)
                }}
              >
                <div style={{ whiteSpace: 'pre-wrap' }}>
                  {message.text}
                </div>

                {message.image && (
                  <img
                    src={message.image}
                    alt={lang.uploadedImage}
                    style={styles.chatImage}
                  />
                )}

                {message.from === 'ai' && (
                  <button
                    type="button"
                    style={styles.speakButton}
                    onClick={() => speak(message.text)}
                  >
                    🔊 {lang.voiceOn}
                  </button>
                )}
              </div>
            </div>
          ))}

          {sending && (
            <div style={styles.messageRow}>
              <img
              src={`${import.meta.env.BASE_URL}images/farmer-ai.png`}
              style={styles.avatar}
              alt=""
              />

              <div style={styles.aiBubble}>
                {lang.thinking} ⏳
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Suggested questions */}
        {messages.length <= 1 && (
          <div style={styles.quickQuestions}>
            <strong>{lang.quickTitle}</strong>

            <div style={styles.quickList}>
              {lang.quick.map(question => (
                <button
                  key={question}
                  type="button"
                  style={styles.quickButton}
                  onClick={() => askQuickQuestion(question)}
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Selected image preview */}
        {image && (
          <div style={styles.imagePreview}>
            <img
              src={image}
              alt={lang.selectedImage}
              style={styles.preview}
            />

            <button
              type="button"
              onClick={() => setImage('')}
              style={styles.removeImage}
              title={lang.removeImage}
            >
              ✕
            </button>
          </div>
        )}

        {/* Message input */}
        <form
          onSubmit={sendMessage}
          style={styles.composer}
        >
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={handleImage}
            style={{ display: 'none' }}
          />

          <button
            type="button"
            style={styles.toolButton}
            onClick={() => fileRef.current?.click()}
            title={lang.upload}
            aria-label={lang.upload}
          >
            📷
          </button>

          <button
            type="button"
            style={styles.toolButton}
            onClick={listening ? stopVoice : startVoice}
            aria-label={listening ? lang.voiceOff : lang.listening}
          >
            {listening ? '⏹' : '🎙️'}
          </button>

          <input
            value={input}
            onChange={event => setInput(event.target.value)}
            placeholder={
              listening
                ? lang.listening
                : lang.placeholder
            }
            style={styles.input}
          />

          <button
            type="submit"
            disabled={sending || (!input.trim() && !image)}
            style={{
              ...styles.sendButton,
              opacity:
                sending || (!input.trim() && !image)
                  ? 0.5
                  : 1
            }}
          >
            {sending ? '...' : lang.send}
          </button>
        </form>

        {/* Voice settings */}
        <div style={styles.bottomOptions}>
          <label style={styles.autoSpeak}>
            <input
              type="checkbox"
              checked={autoSpeak}
              onChange={event =>
                setAutoSpeak(event.target.checked)
              }
            />

            {lang.autoSpeak}
          </label>

          <button
            type="button"
            onClick={stopSpeaking}
            style={styles.stopButton}
          >
            {lang.voiceOff}
          </button>
        </div>
      </div>

      {/* Safety disclaimer */}
      <p style={styles.disclaimer}>
        🌱 {lang.disclaimer}
      </p>
    </div>
  );
}

const styles = {
  page: {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: '20px',
    color: '#24352b'
  },

  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    marginBottom: '15px'
  },

  icon: {
    width: '52px',
    height: '52px',
    borderRadius: '16px',
    background: '#e5f4e8',
    color: '#238344',
    display: 'grid',
    placeItems: 'center',
    fontSize: '27px',
    flexShrink: 0
  },

  heading: {
    margin: 0,
    fontSize: '25px'
  },

  subtitle: {
    margin: '5px 0 0',
    color: '#718078'
  },

  languageTag: {
    display: 'inline-block',
    background: '#edf5ee',
    padding: '7px 13px',
    borderRadius: '20px',
    fontSize: '13px',
    marginBottom: '15px'
  },

  chatBox: {
    background: '#ffffff',
    border: '1px solid #e4ebe5',
    borderRadius: '18px',
    overflow: 'hidden',
    boxShadow: '0 4px 18px rgba(0,0,0,0.04)'
  },

  messages: {
    height: '420px',
    overflowY: 'auto',
    padding: '20px',
    background: '#f8fbf8'
  },

  messageRow: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '10px',
    marginBottom: '17px'
  },

  avatar: {
  width: '44px',
  height: '44px',
  flexShrink: 0,
  borderRadius: '50%',
  objectFit: 'cover',
  border: '2px solid #65A844',
  boxShadow: '0 2px 8px rgba(0,0,0,0.10)'
},

  bubble: {
    maxWidth: '78%',
    padding: '13px 16px',
    borderRadius: '14px',
    lineHeight: 1.6,
    fontSize: '14px',
    overflowWrap: 'anywhere'
  },

  aiBubble: {
    background: '#ffffff',
    border: '1px solid #e6ece7',
    borderTopLeftRadius: '4px',
    padding: '13px 16px',
    lineHeight: 1.6,
    fontSize: '14px',
    maxWidth: '78%'
  },

  userBubble: {
    background: '#e4f3e6',
    borderTopRightRadius: '4px'
  },

  chatImage: {
    display: 'block',
    maxWidth: '220px',
    maxHeight: '180px',
    objectFit: 'cover',
    borderRadius: '10px',
    marginTop: '10px'
  },

  speakButton: {
    display: 'block',
    marginTop: '10px',
    border: 'none',
    background: 'transparent',
    color: '#278047',
    cursor: 'pointer',
    padding: 0,
    fontSize: '12px'
  },

  quickQuestions: {
    padding: '15px 20px',
    borderTop: '1px solid #edf0ed',
    fontSize: '14px'
  },

  quickList: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    marginTop: '10px'
  },

  quickButton: {
    border: '1px solid #dce9de',
    background: '#f6faf6',
    color: '#356446',
    borderRadius: '20px',
    padding: '8px 12px',
    cursor: 'pointer',
    fontSize: '12px'
  },

  imagePreview: {
    position: 'relative',
    padding: '10px 20px'
  },

  preview: {
    width: '90px',
    height: '75px',
    objectFit: 'cover',
    borderRadius: '9px'
  },

  removeImage: {
    border: 'none',
    background: '#333',
    color: 'white',
    borderRadius: '50%',
    width: '23px',
    height: '23px',
    cursor: 'pointer',
    marginLeft: '8px'
  },

  composer: {
    display: 'flex',
    alignItems: 'center',
    gap: '9px',
    padding: '14px',
    borderTop: '1px solid #e8eee9'
  },

  toolButton: {
    border: '1px solid #e0e9e1',
    background: '#f7faf7',
    borderRadius: '10px',
    padding: '10px',
    cursor: 'pointer',
    fontSize: '17px',
    flexShrink: 0
  },

  input: {
    flex: 1,
    minWidth: 0,
    border: '1px solid #dfe8e0',
    borderRadius: '10px',
    padding: '13px',
    outline: 'none',
    fontSize: '14px'
  },

  sendButton: {
    border: 'none',
    background: '#258044',
    color: '#ffffff',
    borderRadius: '10px',
    padding: '13px 18px',
    cursor: 'pointer',
    fontWeight: 'bold',
    flexShrink: 0
  },

  bottomOptions: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '10px',
    padding: '0 18px 15px',
    fontSize: '12px',
    color: '#65746a'
  },

  autoSpeak: {
    display: 'flex',
    alignItems: 'center',
    gap: '7px'
  },

  stopButton: {
    border: 'none',
    background: 'transparent',
    color: '#65746a',
    cursor: 'pointer'
  },

  disclaimer: {
    color: '#78857c',
    fontSize: '12px',
    lineHeight: 1.6,
    marginTop: '14px'
  }
};
