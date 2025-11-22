import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Send, Lock } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'friend';
}

const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: "Olá! Estou aqui para te ouvir. Como posso te ajudar hoje?", sender: 'friend' },
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (input.trim() !== '') {
      const newMessage: Message = {
        id: messages.length + 1,
        text: input,
        sender: 'user',
      };
      setMessages([...messages, newMessage]);
      setInput('');
      // Simulação de resposta
      setTimeout(() => {
        setMessages(prev => [...prev, { id: prev.length + 1, text: "Entendi. Vamos explorar isso juntas.", sender: 'friend' }]);
      }, 1000);
    }
  };

  return (
    <Card className="w-full max-w-3xl mx-auto mt-12 shadow-2xl border-2 border-verde-agua-300 dark:border-verde-agua-700 rounded-xl">
      <CardHeader className="p-4 bg-verde-agua-50 dark:bg-verde-agua-950 border-b border-verde-agua-200 dark:border-verde-agua-800 rounded-t-xl">
        <div className="flex items-center space-x-2 text-sm text-verde-agua-800 dark:text-verde-agua-200">
          <Lock className="w-4 h-4 flex-shrink-0" />
          <p className="font-medium">
            Seu chat é criptografado e 100% anônimo. Seu histórico é apagado após 30 dias.
          </p>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <div className="h-96 overflow-y-auto space-y-4 mb-4 pr-2">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md p-3 rounded-xl shadow-md text-base ${
                  msg.sender === 'user'
                    ? 'bg-pessego-suave-200 text-gray-800 rounded-br-sm'
                    : 'bg-verde-agua-100 text-gray-800 rounded-tl-sm'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>
        <Separator className="my-4 bg-gray-200 dark:bg-gray-700" />
        <div className="flex space-x-3">
          <Input
            placeholder="Digite sua mensagem..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            className="flex-1 border-verde-agua-300 focus:border-verde-agua-500 h-12 text-base"
          />
          <Button 
            onClick={handleSend} 
            className="bg-verde-agua-500 hover:bg-verde-agua-600 text-white h-12 w-12"
            size="icon"
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ChatInterface;