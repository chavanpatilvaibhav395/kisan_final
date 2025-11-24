import React, { useState, useRef, useEffect } from 'react';
import { Button } from '../components/Button';
import { getCropAdvice, identifyPlantDisease } from '../services/geminiService';
import { ChatMessage } from '../types';
import { Send, Image as ImageIcon, Loader2, Upload, AlertTriangle } from 'lucide-react';

export const AgriGenius: React.FC = () => {
  const [mode, setMode] = useState<'chat' | 'disease'>('chat');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: 'Namaste! I am AgriGenius, your smart crop advisor. Ask me about sowing times, fertilizers, or market trends.',
      timestamp: Date.now()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Disease Detection States
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [diseaseAnalysis, setDiseaseAnalysis] = useState<string | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: input,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const aiResponseText = await getCropAdvice(userMsg.text, "User Location: Maharashtra, Season: Winter/Rabi");
    
    const aiMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      sender: 'ai',
      text: aiResponseText,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, aiMsg]);
    setIsLoading(false);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setDiseaseAnalysis(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeDisease = async () => {
    if (!selectedImage) return;
    setIsLoading(true);
    
    try {
      // Extract mime type and base64 data correctly
      const matches = selectedImage.match(/^data:(.+);base64,(.+)$/);
      
      if (!matches || matches.length !== 3) {
        throw new Error("Invalid image format");
      }

      const mimeType = matches[1];
      const base64Data = matches[2];

      const result = await identifyPlantDisease(base64Data, mimeType, "Crop seems to be having issues.");
      setDiseaseAnalysis(result);
    } catch (err) {
      console.error(err);
      setDiseaseAnalysis("Error analyzing the image. Please try another photo.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-[calc(100vh-120px)] md:h-[calc(100vh-140px)] flex flex-col bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-200">
      {/* Header */}
      <div className="bg-agri-50 p-4 border-b flex justify-between items-center">
        <h2 className="font-bold text-agri-900 flex items-center text-lg">
           <span className="w-3 h-3 bg-green-500 rounded-full mr-2 animate-pulse"></span>
           AgriGenius AI
        </h2>
        <div className="flex bg-white rounded-lg p-1 border">
          <button 
            onClick={() => setMode('chat')}
            className={`px-3 py-1 rounded-md text-sm font-medium transition-all ${mode === 'chat' ? 'bg-agri-600 text-white shadow-sm' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            Chat
          </button>
          <button 
            onClick={() => setMode('disease')}
            className={`px-3 py-1 rounded-md text-sm font-medium transition-all ${mode === 'disease' ? 'bg-agri-600 text-white shadow-sm' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            Scan
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
        {mode === 'chat' ? (
          <div className="space-y-4 pb-4">
            {messages.map(msg => (
              <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] md:max-w-[70%] rounded-2xl px-4 py-3 shadow-sm ${
                  msg.sender === 'user' 
                    ? 'bg-agri-600 text-white rounded-br-none' 
                    : 'bg-white text-gray-800 border border-gray-200 rounded-bl-none'
                }`}>
                   <div className="whitespace-pre-wrap text-sm md:text-base leading-relaxed">{msg.text}</div>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white rounded-2xl rounded-bl-none px-4 py-3 border border-gray-200 flex items-center space-x-2">
                  <Loader2 className="w-4 h-4 animate-spin text-agri-600" />
                  <span className="text-sm text-gray-500">Thinking...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        ) : (
          <div className="max-w-2xl mx-auto py-8">
            {!selectedImage ? (
              <div className="border-2 border-dashed border-gray-300 rounded-2xl p-10 text-center bg-white">
                <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Upload size={32} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Upload Plant Photo</h3>
                <p className="text-gray-500 mb-6 mt-2">Take a clear photo of the affected leaf or stem to detect diseases.</p>
                <label className="cursor-pointer">
                  <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                  <div className="inline-flex items-center px-6 py-3 bg-agri-600 text-white rounded-lg hover:bg-agri-700 font-medium transition-colors shadow-lg shadow-agri-600/30">
                    <ImageIcon className="w-5 h-5 mr-2"/>
                    Choose Image
                  </div>
                </label>
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-4 shadow-sm border">
                <div className="relative mb-4 rounded-lg overflow-hidden h-64 bg-gray-100 flex items-center justify-center">
                  <img src={selectedImage} alt="Upload" className="h-full object-contain" />
                  <button 
                    onClick={() => { setSelectedImage(null); setDiseaseAnalysis(null); }}
                    className="absolute top-2 right-2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70"
                  >
                    ✕
                  </button>
                </div>
                
                {!diseaseAnalysis ? (
                  <Button onClick={analyzeDisease} isLoading={isLoading} className="w-full">
                    Analyze for Disease
                  </Button>
                ) : (
                  <div className="mt-4">
                    <div className="flex items-center text-amber-600 mb-3 font-bold text-lg">
                      <AlertTriangle className="mr-2" />
                      Analysis Result
                    </div>
                    <div className="prose prose-sm max-w-none bg-gray-50 p-4 rounded-lg border border-gray-200 text-gray-800">
                      <div className="whitespace-pre-line leading-relaxed">{diseaseAnalysis}</div>
                    </div>
                    <Button onClick={() => { setSelectedImage(null); setDiseaseAnalysis(null); }} variant="outline" className="w-full mt-4">
                      Analyze Another
                    </Button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Chat Input */}
      {mode === 'chat' && (
        <div className="p-4 bg-white border-t">
          <form onSubmit={handleSendMessage} className="flex space-x-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about crops, weather, or fertilizers..."
              className="flex-1 px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-agri-500 focus:border-transparent outline-none"
            />
            <Button type="submit" disabled={!input.trim() || isLoading} className="rounded-xl px-6">
              <Send className="w-5 h-5" />
            </Button>
          </form>
        </div>
      )}
    </div>
  );
};